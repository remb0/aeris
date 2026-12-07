// @vitest-environment jsdom
import {describe,it,expect} from 'vitest';
import {render} from 'lit';
import {Panel} from '../src/panel';
import {Timeline,stepSegments} from '../src/timeline';
import type {Snapshot} from '../src/types';
describe('shower-first merged plan',()=>{
 it('shows humidity, actual fan and shower together without a separate ventilation tab or water chart',()=>{
  const panel=new Panel();panel.hass={language:'nl',user:{is_admin:true},states:{},callWS:async<T>()=>({} as T)};
  panel.data={version:'test',at:new Date().toISOString(),mode:'shadow',armed:false,shower:false,shower_zone:'bath',ventilation_focus:'shower_first',history:[],tariffs:[],issues:[],events:[],zones:[{id:'bath',name:'Badkamer',humidity:65,select_options:['Stand 1','Stand 2','Stand 3','Stand 4'],decision:{actual:25,desired:75,reason:'drying',blocked:'shadow'},forecast:[]}]} as unknown as Snapshot;
  const root=document.createElement('div');render(panel.render(),root);
  expect(root.querySelector('.app-tabs')?.textContent).not.toContain('Ventilatie');
  expect(root.querySelectorAll('aeris-timeline')).toHaveLength(1);
  expect(root.querySelector<Timeline>('aeris-timeline')?.metric).toBe('humidity');
  expect(root.textContent).toContain('Stand 1');expect(root.textContent).toContain('Advies: Stand 3');
 });
 it('plots fan steps with gaps, keeping missing operation unknown',()=>{
  const runs=stepSegments([{at:0,value:25},{at:60,value:75},{at:120,value:null},{at:180,value:50},{at:1000,value:75}],0,1200);
  expect(runs).toHaveLength(3);expect(runs[0]).toContain('45.00,314.50 45.00,283.50');
  const chart=new Timeline();chart.locale='nl';chart.zone='bath';chart.now=600;
  chart.history=[{at:540,zone:'bath',humidity:70,temperature:22,actual:75,desired:75,shower:true,shower_evidence:'motion_supported_inference',presence:true,heating:false}];
  chart.stageOptions=['Stand 1','Stand 2','Stand 3','Stand 4'];
  const root=document.createElement('div');render(chart.render(),root);
  expect(root.querySelector('.actual-stage')).not.toBeNull();
  expect(root.querySelector('.shower-span title')?.textContent).toContain('Douche gedetecteerd');
  expect(root.textContent).toContain('Ventilatiestand');
 });
});
