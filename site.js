'use strict'
const get=selector=>document.querySelector(selector)
const menu=get('#menu')
function expand(open){
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню')
}
menu.addEventListener('click',()=>expand(menu.getAttribute('aria-expanded')!=='true'))
document.addEventListener('click',e=>{
  if(!menu.contains(e.target)) expand(false)
})
document.addEventListener('focusin',e=>{
  if(!e.target.closest('header')) expand(false)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){
    expand(false)
    menu.focus()
  }
})
matchMedia('(max-width:760px)').addEventListener('change',()=>expand(false))
const features=Array.from(document.querySelectorAll('.features button'))
const view=get('#view img'), gallery=get('.gallery'), statusLine=get('#current')
let index=0
function show(i){
  index=(i+features.length)%features.length
  const screen=features[index].dataset
  features.forEach((item,n)=>item.setAttribute('aria-pressed',String(index===n)))
  view.src='assets/'+screen.screen+'.webp'
  view.alt=screen.alt
  statusLine.textContent=(index+1)+' из '+features.length+'. '+screen.alt
}
features.forEach((item,i)=>{
  item.addEventListener('click',()=>show(i))
})
get('.next').addEventListener('click',()=>show(index+1))
get('.prev').addEventListener('click',()=>show(index-1))
get('#apps').addEventListener('keydown',e=>{
  if(e.target.tagName!=='BUTTON'||!['ArrowRight','ArrowLeft'].includes(e.key))return
  e.preventDefault()
  show(index+(e.key==='ArrowRight'?1:-1))
  if(e.target.dataset.screen) features[index].focus()
})
let start=null
gallery.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
gallery.addEventListener('touchend',e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>40 && Math.abs(dx)>1.5*Math.abs(dy)) show(index+(dx<0?1:-1))
  start=null
},{passive:true})
gallery.addEventListener('touchcancel',()=>{start=null})
const dialog=get('dialog')
get('#privacy').addEventListener('click',()=>dialog.showModal())
dialog.addEventListener('click',e=>{
  const r=dialog.getBoundingClientRect()
  if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right) dialog.close()
})
