import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { parse, compileScript } from '@vue/compiler-sfc'
import { createRenderer, h, nextTick, markRaw } from 'vue'
import { createRouter, createMemoryHistory } from 'vue-router'

const require=createRequire(import.meta.url)
let scrollRestored
const main={inert:false},footer={inert:false}
const listeners=new Set()
const media={matches:true,addEventListener:(_,fn)=>listeners.add(fn),removeEventListener:(_,fn)=>listeners.delete(fn)}
const originalStyle={position:'relative',top:'',left:'',right:'',width:'',overflow:'visible'}
globalThis.document={body:{style:{...originalStyle}},documentElement:{style:{overflowY:'scroll',scrollBehavior:'smooth'}},getElementById:id=>id==='main'?main:null,querySelector:selector=>selector==='.footer'?footer:null,activeElement:null}
globalThis.window={matchMedia:()=>media,scrollX:0,scrollY:836,scrollTo:value=>scrollRestored=value}
const flatten=node=>[node,...node.children.flatMap(flatten)]
const element=(type,text='')=>markRaw({type,text,props:{},children:[],parent:null,
 focus(){document.activeElement=this},
 querySelector(selector){return this.querySelectorAll(selector)[0]},
 querySelectorAll(selector){return flatten(this).filter(n=>selector==='a'?n.type==='a':n.type==='a'&&n.props.href||n.type==='button'&&!n.props.disabled)}
})
const renderer=createRenderer({
 createElement:type=>element(type),createText:text=>element('#text',text),createComment:text=>element('#comment',text),
 setText:(node,text)=>node.text=text,setElementText:(node,text)=>{node.text=text;node.children=[]},patchProp:(node,key,_old,value)=>node.props[key]=value,
 insert(node,parent,anchor=null){if(node.parent){const old=node.parent.children.indexOf(node);if(old>=0)node.parent.children.splice(old,1)}const at=anchor?parent.children.indexOf(anchor):-1;parent.children.splice(at<0?parent.children.length:at,0,node);node.parent=parent},
 remove(node){const at=node.parent?.children.indexOf(node);if(at>=0)node.parent.children.splice(at,1)},parentNode:node=>node.parent,nextSibling:node=>node.parent?.children[node.parent.children.indexOf(node)+1]||null
})
const {descriptor}=parse(fs.readFileSync('src/components/Header.vue','utf8'))
const compiled=compileScript(descriptor,{id:'mobile-menu-test',inlineTemplate:true,templateOptions:{compilerOptions:{hoistStatic:false}}})
const code=compiled.content.replace(/from ['"]vue['"]/g,`from '${pathToFileURL(require.resolve('vue')).href}'`).replace(/from ['"]vue-router['"]/g,`from '${import.meta.resolve('vue-router')}'`)
const Header=(await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)).default
const router=createRouter({history:createMemoryHistory(),routes:[{path:'/:pathMatch(.*)*',component:{render:()=>null}}]})
await router.push('/');await router.isReady()
const root=element('root'),app=renderer.createApp({render:()=>h(Header)})
app.use(router);app.mount(root);await nextTick()
const toggle=flatten(root).find(n=>n.type==='button')
const nav=flatten(root).find(n=>n.type==='nav')
const header=flatten(root).find(n=>n.type==='header')
assert.equal(nav.props.inert,true)
async function openMenu(){toggle.props.onClick();await nextTick();await nextTick();assert.equal(toggle.props['aria-expanded'],true);assert.equal(nav.props.inert,false)}
await openMenu()
assert.equal(document.body.style.position,'fixed');assert.equal(document.body.style.top,'-836px')
assert.equal(main.inert,true);assert.equal(footer.inert,true)
assert.equal(document.activeElement,nav.children.find(n=>n.type==='a'))
const controls=header.querySelectorAll('a[href], button:not([disabled])')
let prevented=false
controls.at(-1).focus();header.props.onKeydown({key:'Tab',preventDefault:()=>prevented=true})
assert.ok(prevented);assert.equal(document.activeElement,controls[0])
header.props.onKeydown({key:'Tab',shiftKey:true,preventDefault(){}});assert.equal(document.activeElement,controls.at(-1))
header.props.onKeydown({key:'Escape',preventDefault(){}});await nextTick()
assert.equal(document.activeElement,toggle);assert.equal(main.inert,false);assert.equal(footer.inert,false)
assert.deepEqual(document.body.style,originalStyle);assert.equal(document.documentElement.style.overflowY,'scroll')
assert.equal(document.documentElement.style.scrollBehavior,'smooth');assert.equal(scrollRestored.top,836)
await openMenu();await router.push('/management');await nextTick();assert.equal(toggle.props['aria-expanded'],false)
assert.equal(document.body.style.position,'relative')
await openMenu();media.matches=false;listeners.forEach(fn=>fn());await nextTick()
assert.equal(toggle.props['aria-expanded'],false);assert.equal(nav.props.inert,false)
media.matches=true;listeners.forEach(fn=>fn());await nextTick();await openMenu()
app.unmount();assert.deepEqual(document.body.style,originalStyle);assert.equal(main.inert,false);assert.equal(listeners.size,0)
console.log('Passed: mobile menu inert state, scroll lock and restoration, initial focus, Tab cycling, Escape, route close, orientation breakpoint close and unmount cleanup.')
