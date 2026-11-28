import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
import { parse, compileScript } from '@vue/compiler-sfc'
import { createRenderer, h, nextTick, ref } from 'vue'
import { managementFunctions, serviceStages } from '../src/data/management.js'
import { careers, filterCareers } from '../src/data/careers.js'

// Mount the new component in Vue's native custom renderer. No browser required.
const require=createRequire(import.meta.url)
const source=fs.readFileSync('src/components/StoryPicture.vue','utf8')
const { descriptor }=parse(source)
const compiled=compileScript(descriptor,{id:'story-picture-check',inlineTemplate:true})
const code=compiled.content.replace(/from ['"]vue['"]/g,`from '${pathToFileURL(require.resolve('vue')).href}'`)
const Component=(await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)).default
const element=(type,text='')=>({type,text,props:{},children:[],parent:null})
const renderer=createRenderer({
  createElement:type=>element(type), createText:text=>element('#text',text), createComment:text=>element('#comment',text),
  setText:(node,text)=>node.text=text, setElementText:(node,text)=>{node.text=text;node.children=[]},
  patchProp:(node,key,_old,value)=>node.props[key]=value,
  insert(node,parent,anchor=null){if(node.parent){const old=node.parent.children.indexOf(node);if(old>=0)node.parent.children.splice(old,1)}const at=anchor?parent.children.indexOf(anchor):-1;parent.children.splice(at<0?parent.children.length:at,0,node);node.parent=parent},
  remove(node){const at=node.parent?.children.indexOf(node);if(at>=0)node.parent.children.splice(at,1)},
  parentNode:node=>node.parent, nextSibling:node=>node.parent?.children[node.parent.children.indexOf(node)+1]||null
})
const flatten=node=>[node,...node.children.flatMap(flatten)]
const text=node=>node.text+node.children.map(text).join('')
for(const kitchen of [false,true]){
  const container=element('root')
  const scene=ref(null)
  const app=renderer.createApp({render:()=>h(Component,{kitchen,sceneIndex:scene.value})})
  app.directive('interactive',{})
  app.mount(container)
  const buttons=flatten(container).filter(node=>node.type==='button')
  assert.equal(buttons.length,3)
  for(let index=0;index<3;index++){
    buttons[index].props.onClick()
    await nextTick()
    assert.deepEqual(buttons.map(node=>node.props['aria-pressed']),buttons.map((_,i)=>i===index))
    const expected=kitchen?['新鲜滋味，从细致准备开始。','专业协作，让出品更有序。','从厨房到现场，延续每一份认真。']:['为忙碌日常，注入新鲜能量。','以美味相聚，让交流自然发生。','每一份反馈，都为体验加分。']
    assert.ok(text(container).includes(expected[index]))
  }
  scene.value=0;await nextTick()
  assert.equal(buttons[0].props['aria-pressed'],true)
  buttons[1].props.onClick();await nextTick()
  assert.equal(buttons[1].props['aria-pressed'],true,'manual choice should work between scroll scene changes')
  scene.value=2;await nextTick();assert.equal(buttons[2].props['aria-pressed'],true)
  scene.value=null;await nextTick();assert.equal(buttons[2].props['aria-pressed'],true)
  const img=flatten(container).find(node=>node.type==='img')
  assert.ok(fs.existsSync(path.join('public',img.props.src)))
  assert.ok(img.props.alt.length>10)
  assert.equal(Number(img.props.width),1536)
  app.unmount()
}
const ids=new Set(managementFunctions.map(item=>item.id))
for(const item of managementFunctions)for(const id of item.partners)assert.ok(ids.has(id))
for(const stage of serviceStages)for(const id of stage.owners)assert.ok(ids.has(id))
assert.equal(filterCareers('全部方向').length,careers.length)
assert.ok(filterCareers('全部方向','厨师').some(job=>job.id==='culinary'))
assert.ok(!fs.readFileSync('src/components/SiteAtmosphere.vue','utf8').includes('cursor-companion'))
console.log('Passed: both story variants, all 6 button states, image assets and alt text, management references, career search, cursor remains removed.')
