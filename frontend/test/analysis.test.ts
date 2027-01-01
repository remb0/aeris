// @vitest-environment jsdom
import {describe,it,expect,vi} from 'vitest';
import {AnalysisView,analysisCsv,measuredRuns,stageNumber,type Analysis} from '../src/analysis';
import {ManualVentilation} from '../src/manual-ventilation';
import type {HA} from '../src/types';
import example from '../e2e/analysis-fixture.json';

const fixture=()=>structuredClone(example) as unknown as Analysis;
async function mount(data:Analysis){
 const view=new AnalysisView();view.locale='nl';view.timezone='Europe/Amsterdam';
 const read=vi.fn(async(_query:{period:string;back:number})=>data);view.read=read;
 document.body.append(view);await view.updateComplete;await vi.waitFor(()=>expect(view.data).toBeDefined());await view.updateComplete;
 return {view,read,root:view.shadowRoot!};
}
describe('period analysis',()=>{
 it('shows totals, both controllers and the rhythm, and loads another period on request',async()=>{
  const {view,read,root}=await mount(fixture());
  expect(read).toHaveBeenCalledWith({period:'week',back:0});
  expect(root.textContent).toContain('Douchebeurten');expect(root.textContent).toContain('Beide melden dezelfde stand');
  expect(root.querySelectorAll('.heat-row .day')).toHaveLength(7);expect(root.querySelectorAll('.hours .unknown').length).toBeGreaterThan(0);
  Array.from(root.querySelectorAll('button')).find(b=>b.textContent==='Maand')!.click();await view.updateComplete;
  expect(read).toHaveBeenLastCalledWith({period:'month',back:0});view.remove();
 });
 it('keeps missing values unknown instead of zero and explains how to add a second controller',async()=>{
  const data=fixture();
  Object.assign(data,{second:null,previous:null,humidity:[],energy:[],runs:{stage:[],second:[],shower:[]}});
  data.summary={...data.summary,humidity:{seconds:0,dry:0,raised:0,wet:0,mean:null,peak:null,estimated:false},stages:{},stage_seconds:0,boost_seconds:null,boosts:null,showers:null,energy:{kwh:null,cost:null,priced_share:null}};
  const {view,root}=await mount(data);
  expect(root.querySelector('.ring strong')?.textContent).toBe('—');
  expect(Array.from(root.querySelectorAll('.tile strong')).filter(e=>e.textContent==='—').length).toBeGreaterThanOrEqual(3);
  expect(root.textContent).toContain('Kies de tweede regelaar');expect(root.querySelector('.chart')).toBeNull();view.remove();
 });
 it('breaks lines at gaps, compares labels and protects exported labels',()=>{
  const point=(at:number)=>({at,span:300});
  expect(measuredRuns([point(0),point(300),point(1500)]).map(r=>r.length)).toEqual([2,1]);
  expect([stageNumber('Speed 3'),stageNumber('High 10 min'),stageNumber('Hoog',['Laag','Hoog'])]).toEqual([3,null,2]);
  const data=fixture();data.runs.second=[{v:'=cmd()',s:0,e:60}];expect(analysisCsv(data)).toContain(`"'=cmd()"`);
 });
});
it('operates only the chosen controller and never offers a status as command',async()=>{
 const send=vi.fn(async(_msg:Record<string,unknown>)=>({}));const card=new ManualVentilation();card.entity='select.wired';card.second='select.radio';
 card.hass={language:'nl',states:{'select.wired':{state:'Stand 1',attributes:{options:['Stand 1','Stand 2']}},'select.radio':{state:'Speed 1',attributes:{options:['Speed 1','Speed 2','Onbekend']}}},callWS:async<T>(msg:Record<string,unknown>)=>{await send(msg);return {} as T;}} as HA;
 document.body.append(card);await card.updateComplete;
 card.shadowRoot!.querySelectorAll<HTMLButtonElement>('.routes button')[1].click();await card.updateComplete;
 const labels=Array.from(card.shadowRoot!.querySelectorAll('.stages button')).map(b=>b.textContent);expect(labels).toEqual(['Speed 1','Speed 2']);
 await card.apply('Speed 2');expect(send).toHaveBeenCalledWith(expect.objectContaining({service_data:{entity_id:'select.radio',option:'Speed 2'}}));card.remove();
});
