import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { createRenderer, ref, markRaw } from 'vue'

// Verify scene wiring and lifecycle without opening a browser or claiming visual QA.
const require=createRequire(import.meta.url)
const source=fs.readFileSync('src/composables/useForegroundScroll.js','utf8')
const code=source.replace(/from ['"]vue['"]/g,`from '${pathToFileURL(require.resolve('vue')).href}'`).replace(/import \{ gsap \} from 'gsap'/,"const gsap = globalThis.__scrollMocks.gsap").replace(/import \{ ScrollTrigger \} from 'gsap\/ScrollTrigger'/,"const ScrollTrigger = globalThis.__scrollMocks.ScrollTrigger")
const renderer=createRenderer({createComment:()=>({}),insert(){},remove(){},parentNode(){},nextSibling(){}})
let run=0
for(const mode of ['desktop','short','mobile','reduced']){
 const timelines=[],tweens=[],frames=new Map(),classes=new Set(),imageListeners=new Map(),scenes=[]
 let cleanup,frameId=0,reverted=false,resolveFonts,refreshes=0
 const conditions={desktop:mode==='desktop'||mode==='short',roomy:mode==='desktop',fine:mode==='desktop'||mode==='short',motion:mode!=='reduced'}
 const fakeGSAP={registerPlugin(){},matchMedia:()=>({add(_conditions,fn){cleanup=fn({conditions})},revert(){reverted=true;cleanup?.()}}),timeline(options){const timeline={options,steps:[],fromTo(target,from,to,at){this.steps.push({target,from,to,at});return this}};timelines.push(timeline);return timeline},fromTo(target,from,to){const tween={target,from,to};tweens.push(tween);return tween}}
 globalThis.__scrollMocks={gsap:fakeGSAP,ScrollTrigger:{refresh:()=>refreshes++}}
 globalThis.requestAnimationFrame=fn=>{frames.set(++frameId,fn);return frameId}
 globalThis.cancelAnimationFrame=id=>frames.delete(id)
 globalThis.window={innerHeight:mode==='short'?650:950}
 globalThis.document={fonts:{ready:new Promise(resolve=>resolveFonts=resolve)}}
 const node=name=>markRaw({name,getBoundingClientRect:()=>({height:600}),closest:selector=>name==='intro-title'&&selector==='.intro'?{}:null,querySelectorAll:()=>[node('char1'),node('char2')]})
 const image={complete:false,addEventListener:(name,fn)=>imageListeners.set(name,fn),removeEventListener:name=>imageListeners.delete(name)}
 const nodes=new Map()
 const page=markRaw({classList:{add:name=>classes.add(name),remove:name=>classes.delete(name)},querySelector(selector){if(!nodes.has(selector))nodes.set(selector,node(selector));return nodes.get(selector)},querySelectorAll(selector){
  if(selector==='img')return[image]
  if(selector==='[data-scroll-text]')return[node('intro-title'),node('culture-title'),node('services-title')]
  if(selector==='.culture-nodes > li')return Array.from({length:5},(_,i)=>node('culture'+i))
  if(selector==='.service-motion')return Array.from({length:3},(_,i)=>node('service'+i))
  return[node(selector+'1'),node(selector+'2')]
 }})
 const module=await import(`data:text/javascript;base64,${Buffer.from(code+'\n// scenario '+run++).toString('base64')}`)
 const app=renderer.createApp({setup(){module.useForegroundScroll(ref(page),value=>scenes.push(value));return()=>null}})
 app.mount({})
 if(mode==='reduced'){
  assert.equal(timelines.length,0);assert.equal(tweens.length,0);assert.equal(classes.size,0);assert.equal(scenes.at(-1),null)
 }else{
  assert.ok(classes.has('foreground-scroll-ready'))
  const story=timelines.find(t=>t.options.scrollTrigger.onUpdate)
  assert.equal(Boolean(story.options.scrollTrigger.pin),mode==='desktop')
  for(const progress of [0,.5,.99,.1])story.options.scrollTrigger.onUpdate({progress})
  assert.deepEqual(scenes.slice(-4),[0,1,2,0],'story must follow scroll in both directions')
  assert.ok(timelines.every(t=>typeof t.options.scrollTrigger.scrub==='number'))
  assert.ok(tweens.every(t=>typeof t.to.scrollTrigger.scrub==='number'))
  if(mode==='mobile'){
   assert.ok(timelines[0].steps[0].to.scale<=1.03)
   assert.equal(timelines[0].steps[0].to.rotation,0)
   assert.ok(!story.options.scrollTrigger.pin)
  }
 }
 // Multiple late asset events must coalesce into a single refresh frame.
 imageListeners.get('load')?.();imageListeners.get('error')?.();assert.equal(frames.size,1)
 Array.from(frames.values()).forEach(fn=>fn());frames.clear();assert.equal(refreshes,1)
 app.unmount();assert.ok(reverted);assert.equal(classes.size,0);assert.equal(imageListeners.size,0);assert.equal(frames.size,0)
 resolveFonts();await Promise.resolve();assert.equal(frames.size,0,'late fonts must not revive an unmounted page')
}
const home=fs.readFileSync('src/views/Home.vue','utf8')
assert.ok(!/class="hero-(?:copy|visual-track)" data-parallax/.test(home),'foreground wrappers must not have a second transform controller')
assert.ok(!/story-picture-track" data-parallax/.test(home))
console.log('Passed: scroll-scrub wiring, reversible scene selection, desktop-only eligible pin, short/mobile fallback, reduced-motion readable state, refresh batching and route cleanup.')
