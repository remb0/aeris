// @vitest-environment jsdom
import {describe,it,expect,vi} from 'vitest';
import {ManualVentilation} from '../src/manual-ventilation';
import {ContextSources} from '../src/context-sources';
describe('migration controls and context',()=>{
 it('only sends an explicit supported selection and does not send on render',async()=>{
  const send=vi.fn(async(_msg:Record<string,unknown>)=>({}));const card=new ManualVentilation();card.entity='select.example';card.hass={language:'nl',states:{'select.example':{state:'Stand 1',attributes:{options:['Stand 1','Stand 2','Stand 3','Stand 4']}}},callWS:async<T>(msg:Record<string,unknown>)=>{await send(msg);return {} as T;}};document.body.append(card);await card.updateComplete;expect(send).not.toHaveBeenCalled();await card.apply('Stand 99');expect(send).not.toHaveBeenCalled();await card.apply('Stand 3');expect(send).toHaveBeenCalledWith({type:'call_service',domain:'select',service:'select_option',service_data:{entity_id:'select.example',option:'Stand 3'}});card.remove();
 });
 it('shows context independently from the control aggregate and preserves unavailable values',async()=>{
  const card=new ContextSources();card.entities=['sensor.temperature','sensor.delta','binary_sensor.rising'];card.hass={language:'nl',states:{'sensor.temperature':{state:'17.4',attributes:{friendly_name:'Room',unit_of_measurement:'°C'}},'sensor.delta':{state:'unknown',attributes:{friendly_name:'Delta',unit_of_measurement:'%'}},'binary_sensor.rising':{state:'off',attributes:{friendly_name:'Rising'}}},callWS:async<T>()=>({} as T)};document.body.append(card);await card.updateComplete;expect(card.shadowRoot?.textContent).toContain('unknown');expect(card.shadowRoot?.textContent).toContain('Rising');expect(card.shadowRoot?.textContent).toContain('regelgemiddelde');card.remove();
 });
});
