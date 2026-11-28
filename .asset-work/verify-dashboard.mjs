import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
import { parse, compileScript } from '@vue/compiler-sfc'
import { createRenderer, h, nextTick } from 'vue'
import { operationsScenarios, trendPoints } from '../src/data/operationsDemo.js'

const callbacks=new Map()
let sequence=0, intersection
const mediaListeners=new Set(), visibilityListeners=new Set()
const media={matches:false,addEventListener:(_,fn)=>mediaListeners.add(fn),removeEventListener:(_,fn)=>mediaListeners.delete(fn)}
globalThis.requestAnimationFrame=fn=>{callbacks.set(++sequence,fn);return sequence}
globalThis.cancelAnimationFrame=id=>callbacks.delete(id)
globalThis.document={hidden:false,addEventListener:(_,fn)=>visibilityListeners.add(fn),removeEventListener:(_,fn)=>visibilityListeners.delete(fn)}
globalThis.IntersectionObserver=class {constructor(fn){intersection=fn}observe(){}disconnect(){this.disconnected=true}}
globalThis.window={matchMedia:()=>media,IntersectionObserver}
function tick(now){const work=[...callbacks.values()];callbacks.clear();work.forEach(fn=>fn(now))}
const require=createRequire(import.meta.url)
const {descriptor}=parse(fs.readFileSync('src/components/OperationsDashboard.vue','utf8'))
const compiled=compileScript(descriptor,{id:'operations-test',inlineTemplate:true,templateOptions:{compilerOptions:{hoistStatic:false}}})
const code=compiled.content.replace(/from ['"]vue['"]/g,`from '${pathToFileURL(require.resolve('vue')).href}'`).replace(/from ['"]@\/([^'"]+)['"]/g,(_,p)=>`from '${pathToFileURL(path.resolve('src',p+'.js')).href}'`).replace(/import ['"]@\/styles\/[^'"]+['"]/g,'')
const Component=(await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)).default
const element=(type,text='')=>({type,text,props:{},children:[],parent:null})
const renderer=createRenderer({
 createElement:type=>element(type),createText:text=>element('#text',text),createComment:text=>element('#comment',text),
 setText:(node,text)=>node.text=text,setElementText:(node,text)=>{node.text=text;node.children=[]},patchProp:(node,key,_old,value)=>node.props[key]=value,
 insert(node,parent,anchor=null){if(node.parent){const old=node.parent.children.indexOf(node);if(old>=0)node.parent.children.splice(old,1)}const at=anchor?parent.children.indexOf(anchor):-1;parent.children.splice(at<0?parent.children.length:at,0,node);node.parent=parent},
 remove(node){const at=node.parent?.children.indexOf(node);if(at>=0)node.parent.children.splice(at,1)},parentNode:node=>node.parent,nextSibling:node=>node.parent?.children[node.parent.children.indexOf(node)+1]||null
})
const flatten=node=>[node,...node.children.flatMap(flatten)]
const text=node=>node.text+node.children.map(text).join('')
const root=element('root'),app=renderer.createApp({render:()=>h(Component)})
app.directive('reveal',{});app.mount(root);await nextTick()
assert.equal(callbacks.size,0,'offscreen dashboard must not animate')
intersection([{isIntersecting:true}]);assert.equal(callbacks.size,1)
tick(0);tick(550);await nextTick()
assert.ok(!text(flatten(root).find(n=>n.props.class==='op-metric-number')).includes('12,860'),'counter should still be in flight')
tick(1100);await nextTick();assert.equal(callbacks.size,0)
assert.ok(text(root).includes('12,860'));assert.ok(text(root).includes('99.2'))
let tabs=flatten(root).filter(n=>n.type==='button').slice(0,3)
tabs[1].props.onClick();await nextTick();tick(2000);tick(3100);await nextTick()
assert.deepEqual(tabs.map(n=>n.props['aria-pressed']),[false,true,false])
assert.ok(text(root).includes('8,640'));assert.ok(text(root).includes('9,000'))
const dayButtons=flatten(root).filter(n=>n.type==='button').slice(3)
dayButtons[2].props.onFocus();await nextTick()
assert.ok(text(root).includes('第 3 日'));assert.ok(text(root).includes('8,100'))
media.matches=true;mediaListeners.forEach(fn=>fn());tabs[2].props.onClick();await nextTick()
assert.equal(callbacks.size,0,'reduced-motion should show final values directly')
assert.ok(text(root).includes('4,260'))
media.matches=false;tabs[0].props.onClick();await nextTick();assert.equal(callbacks.size,1)
intersection([{isIntersecting:false}]);assert.equal(callbacks.size,0,'leaving viewport must cancel pending animation')
intersection([{isIntersecting:true}]);assert.equal(callbacks.size,0,'re-entry should not replay repeatedly')
tabs[1].props.onClick();await nextTick();assert.equal(callbacks.size,1)
document.hidden=true;visibilityListeners.forEach(fn=>fn());assert.equal(callbacks.size,0)
assert.ok(text(root).includes('数值与趋势均为示例'))
app.unmount();assert.equal(mediaListeners.size,0);assert.equal(visibilityListeners.size,0);assert.equal(callbacks.size,0)
for(const item of operationsScenarios){assert.equal(item.trend.at(-1),item.served);assert.ok(item.served<=item.planned);for(const point of trendPoints(item.trend)){assert.ok(point.x>=36&&point.x<=644);assert.ok(point.y>=28&&point.y<=188)}}
console.log('Passed: viewport entry, count-up completion, all scene switches, chart focus, reduced motion, offscreen/hidden cancellation, lifecycle cleanup and example-data consistency.')
