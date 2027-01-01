// @vitest-environment jsdom
import {describe,it,expect} from 'vitest';
import {render} from 'lit';
import {Panel} from '../src/panel';
import type {Snapshot,SettingsView} from '../src/types';

function fixture(data:Record<string,unknown>){
 const panel=new Panel();panel.hass={language:'nl',user:{is_admin:true},states:{'automation.bbq':{state:'on',attributes:{friendly_name:'BBQ'}}},callWS:async<T>()=>({} as T)};
 panel.data={version:'test',mode:'shadow',armed:false,zones:[],tariffs:[],issues:[],events:[],history:[],...data} as unknown as Snapshot;return panel;
}
describe('taking over control',()=>{
 it('counts only required open points and names who still operates the fan',()=>{
  const panel=fixture({control:'shadow',control_health:{ok:false,granted:'shadow',reasons:[{code:'not_armed'}]},readiness:[{zone:'bath',name:'Badkamer',checks:[{code:'ready_owner',ok:false,entities:['automation.bbq']},{code:'ready_fallback',ok:false,optional:true},{code:'ready_resume',ok:true}]}]});
  panel.view='control';const root=document.createElement('div');render(panel.render(),root);
  expect(root.querySelector('.readiness')?.textContent).toContain('Nog 1 punt(en)');expect(root.querySelector('.readiness')?.textContent).toContain('BBQ');
 });
 it('shows lost control instead of readiness',()=>{
  const panel=fixture({control:'shadow',control_health:{ok:false,granted:'without_notifications',reasons:[{code:'actuator_unavailable'}]},readiness:[{zone:'bath',name:'Badkamer',checks:[]}]});
  panel.view='control';const root=document.createElement('div');render(panel.render(),root);
  expect(root.querySelector('.readiness .error')?.textContent).toContain('Ventilator niet bereikbaar');
 });
 it('accepts reviewed references in the draft only',()=>{
  const panel=fixture({zones:[{id:'bath',name:'Badkamer',owners:{owners:[],uncertain:['automation.bbq'],external:'none',reviewed:true,blocked:true},decision:{},forecast:[]}]});
  panel.view='settings';panel.settingsSection='zones';panel.settingsView={fields:[],settings:{},config:{}} as SettingsView;panel.draft={zones:[{id:'bath',name:'Badkamer',actuator:'select.fan'}]};
  const root=document.createElement('div');render(panel.render(),root);
  Array.from(root.querySelectorAll('button')).find(b=>b.textContent==='Deze bedienen mijn ventilator niet')!.click();
  expect((panel.draft.zones as Record<string,unknown>[])[0].accepted_controllers).toEqual(['automation.bbq']);
 });
});
