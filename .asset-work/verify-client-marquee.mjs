import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
import { parse, compileScript } from '@vue/compiler-sfc'
import { createRenderer, h, nextTick, markRaw } from 'vue'
import { serviceClients, clientRows } from '../src/data/clients.js'

let intersect,disconnected=false
const mediaListeners=new Set(),visibilityListeners=new Set()
const preference={matches:false,addEventListener:(_,fn)=>mediaListeners.add(fn),removeEventListener:(_,fn)=>mediaListeners.delete(fn)}
globalThis.document={hidden:false,addEventListener:(_,fn)=>visibilityListeners.add(fn),removeEventListener:(_,fn)=>visibilityListeners.delete(fn)}
globalThis.IntersectionObserver=class{constructor(fn){intersect=fn}observe(){}disconnect(){disconnected=true}}
globalThis.window={matchMedia:()=>preference,IntersectionObserver}
const require=createRequire(import.meta.url)
const {descriptor}=parse(fs.readFileSync('src/components/ClientMarquee.vue','utf8'))
const compiled=compileScript(descriptor,{id:'client-marquee-check',inlineTemplate:true,templateOptions:{compilerOptions:{hoistStatic:false}}})
const code=compiled.content.replace(/from ['"]vue['"]/g,`from '${pathToFileURL(require.resolve('vue')).href}'`)
 .replace(/import BrandIcon from ['"]\.\/BrandIcon.vue['"]/g,'const BrandIcon={render:()=>null}')
 .replace(/from ['"]@\/([^'"]+)['"]/g,(_,p)=>`from '${pathToFileURL(path.resolve('src',p+'.js')).href}'`)
 .replace(/import ['"]@\/styles\/[^'"]+['"]/g,'')
const Component=(await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)).default
const element=(type,text='')=>markRaw({type,text,props:{},children:[],parent:null})
const renderer=createRenderer({
 createElement:type=>element(type),createText:text=>element('#text',text),createComment:text=>element('#comment',text),
 setText:(node,text)=>node.text=text,setElementText:(node,text)=>{node.text=text;node.children=[]},patchProp:(node,key,_old,value)=>node.props[key]=value,
 insert(node,parent,anchor=null){if(node.parent){const old=node.parent.children.indexOf(node);if(old>=0)node.parent.children.splice(old,1)}const at=anchor?parent.children.indexOf(anchor):-1;parent.children.splice(at<0?parent.children.length:at,0,node);node.parent=parent},
 remove(node){const at=node.parent?.children.indexOf(node);if(at>=0)node.parent.children.splice(at,1)},parentNode:node=>node.parent,nextSibling:node=>node.parent?.children[node.parent.children.indexOf(node)+1]||null
})
const flatten=node=>[node,...node.children.flatMap(flatten)]
const text=node=>node.text+node.children.map(text).join('')
const root=element('root'),app=renderer.createApp({render:()=>h(Component)})
app.directive('reveal',{});app.component('RouterLink',{props:['to'],setup:(props,{slots})=>()=>h('a',{href:props.to},slots.default?.())})
app.mount(root);await nextTick()
const section=flatten(root).find(n=>n.type==='section')
const paused=()=>section.props.class.includes('client-motion-paused')
assert.ok(paused(),'offscreen rows must start paused')
intersect([{isIntersecting:true}]);await nextTick();assert.ok(!paused())
let control=flatten(root).find(n=>n.type==='button')
control.props.onClick();await nextTick();assert.ok(paused());assert.equal(control.props['aria-pressed'],true)
intersect([{isIntersecting:false}]);intersect([{isIntersecting:true}]);await nextTick();assert.ok(paused(),'manual pause must survive viewport changes')
control.props.onClick();await nextTick();assert.ok(!paused())
document.hidden=true;visibilityListeners.forEach(fn=>fn());await nextTick();assert.ok(paused())
document.hidden=false;visibilityListeners.forEach(fn=>fn());await nextTick();assert.ok(!paused())
assert.equal(flatten(root).filter(n=>n.type==='li').length,38)
const groups=flatten(root).filter(n=>n.type==='ul')
assert.equal(groups.filter(n=>n.props['aria-hidden']==='true'&&n.props.inert).length,2)
assert.equal(serviceClients.length,19);assert.deepEqual(clientRows.map(row=>row.length),[10,9])
for(const client of serviceClients){assert.ok(text(root).includes(client.name));if(client.logo)assert.ok(fs.existsSync(path.join('public',client.logo)))}
assert.equal(serviceClients.filter(item=>item.logo).length,13)
const logo=flatten(root).find(n=>n.type==='img'&&n.props['data-brand']==='pinduoduo')
logo.props.onError();await nextTick()
assert.equal(flatten(root).filter(n=>n.type==='img'&&n.props['data-brand']==='pinduoduo').length,0)
assert.ok(text(root).includes('拼多多'),'failed logos must fall back to the name')
preference.matches=true;mediaListeners.forEach(fn=>fn());await nextTick()
assert.ok(section.props.class.includes('client-static'));assert.ok(paused());assert.equal(flatten(root).filter(n=>n.type==='button').length,0)
preference.matches=false;mediaListeners.forEach(fn=>fn());await nextTick();assert.ok(!paused())
app.unmount();assert.ok(disconnected);assert.equal(mediaListeners.size,0);assert.equal(visibilityListeners.size,0)
console.log('Passed: all 19 entries, 13 local logos, hidden/inert duplicates, manual pause, viewport/background pause, reduced-motion static mode, error fallback and lifecycle cleanup.')
