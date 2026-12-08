import {LitElement,html,css,svg} from 'lit';
import type {Observation,Point,FanPoint} from './types';
export function segments(rows:{at:number;value:number|null}[],start:number,end:number,min:number,max:number,width=900,maximumGap=300):string[]{
 const result:string[]=[];let run:string[]=[];let previous:number|null=null;
 for(const r of rows){
  if(r.at<start||r.at>end)continue;
  if(r.value===null||!Number.isFinite(r.value)||previous!==null&&r.at-previous>maximumGap){if(run.length)result.push(run.join(' '));run=[];}
  if(r.value!==null&&Number.isFinite(r.value))run.push(`${((r.at-start)/(end-start)*width).toFixed(2)},${(180-(r.value-min)/(max-min||1)*160).toFixed(2)}`);
  previous=r.at;
 }
 if(run.length)result.push(run.join(' '));return result;
}
export function stepSegments(rows:{at:number;value:number|null}[],start:number,end:number,width=900,maximumGap=300):string[]{
 const result:string[]=[];let run:string[]=[];let previous:{at:number;value:number}|null=null;
 const x=(at:number)=>((at-start)/(end-start)*width).toFixed(2),y=(value:number)=>(330-value/100*62).toFixed(2);
 for(const row of rows){if(row.at<start)continue;if(row.at>end){if(previous&&row.at-previous.at<=maximumGap)run.push(`${x(end)},${y(previous.value)}`);break;}const valid=row.value!==null&&Number.isFinite(row.value)&&row.value>=0&&row.value<=100;
  if(!valid||previous&&row.at-previous.at>maximumGap){if(run.length)result.push(run.join(' '));run=[];previous=null;}
  if(valid){if(previous)run.push(`${x(row.at)},${y(previous.value)}`);run.push(`${x(row.at)},${y(row.value!)}`);previous={at:row.at,value:row.value!};}
 }
 if(run.length)result.push(run.join(' '));return result;
}
export class Timeline extends LitElement{
 static properties={history:{attribute:false},forecast:{attribute:false},fanForecast:{attribute:false},stageOptions:{attribute:false},zone:{},hours:{type:Number},now:{type:Number},metric:{},locale:{},timezone:{},hover:{state:true},plotWidth:{state:true}};
 history:Observation[]=[];forecast:Point[]=[];fanForecast:FanPoint[]=[];stageOptions:string[]=[];zone='';hours=2;now=Date.now()/1000;metric='humidity';locale='en';timezone='UTC';hover='';plotWidth=900;private resize?:ResizeObserver;
 firstUpdated(){this.resize=new ResizeObserver(()=>{this.plotWidth=Math.max(220,this.clientWidth-88);});this.resize.observe(this);}
 disconnectedCallback(){super.disconnectedCallback();this.resize?.disconnect();}
 static styles=css`:host{display:block}svg{width:100%;height:auto;min-height:240px;overflow:visible}.measured{stroke:var(--z-charge,#1f5fc4);stroke-width:2.5;fill:none}.predicted{stroke:var(--z-charge,#1f5fc4);stroke-width:2;stroke-dasharray:6 5;fill:none}.target{stroke:var(--z-deliver,#f0a04b);stroke-dasharray:3 5;fill:none}.fan{stroke:var(--z-export,#16917a);stroke-width:2.5;fill:none}.fan.predicted{stroke:var(--z-export,#16917a)}.band{fill:var(--z-charge,#1f5fc4);opacity:.12}.now{stroke:var(--z-muted);stroke-dasharray:3 4}.axis{fill:var(--z-muted);font:12px Inter,system-ui}.event{fill:var(--z-charge,#1f5fc4);opacity:.1}.footer{font-size:12px;min-height:1.5em;color:var(--z-muted)}`;
 render(){
  const width=this.plotWidth,nl=this.locale.startsWith('nl');const past=this.history.filter(r=>r.zone===this.zone).sort((a,b)=>a.at-b.at);const future=this.forecast;
  const end=this.metric==='water_flow'?this.now:this.now+this.hours*3600/4,start=end-this.hours*3600;
  const rows=past.map(r=>({at:r.at,value:this.metric==='temperature'?r.temperature??null:this.metric==='water_flow'?r.water_flow??null:r.humidity??null}));
  const forecasts=future.map(r=>({at:Date.parse(r.at)/1000,value:(this.metric==='temperature'?r.temperature:r.humidity)??null}));
  const vals=[...rows,...forecasts,...future.flatMap(r=>[{at:Date.parse(r.at)/1000,value:r.low},{at:Date.parse(r.at)/1000,value:r.high}])].filter(r=>r.at>=start&&r.at<=end).flatMap(r=>r.value===null?[]:[r.value]);
  const min=vals.length?Math.floor(Math.min(...vals)-2):0,max=vals.length?Math.ceil(Math.max(...vals)+2):100;
  const paths=segments(rows,start,end,min,max,width),ahead=segments(forecasts,start,end,min,max,width,Infinity);
  const target=segments(past.map(r=>({at:r.at,value:this.metric==='temperature'?r.desired:this.metric==='water_flow'?null:r.humidity_target??null})),start,end,min,max,width);
  const valid=future.filter(r=>Date.parse(r.at)/1000>=start&&Date.parse(r.at)/1000<=end);
  const band=valid.map(r=>({at:Date.parse(r.at)/1000,value:r.high})).concat([...valid].reverse().map(r=>({at:Date.parse(r.at)/1000,value:r.low})));
  const polygon=band.map(r=>`${(r.at-start)/(end-start)*width},${180-(r.value-min)/(max-min||1)*160}`).join(' ');
  const x=(at:number)=>(at-start)/(end-start)*width;
  const statusRuns:{at:number;end:number;shower:boolean|null;status:string|null}[]=[];
  for(let i=0;i<past.length;i++){const point=past[i],finish=Math.min(this.now,point.at+180,past[i+1]?.at??this.now);if(finish<=start||point.at>end)continue;const previous=statusRuns.at(-1);const supported=point.shower_evidence==='motion_supported_inference';const detection=supported?point.shower:null;const status=point.shower_status??null;if(previous&&previous.shower===detection&&previous.status===status&&point.at-previous.end<=1){previous.end=finish;}else statusRuns.push({at:Math.max(start,point.at),end:finish,shower:detection,status});}
  const stage=(value:number|null|undefined)=>value===null||value===undefined?(nl?'Onbekend':'Unknown'):this.stageOptions.length?this.stageOptions[Math.min(this.stageOptions.length-1,Math.max(0,Math.ceil(value/100*this.stageOptions.length)-1))]:`${value.toFixed(0)} %`;
  const actual=past.map(r=>({at:r.at,value:r.actual??null}));const last=actual.at(-1);if(last&&last.at<this.now&&this.now-last.at<=180)actual.push({at:this.now,value:last.value});
  const fan=stepSegments(actual,start,end,width);const fanAhead=stepSegments(this.fanForecast.map(p=>({at:Date.parse(p.at)/1000,value:p.percentage})),start,end,width,Infinity);
  const clock=(ts:number)=>new Date(ts*1000).toLocaleString(this.locale,{timeZone:this.timezone,weekday:'short',hour:'2-digit',minute:'2-digit'});
  return html`<svg viewBox=${`-52 0 ${width+88} 380`} role="img" aria-label=${nl?'Luchtvochtigheid, douche en ventilatiestand':'Humidity, shower and ventilation stage'} @pointermove=${(e:PointerEvent)=>{const rect=(e.currentTarget as SVGElement).getBoundingClientRect();const fraction=Math.max(0,Math.min(1,((e.clientX-rect.left)/rect.width*(width+88)-52)/width));const at=start+fraction*(end-start);const near=past.filter(r=>r.at>=start&&r.at<=this.now).sort((a,b)=>Math.abs(a.at-at)-Math.abs(b.at-at))[0];this.hover=near?`${clock(near.at)} · ${near.humidity===null?'?':near.humidity.toFixed(1)+' %'} · ${near.actual_stage??stage(near.actual)} · ${near.shower_evidence==='motion_supported_inference'&&near.shower?(nl?'Douche gedetecteerd':'Shower detected'):near.shower_evidence!=='motion_supported_inference'?(nl?'Oude detectie onbeoordeeld':'Old detection unassessed'):(nl?'Geen douche':'No shower')}`:'';}}>
   ${[0,1,2,3,4].map(i=>svg`<line x1="0" x2=${width} y1=${20+i*40} y2=${20+i*40} stroke="currentColor" opacity=".07"/><text class="axis" x="-44" y=${24+i*40}>${(max-(max-min)*i/4).toFixed(0)}${i===0?' %':''}</text>`)}
   ${statusRuns.filter(r=>r.shower===true).map(r=>svg`<rect class="event" x=${x(r.at)} y="20" width=${Math.max(1,x(r.end)-x(r.at))} height="160"/>`)}
   ${polygon?svg`<polygon class="band" points=${polygon}/>`:''}
   ${target.map(p=>svg`<polyline class="target" points=${p}/>`)}${paths.map(p=>svg`<polyline class="measured" points=${p}/>`)}${ahead.map(p=>svg`<polyline class="predicted" points=${p}/>`)}
   <line class="now" x1=${x(this.now)} x2=${x(this.now)} y1="16" y2="335"/>
   <text class="axis" x="0" y="205">${nl?'Douchemomenten':'Shower events'}</text>
   ${statusRuns.map(r=>svg`<rect class="shower-span" x=${x(r.at)} y="214" width=${Math.max(1,x(r.end)-x(r.at))} height="16" fill=${r.shower===true?'#2082ad':r.shower===false?'#88918d':'#ce9e30'} opacity=${r.shower===false?'.12':'.65'}><title>${r.shower===null?(nl?'Onbeoordeeld (oude bron)':'Unassessed (old source)'):r.shower?(nl?'Douche gedetecteerd':'Shower detected'):(nl?'Geen douche':'No shower')} · ${r.status??'?'} · ${clock(r.at)} – ${clock(r.end)}</title></rect>`)}
   <text class="axis" x="0" y="253">${nl?'Ventilatiestand · gemeten':'Ventilation stage · observed'}</text>
   ${(this.stageOptions.length?this.stageOptions.map((option,i)=>({label:option.replace(/^Stand /,'S'),value:100*(i+1)/this.stageOptions.length})):[{label:'100%',value:100},{label:'50%',value:50},{label:'0%',value:0}]).map(t=>svg`<text class="axis" x="-44" y=${334-t.value/100*62}>${t.label}</text><line x1="0" x2=${width} y1=${330-t.value/100*62} y2=${330-t.value/100*62} stroke="currentColor" opacity=".06"/>`)}
   ${fan.map(p=>svg`<polyline class="fan actual-stage" points=${p}/>`)}${fanAhead.map(p=>svg`<polyline class="fan predicted conditional-stage" points=${p}><title>${nl?'Alleen bij gelijkblijvende stand en droogtrend':'Only at unchanged fan operation and drying trend'}</title></polyline>`)}
   ${(width<500?[0,2,4]:[0,1,2,3,4]).map(i=>svg`<text class="axis" x=${i*width/4} y="360" text-anchor=${i===0?'start':i===4?'end':'middle'}>${clock(start+(end-start)*i/4)}</text>`)}
  </svg><div class="footer" aria-live="polite">${this.hover}</div>`;
 }
}
if(!customElements.get('aeris-timeline'))customElements.define('aeris-timeline',Timeline);
