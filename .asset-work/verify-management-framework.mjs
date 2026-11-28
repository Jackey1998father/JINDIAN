import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
import { parse, compileScript } from '@vue/compiler-sfc'
import { createRenderer, h, nextTick, markRaw } from 'vue'
import { managementFunctions, serviceStages, qualityGates, feedbackExamples, voiceStepLabels, functionTitle } from '../src/data/managementFramework.js'
import { operationsScenarios, operationProgressLabels } from '../src/data/operationsDemo.js'

const require=createRequire(import.meta.url),compiledCache=new Map()
function compileVue(filename){
 const absolute=path.resolve(filename)
 if(compiledCache.has(absolute))return compiledCache.get(absolute)
 const {descriptor}=parse(fs.readFileSync(absolute,'utf8'))
 let code=compileScript(descriptor,{id:'mg-'+compiledCache.size,inlineTemplate:true,templateOptions:{compilerOptions:{hoistStatic:false}}}).content
 code=code.replace(/import ['"][^'"]+\.css['"]/g,'')
 code=code.replace(/from ['"]vue['"]/g,`from '${pathToFileURL(require.resolve('vue')).href}'`)
 code=code.replace(/from ['"]([^'"]+\.vue)['"]/g,(_,p)=>`from '${compileVue(p.startsWith('@/')?path.join('src',p.slice(2)):path.resolve(path.dirname(absolute),p))}'`)
 code=code.replace(/from ['"]@\/([^'"]+)['"]/g,(_,p)=>`from '${pathToFileURL(path.resolve('src',p+'.js')).href}'`)
 const url=`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`
 compiledCache.set(absolute,url);return url
}
const mediaListeners=new Set(),visibilityListeners=new Set(),observers=[],frames=new Map(),timers=new Map()
let frameId=0,timerId=0,scrollCalls=0
const media={matches:false,addEventListener:(_,fn)=>mediaListeners.add(fn),removeEventListener:(_,fn)=>mediaListeners.delete(fn)}
globalThis.requestAnimationFrame=fn=>{frames.set(++frameId,fn);return frameId};globalThis.cancelAnimationFrame=id=>frames.delete(id)
globalThis.setTimeout=fn=>{timers.set(++timerId,fn);return timerId};globalThis.clearTimeout=id=>timers.delete(id)
globalThis.IntersectionObserver=class{constructor(fn){this.fn=fn;observers.push(this)}observe(target){this.target=target}disconnect(){this.disconnected=true}}
globalThis.window={matchMedia:()=>media,IntersectionObserver}
globalThis.document={hidden:false,addEventListener:(_,fn)=>visibilityListeners.add(fn),removeEventListener:(_,fn)=>visibilityListeners.delete(fn),getElementById:id=>flatten(root).find(n=>n.props.id===id)}
const element=(type,text='')=>markRaw({type,text,props:{},children:[],parent:null,scrollIntoView(){scrollCalls++}})
const renderer=createRenderer({
 createElement:type=>element(type),createText:text=>element('#text',text),createComment:text=>element('#comment',text),setText:(node,text)=>node.text=text,
 setElementText:(node,text)=>{node.text=text;node.children=[]},patchProp:(node,key,_old,value)=>node.props[key]=value,
 insert(node,parent,anchor=null){if(node.parent){const old=node.parent.children.indexOf(node);if(old>=0)node.parent.children.splice(old,1)}const at=anchor?parent.children.indexOf(anchor):-1;parent.children.splice(at<0?parent.children.length:at,0,node);node.parent=parent},
 remove(node){const at=node.parent?.children.indexOf(node);if(at>=0)node.parent.children.splice(at,1)},parentNode:node=>node.parent,nextSibling:node=>node.parent?.children[node.parent.children.indexOf(node)+1]||null
})
const flatten=node=>[node,...node.children.flatMap(flatten)],text=node=>node.text+node.children.map(text).join('')
const hasClass=(n,name)=>typeof n.props.class==='string'&&n.props.class.split(' ').includes(name)
const byClass=name=>flatten(root).find(n=>hasClass(n,name))
const buttons=node=>flatten(node).filter(n=>n.type==='button')
const pressed=node=>buttons(node).filter(n=>n.props['aria-pressed']===true)
const click=async node=>{assert.ok(node);node.props.onClick();await nextTick()}
const root=element('root'),Management=(await import(compileVue('src/views/Management.vue'))).default
const app=renderer.createApp({render:()=>h(Management)})
app.directive('reveal',{});app.directive('interactive',{});app.component('RouterLink',{props:['to'],setup:(props,{slots})=>()=>h('a',{href:props.to},slots.default?.())})
app.mount(root);await nextTick()
assert.equal(serviceStages.length,10);assert.equal(managementFunctions.length,8)
assert.ok(text(root).includes('运营管理框架示意'))
assert.equal(pressed(byClass('mg-journey-nodes')).length,1)
// All eight roles must drive their default flow stage and role detail.
for(const role of managementFunctions){
 const roleButton=role.id==='operations'?byClass('mg-governance-root'):buttons(byClass('mg-framework-lanes')).find(n=>text(n).includes(role.title))
 await click(roleButton)
 assert.ok(text(byClass('mg-function-detail')).includes(role.headline))
 assert.ok(text(pressed(byClass('mg-journey-nodes'))[0]).includes(serviceStages.find(s=>s.id===role.defaultStage).title))
}
// Every stage updates details and the corresponding lead role, not just its visual state.
for(const stage of serviceStages){
 await click(buttons(byClass('mg-journey-nodes')).find(n=>text(n).includes(stage.title)))
 assert.equal(pressed(byClass('mg-journey-nodes')).length,1)
 assert.ok(text(byClass('mg-stage-detail')).includes(stage.headline))
 assert.ok(text(byClass('mg-stage-lead')).includes(functionTitle(stage.lead)))
 assert.ok(text(byClass('mg-function-detail')).includes(managementFunctions.find(r=>r.id===stage.lead).headline))
 for(const record of stage.outputs)assert.ok(text(byClass('mg-stage-columns')).includes(record))
}
for(const gate of qualityGates){
 await click(buttons(byClass('mg-quality-gates')).find(n=>text(n).includes(gate.title)))
 assert.ok(text(pressed(byClass('mg-journey-nodes'))[0]).includes(serviceStages.find(s=>s.id===gate.stageId).title))
 assert.ok(text(byClass('mg-function-detail')).includes(managementFunctions.find(r=>r.id==='quality').headline))
 assert.ok(text(byClass('mg-quality-detail')).includes(gate.checks[0]))
}
await click(buttons(byClass('mg-quality-detail'))[0]);assert.equal(scrollCalls,1)
const voice=byClass('mg-voice')
for(const example of feedbackExamples){
 await click(buttons(byClass('mg-voice-case-tabs')).find(n=>text(n).includes(example.label)))
 assert.ok(text(byClass('mg-voice-message')).includes(example.message))
 for(let i=0;i<voiceStepLabels.length;i++){
  await click(buttons(byClass('mg-voice-route'))[i])
  assert.equal(pressed(byClass('mg-voice-route')).length,1)
  assert.ok(text(byClass('mg-voice-step-detail')).includes(example.details[i]))
  assert.ok(text(byClass('mg-voice-step-detail')).includes(example.evidence[i]))
 }
}
assert.ok(text(voice).includes('非真实投诉记录'))
// Animated paths are enabled only while visible; demo playback finishes without looping.
observers.forEach(observer=>observer.fn([{isIntersecting:true}]))
await nextTick()
assert.ok(hasClass(voice,'flow-running'))
await click(byClass('mg-play-control'));assert.equal(timers.size,1)
for(let i=0;i<5;i++){const callbacks=[...timers.values()];timers.clear();callbacks.forEach(fn=>fn());await nextTick()}
assert.equal(timers.size,0);assert.ok(text(pressed(byClass('mg-voice-route'))[0]).includes(voiceStepLabels[5]))
await click(byClass('mg-play-control'));assert.equal(timers.size,1)
document.hidden=true;visibilityListeners.forEach(fn=>fn());await nextTick();assert.equal(timers.size,0);assert.ok(!hasClass(voice,'flow-running'))
document.hidden=false;visibilityListeners.forEach(fn=>fn());await nextTick();assert.equal(timers.size,0,'visibility must not automatically restart playback')
media.matches=true;mediaListeners.forEach(fn=>fn());await nextTick();assert.ok(!byClass('mg-play-control'));assert.ok(!hasClass(voice,'flow-running'))
await click(buttons(byClass('mg-voice-route'))[2]);assert.equal(pressed(byClass('mg-voice-route'))[0],buttons(byClass('mg-voice-route'))[2])
const ids=flatten(root).filter(n=>n.props.id).map(n=>n.props.id);assert.equal(new Set(ids).size,ids.length)
for(const node of flatten(root).filter(n=>n.props['aria-controls']))assert.ok(ids.includes(node.props['aria-controls']))
app.unmount();assert.equal(timers.size,0);assert.equal(frames.size,0);assert.equal(mediaListeners.size,0);assert.equal(visibilityListeners.size,0);assert.ok(observers.every(o=>o.disconnected))
const roleIds=new Set(managementFunctions.map(r=>r.id)),stageIds=new Set(serviceStages.map(s=>s.id))
for(const role of managementFunctions){assert.ok(stageIds.has(role.defaultStage));for(const id of role.partners)assert.ok(roleIds.has(id))}
for(const stage of serviceStages){assert.ok(stage.owners.includes(stage.lead));for(const id of stage.owners)assert.ok(roleIds.has(id));assert.ok(stage.actions.length>=3&&stage.inputs.length>=2&&stage.outputs.length>=2&&stage.control&&stage.exception)}
for(const gate of qualityGates){assert.ok(gate.stageIds.includes(gate.stageId));gate.stageIds.forEach(id=>assert.ok(stageIds.has(id)))}
for(const example of feedbackExamples){assert.equal(example.details.length,voiceStepLabels.length);assert.equal(example.evidence.length,voiceStepLabels.length);assert.ok(stageIds.has(example.stageId))}
for(const scenario of operationsScenarios)assert.equal(scenario.stages.length,operationProgressLabels.length)
console.log('Passed: 8 role/10 stage two-way linkage, 4 quality gates, 4 feedback examples x 6 steps, finite playback, visibility/reduced-motion controls, unique accessible targets, source references and lifecycle cleanup.')
