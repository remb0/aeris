import {LitElement,html,css,svg,nothing,type PropertyValues} from 'lit';
import type {HA} from './types';

export interface Run {v:string;s:number;e:number;}
export interface Summary {
 humidity:{seconds:number;dry:number;raised:number;wet:number;mean:number|null;peak:number|null;estimated:boolean};
 stages:Record<string,number>;stage_seconds:number;boost_seconds:number|null;boosts:number|null;
 showers:number|null;shower_seconds:number;drying:{count:number;median_minutes:number|null};
 energy:{kwh:number|null;cost:number|null;priced_share:number|null};
 controllers:{compared:number;different:number;spans:{s:number;e:number;primary:string;second:string}[]};
 coverage:number;
}
export interface RhythmCell {boost:number|null;shower:number|null;wet:number|null;}
export interface Analysis {
 zone:string;period:string;back:number;start:number;end:number;now:number;oldest:number|null;has_older:boolean;
 summary:Summary;previous:Summary|null;humidity:{at:number;value:number;low:number;high:number;span:number}[];
 runs:{stage:Run[];second:Run[];shower:Run[]};energy:{at:number;kwh:number}[];energy_unit:'hour'|'day';
 rhythm:{day:string;hours:RhythmCell[]}[];limits:{low:number;high:number};stage_options:string[];primary?:string;
 second:{entity:string;name:string;state:string|null;agrees:boolean|null}|null;
}
type Metric='boost'|'shower'|'wet';
const PERIODS=['today','two_days','week','month'] as const;
const TEXT={
 nl:{today:'Vandaag',two_days:'2 dagen',week:'Week',month:'Maand',period:'Periode',older:'Eerdere periode',newer:'Latere periode',
  this_period:'Deze periode',below:'onder de vochtgrens',dry:'Droog',raised:'Verhoogd',wet:'Te vochtig',showers:'Douchebeurten',average:'gem.',
  boost:'Extra geventileerd',times:'keer',drying:'Nadroogtijd',median:'mediaan van',power:'Stroom',priced:'prijs bekend voor',before:'vorige periode',
  history:'Verloop',humidity:'Luchtvochtigheid',shower:'Douche',zoom:'Sleep over de grafiek om in te zoomen.',reset:'Hele periode',
  rhythm:'Dagritme',rhythm_help:'Feller betekent meer minuten in dat uur. Gestreept betekent geen metingen. Kies een dag om die te openen.',
  per_stage:'Tijd per stand',controllers:'Twee regelaars',agree:'Beide melden dezelfde stand',disagree:'Nu verschillend',unknown_now:'Nu niet te vergelijken',
  same:'gelijk',different:'verschillend gemeld, langer dan 2 minuten',none_different:'Geen verschillen langer dan 2 minuten.',
  choose_second:'Wordt je ventilator door twee apparaten bediend? Kies de tweede regelaar bij Instellingen → Ruimtes en apparaten, dan vergelijkt AERIS beide.',
  coverage:'Datadekking',estimated:'Oudere uren zijn uurgemiddelden uit Home Assistant.',empty:'Nog geen metingen in deze periode.',loading:'Laden…',
  csv:'Download CSV',complete:'Oudere historie aanvullen',complete_help:'Haalt standen, vocht en stroom op die Home Assistant nog bewaart. Bestaande AERIS-gegevens blijven ongewijzigd.',
  complete_source:'Andere bron voor de stand (optioneel)',complete_go:'Aanvullen',added:'Toegevoegd',hours:'uur vocht',runs:'standperiodes',nothing:'Geen oudere gegevens gevonden.',min:'min',hour:'u',day:'Dag',per_hour:'per uur',per_day:'per dag',from_to:'van'},
 en:{today:'Today',two_days:'2 days',week:'Week',month:'Month',period:'Period',older:'Earlier period',newer:'Later period',
  this_period:'This period',below:'below the humidity limit',dry:'Dry',raised:'Raised',wet:'Too humid',showers:'Showers',average:'avg',
  boost:'Extra ventilation',times:'times',drying:'Drying time',median:'median of',power:'Energy',priced:'price known for',before:'previous period',
  history:'History',humidity:'Humidity',shower:'Shower',zoom:'Drag across the chart to zoom in.',reset:'Whole period',
  rhythm:'Daily rhythm',rhythm_help:'Brighter means more minutes in that hour. Striped means no measurements. Choose a day to open it.',
  per_stage:'Time per stage',controllers:'Two controllers',agree:'Both report the same stage',disagree:'Currently different',unknown_now:'Cannot be compared now',
  same:'equal',different:'reported differently for over 2 minutes',none_different:'No differences longer than 2 minutes.',
  choose_second:'Is your fan operated by two devices? Choose the second controller in Settings → Rooms and devices and AERIS compares both.',
  coverage:'Data coverage',estimated:'Older hours are hourly averages from Home Assistant.',empty:'No measurements in this period yet.',loading:'Loading…',
  csv:'Download CSV',complete:'Complete older history',complete_help:'Retrieves stages, humidity and energy still kept by Home Assistant. Existing AERIS data is unchanged.',
  complete_source:'Other source for the stage (optional)',complete_go:'Complete',added:'Added',hours:'hours of humidity',runs:'stage periods',nothing:'No older data found.',min:'min',hour:'h',day:'Day',per_hour:'per hour',per_day:'per day',from_to:'from'},
};

/** One-based stage of a label, matching the integration: timed or unknown states have no stage. */
export function stageNumber(label:string,options:string[]=[]):number|null{
 const index=options.indexOf(label);if(index>=0)return index+1;
 const match=/^\D*(\d{1,2})(?:\.0)?$/.exec(label.trim());return match?Number(match[1]):null;
}
/** Split where more than one point is missing, so gaps are never drawn as measurements. */
export function measuredRuns<T extends {at:number;span:number}>(points:T[]):T[][]{
 const result:T[][]=[];
 for(const point of points){const run=result.at(-1),previous=run?.at(-1);if(run&&previous&&point.at-previous.at<=Math.max(point.span,previous.span)*2.1)run.push(point);else result.push([point]);}
 return result;
}
export function analysisCsv(data:Analysis):string{
 const iso=(at:number)=>new Date(at*1000).toISOString(),quote=(value:string)=>/^[=+\-@]/.test(value)?`"'${value.replaceAll('"','""')}"`:`"${value.replaceAll('"','""')}"`;
 return ['kind,start,end,value',...data.humidity.map(p=>`humidity,${iso(p.at-p.span/2)},${iso(p.at+p.span/2)},${p.value.toFixed(1)}`),
  ...(['stage','second','shower'] as const).flatMap(kind=>data.runs[kind].map(r=>`${kind},${iso(r.s)},${iso(r.e)},${quote(r.v)}`)),
  ...data.energy.map(e=>`energy_kwh_${data.energy_unit},${iso(e.at)},,${e.kwh.toFixed(4)}`)].join('\n')+'\n';
}

export class AnalysisView extends LitElement{
 static properties={hass:{attribute:false},read:{attribute:false},complete:{attribute:false},locale:{},timezone:{},period:{state:true},back:{state:true},data:{state:true},error:{state:true},
  metric:{state:true},zoom:{state:true},drag:{state:true},cursor:{state:true},plotWidth:{state:true},source:{state:true},result:{state:true},busy:{state:true}};
 hass?:HA;read?:(query:{period:string;back:number})=>Promise<Analysis>;complete?:(source:string)=>Promise<Record<string,number>>;locale:'nl'|'en'='en';timezone='UTC';
 period:string='week';back=0;data?:Analysis;error='';metric:Metric='boost';zoom:[number,number]|null=null;drag:[number,number]|null=null;cursor:number|null=null;plotWidth=900;source='';result='';busy=false;
 private timer?:number;private resize?:ResizeObserver;private request=0;
 private get text(){return TEXT[this.locale];}
 connectedCallback(){super.connectedCallback();this.timer=window.setInterval(()=>{if(!document.hidden&&this.back===0)void this.load();},300000);}
 disconnectedCallback(){super.disconnectedCallback();clearInterval(this.timer);this.resize?.disconnect();}
 firstUpdated(){if(typeof ResizeObserver!=='undefined'){this.resize=new ResizeObserver(()=>{this.plotWidth=Math.max(200,this.clientWidth-LEFT-60);});this.resize.observe(this);}void this.load();}
 protected updated(changed:PropertyValues){if((changed.has('period')&&changed.get('period')!==undefined)||(changed.has('back')&&changed.get('back')!==undefined))void this.load();}
 async load(){if(!this.read)return;const request=++this.request;try{const data=await this.read({period:this.period,back:this.back});if(request!==this.request)return;this.data=data;this.error='';}catch(err){if(request===this.request)this.error=String((err as Error).message??err);}}
 private select(period:string,back=0){this.period=period;this.back=back;this.zoom=null;this.cursor=null;}
 private openDay(day:string){const today=new Date().toLocaleDateString('en-CA',{timeZone:this.timezone});this.select('today',Math.round((Date.parse(today)-Date.parse(day))/86400000));}
 private num(value:number|null|undefined,digits=1){return value===null||value===undefined?'—':new Intl.NumberFormat(this.locale,{maximumFractionDigits:digits}).format(value);}
 private date(at:number,options:Intl.DateTimeFormatOptions){return new Date(at*1000).toLocaleString(this.locale,{timeZone:this.timezone,...options});}
 private moment(at:number){return this.date(at,{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});}
 private duration(seconds:number|null|undefined){if(seconds===null||seconds===undefined)return '—';const minutes=Math.round(seconds/60);return minutes<60?`${minutes} ${this.text.min}`:`${Math.floor(minutes/60)}${this.text.hour}${minutes%60?String(minutes%60).padStart(2,'0'):''}`;}
 private stageClass(label:string){const count=Math.max(2,this.data?.stage_options.length||4),n=stageNumber(label,this.data?.stage_options);return n===null?'stage-none':`stage-${Math.min(4,Math.max(1,Math.round(1+(n-1)*3/(count-1))))}`;}
 private primaryName(){return this.data?.primary||(this.locale==='nl'?'Ventilatiestand':'Ventilation stage');}

 private toolbar(){const x=this.text,d=this.data;const day:Intl.DateTimeFormatOptions={day:'numeric',month:'short'};
  return html`<div class="toolbar"><div class="segments" role="group" aria-label=${x.period}>${PERIODS.map(p=>html`<button aria-pressed=${this.period===p} @click=${()=>this.select(p)}>${x[p]}</button>`)}</div>
  <div class="pager"><button aria-label=${x.older} ?disabled=${!d?.has_older} @click=${()=>this.select(this.period,this.back+1)}>‹</button><span>${d?this.date(d.start,day)+(this.period==='today'?'':` – ${this.date(d.end-1,day)}`):''}</span><button aria-label=${x.newer} ?disabled=${this.back===0} @click=${()=>this.select(this.period,this.back-1)}>›</button></div></div>`;}

 private ring(s:Summary){const x=this.text,h=s.humidity,total=h.dry+h.raised+h.wet;const parts=([['dry',h.dry],['raised',h.raised],['wet',h.wet]] as const).filter(([,v])=>v>0);const length=2*Math.PI*52;let offset=0;
  const share=total?Math.round((h.dry+h.raised)/total*100):null;
  return html`<div class="ring"><svg viewBox="0 0 130 130" role="img" aria-label=${`${share??'—'}% ${x.below}`}><circle class="track" cx="65" cy="65" r="52"/>${parts.map(([key,value])=>{const size=value/total*length,gap=parts.length>1?2:0;const arc=svg`<circle class=${'arc '+key} cx="65" cy="65" r="52" stroke-dasharray=${`${Math.max(0.5,size-gap)} ${length}`} stroke-dashoffset=${-offset} transform="rotate(-90 65 65)"/>`;offset+=size;return arc;})}</svg><div class="ring-text"><strong>${share===null?'—':share+'%'}</strong><span>${x.below}</span></div></div>
  <dl class="ring-legend">${(['dry','raised','wet'] as const).map(key=>html`<div><dt><i class=${key}></i>${x[key]} <small>${this.data?key==='dry'?`≤ ${this.data.limits.low}%`:key==='wet'?`≥ ${this.data.limits.high}%`:`${this.data.limits.low}–${this.data.limits.high}%`:''}</small></dt><dd>${total?Math.round(h[key]/total*100)+'%':'—'}</dd></div>`)}</dl>`;}
 private tile(label:string,value:string,detail:string,before?:string){return html`<div class="tile"><span>${label}</span><strong>${value}</strong><small>${detail}</small>${before?html`<small>${this.text.before}: ${before}</small>`:nothing}</div>`;}
 private overview(d:Analysis){const x=this.text,s=d.summary,p=d.previous;
  return html`<section class="card"><h2>${x.this_period}</h2><div class="overview"><div class="ring-block">${this.ring(s)}</div><div class="tiles">
  ${this.tile(x.showers,this.num(s.showers,0),s.showers?`${x.average} ${this.duration(s.shower_seconds/s.showers)}`:'',p?this.num(p.showers,0):undefined)}
  ${this.tile(x.boost,this.duration(s.boost_seconds),s.boosts===null?'':`${s.boosts} ${x.times}`,p?this.duration(p.boost_seconds):undefined)}
  ${this.tile(x.drying,s.drying.median_minutes===null?'—':`${this.num(s.drying.median_minutes,0)} ${x.min}`,s.drying.count?`${x.median} ${s.drying.count}`:'',p&&p.drying.median_minutes!==null?`${this.num(p.drying.median_minutes,0)} ${x.min}`:undefined)}
  ${this.tile(x.power,s.energy.kwh===null?'—':`${this.num(s.energy.kwh,2)} kWh`,s.energy.cost===null?'':`€ ${this.num(s.energy.cost,2)}${(s.energy.priced_share??1)<.99?` · ${x.priced} ${Math.round((s.energy.priced_share??0)*100)}%`:''}`,p&&p.energy.kwh!==null?`${this.num(p.energy.kwh,2)} kWh`:undefined)}
  </div></div><p class="muted">${x.coverage}: ${Math.round(s.coverage*100)}%${s.humidity.estimated?html` · ${x.estimated}`:nothing}</p></section>`;}

 private at(event:PointerEvent,start:number,end:number){const box=(event.currentTarget as SVGElement).getBoundingClientRect();const width=this.plotWidth+LEFT+12;return start+Math.max(0,Math.min(1,((event.clientX-box.left)/box.width*width-LEFT)/this.plotWidth))*(end-start);}
 private chart(d:Analysis){const x=this.text,width=this.plotWidth,[start,end]=this.zoom??[d.start,d.end];const px=(at:number)=>LEFT+(at-start)/(end-start)*width;
  const points=d.humidity.filter(p=>p.at+p.span>=start&&p.at-p.span<=end),values=points.flatMap(p=>[p.low,p.high]);
  const min=Math.max(0,Math.floor(Math.min(d.limits.low,...values)/10)*10),max=Math.min(100,Math.ceil(Math.max(d.limits.high,...values)/10)*10),py=(v:number)=>20+(max-v)/(max-min||1)*170;
  const lanes:[string,Run[],string][]=[[x.shower,d.runs.shower,'shower'],[this.primaryName(),d.runs.stage,'stage'],...(d.second?[[d.second.name,d.runs.second,'stage'] as [string,Run[],string]]:[])];
  const laneTop=(i:number)=>232+i*46,energyTop=laneTop(lanes.length)+2,energyMax=Math.max(...d.energy.map(e=>e.kwh),0),unit=d.energy_unit==='day'?86400:3600,height=energyTop+(d.energy.length?78:0)+22;
  const ticks=width<480?3:6,span=end-start;const tick=(at:number)=>this.date(at,span>3*86400?{weekday:'short',day:'numeric'}:span>86400?{weekday:'short',hour:'2-digit',minute:'2-digit'}:{hour:'2-digit',minute:'2-digit'});
  // Long spans are labelled at the start of a day, so a label sits exactly where that day begins.
  const step=Math.max(1,Math.ceil(span/86400/(width<480?4:10)))*86400;
  const marks=span>3*86400?Array.from({length:Math.ceil((d.end-d.start)/step)},(_,i)=>d.start+i*step).filter(at=>at>=start&&at<=end):Array.from({length:ticks+1},(_,i)=>start+span*i/ticks);
  const visible=(runs:Run[])=>runs.filter(r=>r.e>start&&r.s<end);const cursor=this.cursor!==null&&this.cursor>=start&&this.cursor<=end?this.cursor:null;
  const near=cursor===null?null:points.reduce<typeof points[number]|null>((best,p)=>Math.abs(p.at-cursor)<=p.span&&(!best||Math.abs(p.at-cursor)<Math.abs(best.at-cursor))?p:best,null);
  const label=(runs:Run[])=>cursor===null?null:runs.find(r=>r.s<=cursor&&r.e>=cursor)?.v??null;
  const shower=label(d.runs.shower);
  return html`<section class="card"><div class="head"><h2>${x.history}</h2>${this.zoom?html`<button @click=${()=>this.zoom=null}>${x.reset}</button>`:nothing}</div>
  <div class="chart"><svg viewBox=${`0 0 ${width+LEFT+12} ${height}`} role="img" aria-label=${`${x.history}: ${x.humidity}, ${lanes.map(l=>l[0]).join(', ')}`}
   @pointerdown=${(e:PointerEvent)=>{if(e.pointerType==='touch')return;const at=this.at(e,start,end);this.drag=[at,at];(e.currentTarget as SVGElement).setPointerCapture?.(e.pointerId);}}
   @pointermove=${(e:PointerEvent)=>{const at=this.at(e,start,end);this.cursor=at;if(this.drag)this.drag=[this.drag[0],at];}}
   @pointerup=${()=>{if(this.drag){const [a,b]=[...this.drag].sort((m,n)=>m-n);if(b-a>=Math.max(900,(end-start)*.02))this.zoom=[a,b];}this.drag=null;}}
   @pointerleave=${()=>{this.cursor=null;}} @pointercancel=${()=>{this.drag=null;}}>
   <defs><clipPath id="plot"><rect x=${LEFT} y="0" width=${width} height=${height}/></clipPath></defs>
   <text class="label" x=${LEFT} y="12">${x.humidity} (%)</text>
   ${[0,1,2].map(i=>{const v=max-(max-min)*i/2;return svg`<line class="grid" x1=${LEFT} x2=${LEFT+width} y1=${py(v)} y2=${py(v)}/><text class="axis" x=${LEFT-8} y=${py(v)+4} text-anchor="end">${v}</text>`;})}
   <line class="limit" x1=${LEFT} x2=${LEFT+width} y1=${py(d.limits.high)} y2=${py(d.limits.high)}/><text class="axis" x=${LEFT+width} y=${py(d.limits.high)-5} text-anchor="end">${x.wet} ≥ ${d.limits.high}%</text>
   <g clip-path="url(#plot)">${measuredRuns(points).map(run=>svg`<polygon class="band" points=${[...run.map(p=>`${px(p.at)},${py(p.high)}`),...[...run].reverse().map(p=>`${px(p.at)},${py(p.low)}`)].join(' ')}/><polyline class="humidity" points=${(run.length>1?run.map(p=>`${px(p.at)},${py(p.value)}`):[`${px(run[0].at-run[0].span/2)},${py(run[0].value)}`,`${px(run[0].at+run[0].span/2)},${py(run[0].value)}`]).join(' ')}/>`)}
   ${lanes.map(([,runs,kind],i)=>svg`<rect class="lane" x=${LEFT} y=${laneTop(i)} width=${width} height="16" rx="3"/>${visible(runs).filter(r=>kind!=='shower'||r.v==='on').map(r=>svg`<rect class=${kind==='shower'?'shower':this.stageClass(r.v)} x=${px(r.s)} y=${laneTop(i)} width=${Math.max(1.5,px(r.e)-px(r.s))} height="16"><title>${kind==='shower'?x.shower:r.v} · ${this.moment(r.s)} – ${this.moment(r.e)}</title></rect>`)}`)}
   ${energyMax?d.energy.filter(e=>e.at+unit>start&&e.at<end).map(e=>{const h=e.kwh/energyMax*48;return svg`<rect class="energy" x=${px(e.at)+1} y=${energyTop+66-h} width=${Math.max(1,unit/span*width-2)} height=${h} rx="2"><title>${this.num(e.kwh,3)} kWh · ${this.moment(e.at)}</title></rect>`;}):nothing}</g>
   ${lanes.map(([name],i)=>svg`<text class="label" x=${LEFT} y=${laneTop(i)-7}>${name}</text>`)}
   ${d.energy.length?svg`<text class="label" x=${LEFT} y=${energyTop+9}>${x.power} · kWh ${d.energy_unit==='day'?x.per_day:x.per_hour} · max ${this.num(energyMax,2)}</text><line class="grid" x1=${LEFT} x2=${LEFT+width} y1=${energyTop+66} y2=${energyTop+66}/>`:nothing}
   ${marks.map((at,i)=>svg`<text class="axis" x=${px(at)} y=${height-4} text-anchor=${i===0||px(at)<LEFT+20?'start':px(at)>LEFT+width-30?'end':'middle'}>${tick(at)}</text>`)}
   ${this.drag?svg`<rect class="selection" x=${px(Math.min(...this.drag))} y="16" width=${Math.abs(px(this.drag[1])-px(this.drag[0]))} height=${height-38}/>`:nothing}
   ${cursor!==null?svg`<line class="cursor" x1=${px(cursor)} x2=${px(cursor)} y1="16" y2=${height-20}/>`:nothing}
  </svg></div>
  <p class="readout" aria-live="off">${cursor===null?html`<span class="mouse">${x.zoom}</span>`:html`<strong>${this.moment(cursor)}</strong> · ${near?this.num(near.value)+' %':'—'} · ${label(d.runs.stage)??'—'}${d.second?html` / ${label(d.runs.second)??'—'}`:nothing}${shower==='on'?html` · ${x.shower}`:nothing}`}</p></section>`;}

 private heat(d:Analysis){const x=this.text;const color={boost:'heat-boost',shower:'heat-shower',wet:'heat-wet'}[this.metric];
  return html`<section class="card"><div class="head"><h2>${x.rhythm}</h2><div class="segments small" role="group" aria-label=${x.rhythm}>${(['boost','shower','wet'] as Metric[]).map(m=>html`<button aria-pressed=${this.metric===m} @click=${()=>this.metric=m}>${m==='boost'?x.boost:m==='shower'?x.shower:x.wet}</button>`)}</div></div>
  <div class="heat"><div class="heat-row axis-row"><span></span><div class="hours">${[0,6,12,18].map(h=>html`<span style=${`grid-column:${h+1}/span 6`}>${h}:00</span>`)}</div><span></span></div>
  ${d.rhythm.map(row=>{const known=row.hours.filter(h=>h[this.metric]!==null);const total=known.reduce((sum,h)=>sum+(h[this.metric]??0),0);const name=new Date(row.day+'T12:00:00Z').toLocaleDateString(this.locale,{weekday:'short',day:'numeric',timeZone:'UTC'});
   return html`<div class="heat-row"><button class="day" @click=${()=>this.openDay(row.day)}>${name}</button><div class="hours" role="img" aria-label=${`${name}: ${known.length?this.duration(total*60):x.empty}`}>${row.hours.map((h,i)=>{const value=h[this.metric];return html`<i class=${value===null?'unknown':value>0?color:''} style=${value?`opacity:${(.25+.75*Math.min(1,value/60)).toFixed(2)}`:''} title=${`${name} ${i}:00 · ${value===null?'—':Math.round(value)+' '+x.min}`}></i>`;})}</div><span class="total">${known.length?this.duration(total*60):'—'}</span></div>`;})}</div><p class="muted">${x.rhythm_help}</p></section>`;}

 private stages(d:Analysis){const x=this.text,s=d.summary;const labels=[...d.stage_options,...Object.keys(s.stages).filter(k=>!d.stage_options.includes(k))];
  return html`<section class="card"><h2>${x.per_stage}</h2>${s.stage_seconds?labels.map(label=>{const seconds=s.stages[label]??0;const share=seconds/s.stage_seconds*100;return html`<div class="bar-row"><span>${label}</span><div class="bar"><i class=${this.stageClass(label)} style=${`width:${share}%`}></i></div><span class="total">${this.duration(seconds)} · ${share>0&&share<1?'<1':Math.round(share)}%</span></div>`;}):html`<p class="muted">${x.empty}</p>`}</section>`;}
 private controllers(d:Analysis){const x=this.text,c=d.summary.controllers;
  return html`<section class="card"><h2>${x.controllers}</h2>${!d.second?html`<p class="muted">${x.choose_second}</p>`:html`<p class=${'agreement '+(d.second.agrees===null?'':d.second.agrees?'yes':'no')}>${d.second.agrees===null?x.unknown_now:d.second.agrees?`✓ ${x.agree}`:`⚠ ${x.disagree}`}</p>
  <p class="muted">${this.primaryName()} / ${d.second.name}${d.second.state?` · ${d.second.state}`:''}</p>
  ${c.compared?html`<p><strong>${this.num((1-c.different/c.compared)*100)}%</strong> ${x.same} · ${this.duration(c.different)} ${x.different}</p>`:nothing}
  ${c.spans.length?html`<div class="scroll"><table><tbody>${[...c.spans].reverse().slice(0,5).map(r=>html`<tr><td>${this.moment(r.s)}</td><td>${this.duration(r.e-r.s)}</td><td>${r.primary} / ${r.second}</td></tr>`)}</tbody></table></div>`:c.compared?html`<p class="muted">${x.none_different}</p>`:nothing}`}</section>`;}

 private async completeHistory(){if(!this.complete||this.busy)return;this.busy=true;this.result='';try{const r=await this.complete(this.source);const runs=(r.stage_runs??0)+(r.second_runs??0);this.result=r.humidity_hours||runs||r.energy_hours?`${this.text.added}: ${r.humidity_hours??0} ${this.text.hours}, ${runs} ${this.text.runs}, ${r.energy_hours??0} ${this.text.hour} ${this.text.power.toLowerCase()}.`:this.text.nothing;await this.load();}catch(err){this.result=String((err as Error).message??err);}finally{this.busy=false;}}
 private tools(d:Analysis){const x=this.text;return html`<section class="card tools"><button @click=${()=>{const url=URL.createObjectURL(new Blob([analysisCsv(d)],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download=`aeris-${d.period}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}}>${x.csv}</button>
  ${this.hass?.user?.is_admin&&this.complete?html`<details><summary>${x.complete}</summary><p class="muted">${x.complete_help}</p><label>${x.complete_source}<ha-selector .hass=${this.hass} .selector=${{entity:{domain:['sensor','select']}}} .value=${this.source} @value-changed=${(e:CustomEvent)=>{e.stopPropagation();this.source=e.detail.value??'';}}></ha-selector></label><button ?disabled=${this.busy} @click=${()=>this.completeHistory()}>${x.complete_go}</button>${this.result?html`<p role="status">${this.result}</p>`:nothing}</details>`:nothing}</section>`;}

 render(){const d=this.data;return html`${this.toolbar()}${this.error?html`<p class="error" role="alert">${this.error}</p>`:nothing}${!d?this.error?nothing:html`<p class="muted">${this.text.loading}</p>`:html`${this.overview(d)}${d.humidity.length||d.runs.stage.length?this.chart(d):html`<section class="card"><p class="muted">${this.text.empty}</p></section>`}${this.heat(d)}<div class="pair">${this.stages(d)}${this.controllers(d)}</div><slot></slot>${this.tools(d)}`}`;}

 static styles=css`
 :host{display:block;--s1:#d5dcd8;--s2:#93cdbd;--s3:#37a088;--s4:#0c6250;--dry:#16917a;--raised:#e0a526;--wet:#c62828;--shower:#1f5fc4;--energy:#8c7bc4}
 :host([dark]){--s1:#39423e;--s2:#2f7566;--s3:#55b49e;--s4:#b4efe0;--dry:#65a69a;--raised:#c5ab59;--wet:#ff7a7a;--shower:#6f9fd6;--energy:#a294d6}
 *{box-sizing:border-box}h2{font:600 18px var(--z-font);margin:0 0 14px}p{line-height:1.5}button{font:inherit;min-height:40px;padding:8px 14px;border:1px solid var(--z-border);border-radius:10px;background:var(--z-card);color:var(--z-text);cursor:pointer}button:disabled{opacity:.4;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--accent,#2475bb);outline-offset:2px}
 .card{background:var(--z-card);border:1px solid var(--z-border);border-radius:16px;padding:22px;margin-bottom:18px;min-width:0}.muted,small{color:var(--z-muted);font-size:13px}.muted{margin:12px 0 0}.error{color:var(--z-bad-text);background:var(--z-bad-bg);padding:14px;border-radius:10px}
 .toolbar,.head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.toolbar{margin-bottom:18px}.head{margin-bottom:12px}.head h2{margin:0}
 .segments{display:inline-flex;padding:4px;gap:2px;border-radius:12px;background:var(--z-track)}.segments button{border:0;background:none;border-radius:9px;white-space:nowrap}.segments button[aria-pressed=true]{background:var(--z-card);font-weight:600;box-shadow:0 1px 3px #0002}.small button{min-height:36px;padding:6px 11px;font-size:13px}
 .pager{display:flex;align-items:center;gap:8px;font-variant-numeric:tabular-nums}.pager span{min-width:112px;text-align:center;font-size:14px}.pager button{width:40px;padding:0;font-size:20px}
 .overview{display:grid;grid-template-columns:minmax(280px,1fr) 2fr;gap:28px;align-items:center}.ring-block{display:flex;align-items:center;gap:20px}.ring{position:relative;width:138px;flex:none}.ring svg{display:block;width:100%}.ring circle{fill:none;stroke-width:12}.track{stroke:var(--z-track)}.arc.dry{stroke:var(--dry)}.arc.raised{stroke:var(--raised)}.arc.wet{stroke:var(--wet)}.ring-text{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.ring-text strong{font-size:27px;font-weight:600}.ring-text span{font-size:11px;color:var(--z-muted);max-width:76px;line-height:1.25}
 .ring-legend{margin:0;flex:1;min-width:0}.ring-legend div{display:flex;justify-content:space-between;gap:8px;padding:6px 0;font-size:14px}.ring-legend dd{margin:0;font-weight:600}.ring-legend small{white-space:nowrap}.ring-legend i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:7px}i.dry{background:var(--dry)}i.raised{background:var(--raised)}i.wet{background:var(--wet)}
 .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}.tile{border:1px solid var(--z-border);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:3px;min-height:112px}.tile span{font-size:13px;color:var(--z-muted)}.tile strong{font-size:23px;font-weight:600}
 .chart svg{display:block;width:100%;height:auto;touch-action:pan-y;user-select:none;cursor:crosshair}.axis{fill:var(--z-muted);font:12px var(--z-font)}.label{fill:var(--z-text);font:12px var(--z-font)}.grid{stroke:var(--z-border)}.limit{stroke:var(--wet);stroke-dasharray:4 4;opacity:.7}.humidity{fill:none;stroke:var(--z-charge);stroke-width:2;stroke-linejoin:round}.band{fill:var(--z-charge);opacity:.13}.lane{fill:var(--z-track);opacity:.45}.energy{fill:var(--energy)}rect.shower{fill:var(--shower)}.cursor{stroke:var(--z-text);opacity:.5}.selection{fill:var(--z-charge);opacity:.16}
 rect.stage-1{fill:var(--s1)}rect.stage-2{fill:var(--s2)}rect.stage-3{fill:var(--s3)}rect.stage-4{fill:var(--s4)}rect.stage-none{fill:var(--z-muted);opacity:.35}i.stage-1{background:var(--s1)}i.stage-2{background:var(--s2)}i.stage-3{background:var(--s3)}i.stage-4{background:var(--s4)}i.stage-none{background:var(--z-muted)}
 .readout{font-size:13px;color:var(--z-muted);margin:10px 0 0;min-height:1.5em}.readout strong{color:var(--z-text)}
 .heat-row{display:grid;grid-template-columns:62px minmax(0,1fr) 58px;gap:8px;align-items:center;margin-bottom:3px}.hours{display:grid;grid-template-columns:repeat(24,minmax(0,1fr));gap:2px}.hours i{height:24px;border-radius:3px;background:var(--z-track)}.hours i.unknown{background:repeating-linear-gradient(135deg,var(--z-track) 0 2px,transparent 2px 5px)}.hours i.heat-boost{background:var(--dry)}.hours i.heat-shower{background:var(--shower)}.hours i.heat-wet{background:var(--wet)}.axis-row{font-size:12px;color:var(--z-muted)}.day{border:0;background:none;padding:2px 4px;min-height:24px;font-size:13px;text-align:left;border-radius:6px;white-space:nowrap}.day:hover{background:var(--z-track)}.total{text-align:right;font-size:13px;font-variant-numeric:tabular-nums;white-space:nowrap}
 .pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:18px}.pair .card{margin-bottom:18px}.bar-row{display:grid;grid-template-columns:76px minmax(0,1fr) 112px;gap:12px;align-items:center;padding:7px 0;font-size:14px}.bar{height:12px;background:var(--z-track);border-radius:4px;overflow:hidden}.bar i{display:block;height:100%;border-radius:0 4px 4px 0;min-width:0}
 .agreement{margin:0;font-weight:600}.agreement.yes{color:var(--z-good-text)}.agreement.no{color:var(--z-bad-text)}.scroll{overflow:auto}table{width:100%;border-collapse:collapse;font-size:13px}td{padding:8px 6px 8px 0;border-top:1px solid var(--z-border)}
 .tools{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap}.tools details{flex:1;min-width:min(100%,260px)}summary{cursor:pointer;padding:9px 0}.tools label{display:block;font-size:13px;margin:14px 0}
 @media(hover:none){.mouse{display:none}}
 @media(max-width:900px){.overview{grid-template-columns:minmax(0,1fr)}}
 @media(max-width:700px){.card{padding:16px}.toolbar .segments{display:flex;width:100%}.segments button{flex:1;padding:8px 6px}.pager{width:100%;justify-content:space-between}.tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.tile strong{font-size:20px}.ring{width:120px}.ring-block{gap:14px}.heat-row{grid-template-columns:48px minmax(0,1fr) 46px;gap:5px}.hours{gap:1px}.hours i{height:20px}.head .segments{width:100%;display:flex}.bar-row{grid-template-columns:62px minmax(0,1fr) 98px;gap:8px}}
 `;
}
const LEFT=34;
if(!customElements.get('aeris-analysis'))customElements.define('aeris-analysis',AnalysisView);
