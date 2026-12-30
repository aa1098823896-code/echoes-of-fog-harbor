const commands=[
 ['play','播放或暂停',' '],['quad','四路并看','q'],['journal','值班簿','j'],['directory','查号','s'],['phone','电话','p'],['replay','回放','r'],['mail','信箱','m'],['city','出门','l'],['scratch','手记','n'],['sound','声音','v'],['full','全屏','f'],['filter','显像','c'],['help','帮助','?'],['settings','设置',','],['advance','下一动静','t'],['job','生计','b'],['scan','看热点','h'],['chase','追影底片','a']
]
const keyOf=id=>ui.keys[id]||commands.find(q=>q[0]===id)?.[2]
function afterInput(){
 if(g&&ui.page!=='title')save()
 prevTick=performance.now();ui.inputAt=ui.t;paint()
}
function runZone(z){
 if(!z)return false
 let old=ui.page
 if(!ui.audio&&ui.want)enableAudio(true)
 if(z.id!=='sound')fx(z.kind==='object'?'snap':'tap')
 const activeLesson=lessonHere
 z.run(z)
 markLesson(z,activeLesson)
 if(old!==ui.page)speak(ui.page==='watch'?'监看现场':z.tip)
 afterInput();return true
}
const trigger=id=>runZone(zones.find(z=>z.id===id))
function makePoint(e){
 const r=stage.getBoundingClientRect()
 return tubeFX.project((e.clientX-r.left)*stage.width/r.width/mul,(e.clientY-r.top)*stage.height/r.height/mul)
}
// 中文候选窗跟着光标走。文字和选区都在十二格字模上画，浏览器输入框只负责编辑。
function field(id,x,y,w,h,tip,value,write,submit,maxChars=32){
 const active=ime===document.activeElement&&ime.dataset.name===id
 const v=String(active?ime.value:value),start=active?ime.selectionStart:v.length,end=active?ime.selectionEnd:start
 const caret=active&&ime.selectionDirection==='backward'?start:end,y0=y+floor((h-12)/2)
 let spans=[0],idx=[0]
 for(let ch of inputUnits(v)){idx.push(idx.at(-1)+ch.length);spans.push(spans.at(-1)+twZH(langBook?ch.normalize('NFC'):ch))}
 let ci=idx.findIndex(k=>k>=caret),left=clamp(0,active?+ime.dataset.left||0:idx.length-1,ci)
 while(spans[ci]-spans[left]>w-12)left++
 while(left>0&&spans.at(-1)-spans[left-1]<=w-12)left--
 if(!active)while(left>0&&spans[ci]-spans[left-1]<=w-12)left--
 let right=left
 while(right+1<idx.length&&spans[right+1]-spans[left]<=w-12)right++
 const at=i=>x+5+spans[i]-spans[left]
 const cursor=n=>{
  if(n<x+3)return idx[max(0,left-1)]
  for(let i=left;i<right;i++)if(n<(at(i)+at(i+1))/2)return idx[i]
  return idx[n>x+w-4?min(right+1,idx.length-1):right]
 }
 let def={id,x,y,w,h,write,submit,cursor}
 if(active){
  ui.field=def;ime.dataset.left=left
  const r=stage.getBoundingClientRect()
  ime.style.left=R(r.left+at(ci)*mul*r.width/stage.width)+'px'
  ime.style.top=R(r.top+(y0+10)*mul*r.height/stage.height)+'px'
 }
 const open=()=>{
  const index=ui.mx<0?v.length:cursor(ui.mx)
  if(!active){
   ime.dataset.name=id;ime.dataset.left=left;ime.maxLength=maxChars;ime.value=v;ui.field=def
   ime.setAttribute('aria-label',gameText(tip));ime.focus({preventScroll:true})
  }
  ime.setSelectionRange(index,index)
  def.anchor=index
 }
 let hot=hit(id,x,y,w,h,tip,open,'field',def)
 box(x,y,w,h,active?0xfff3d4:0xe6c899);box(x,y+h-1,w,1,active||hot?P.mark:P.coffee)
 if(!v)type(x+5,y0,cut(tip,w-12),P.coffee)
 for(let i=left;i<right;i++){
  const selected=active&&idx[i]>=start&&idx[i]<end
  if(selected)box(at(i),y0-1,at(i+1)-at(i),14,P.blue)
  const raw=v.slice(idx[i],idx[i+1])
  typeZH(at(i),y0,langBook?raw.normalize('NFC'):raw,selected?P.light:P.ink)
 }
 if(left>0)box(x+1,y0+3,2,6,P.coffee)
 if(right<idx.length-1)box(x+w-3,y0+3,2,6,P.coffee)
 if(active&&start===end)box(at(ci)-1,y0,1,12,P.mark)
}
function navigateUI(dir,fields=false){
 let list=fields?zones.filter(z=>z.kind==='field'):zones
 let at=list.findIndex(z=>z.id===ui.focus)
 ui.focus=list[at<0?(dir<0?list.length-1:0):mod(at+dir,list.length)]?.id||''
 ui.mx=ui.my=-99;speak(list.find(z=>z.id===ui.focus)?.tip);paint()
 if(fields&&list.length>1)trigger(ui.focus)
}
function extendSelect(){
 const a=ui.press.data.anchor,b=ui.field.cursor(ui.mx)
 if(a==null)return
 ime.setSelectionRange(min(a,b),max(a,b),a>b?'backward':'forward')
}
function input(){
 let composing=false
 const mouse=e=>{ui.focus='';[ui.mx,ui.my]=makePoint(e)}
 stage.addEventListener('pointermove',e=>{
  const prev=ui.hover,oldX=ui.mx,oldY=ui.my
  mouse(e)
  if(ui.press?.kind==='spool'){ui.press.data.move();ui.dragging=true;paint();return}
  if(ui.press?.kind==='field'&&ui.field){extendSelect();ui.dragging=true;paint();return}
  if(ui.press&&ui.press.kind==='slider'){ui.press.run(ui.press);ui.dragging=true;paint();return}
  if(ui.press&&ui.press.kind==='wire'){ui.dragging=true;paint();return}
  let z=targetAt()
  if((z?.id||'')!==prev||ui.note||movedAcrossText(oldX,oldY,ui.mx,ui.my)||((z?.kind==='slider'||z?.kind==='tick')&&(ui.mx!==oldX||ui.my!==oldY)))paint()
 })
 stage.addEventListener('pointerdown',e=>{
  if(e.button!==0||e.isPrimary===false)return
  mouse(e)
  const z=targetAt()
  if(z?.kind==='field')e.preventDefault()
  else stage.focus({preventScroll:true})
  if(!ui.audio&&ui.want)enableAudio(true)
  if(ui.page==='negativeStory'&&['oldTake','emptyShot'].includes(z?.id))
   pinTime(ui.s,ui.s.displayed??scanTime(ui.s))
  ui.press=z;ui.down=z?.id||'';ui.dragging=false
  try{stage.setPointerCapture(e.pointerId)}catch{}
  if(z?.kind==='spool')z.data.start()
  if(z?.kind==='slider'||z?.kind==='field')z.run(z)
  paint()
 })
 stage.addEventListener('pointerup',e=>{
  if(e.button!==0||e.isPrimary===false)return
  mouse(e)
  const first=ui.press,last=targetAt()
  ui.press=null;ui.down=''
  let drawn=true
  if(first?.kind==='spool'){first.data.move();first.data.release();afterInput()}
  else if(first?.kind==='field'){afterInput()}
  else if(first?.kind==='wire'&&last&&first.id!==last.id&&first.data?.drop){first.data.drop(last);afterInput()}
  else if(first?.kind==='slider'){first.run(first);afterInput()}
  else drawn=!!(first&&first.id===last?.id&&runZone(last))
  // 正常点击已在 afterInput 内重绘过。拖拽结束和触屏离开还需清掉悬停状态。
  const clear=ui.dragging||e.pointerType==='touch'
  ui.dragging=false
  if(e.pointerType==='touch')ui.mx=ui.my=-1
  if(!drawn||clear)paint()
 })
 stage.addEventListener('pointercancel',()=>{ui.press?.data?.cancel?.();ui.press=null;ui.down='';ui.dragging=false;paint()})
 stage.addEventListener('pointerleave',()=>{if(!ui.down){ui.mx=ui.my=-99;paint()}})
 let rollAt=-Infinity,rollStep=0
 stage.addEventListener('wheel',e=>{
  if(!['letter','mail','replay','directory'].includes(ui.page)||ui.page==='directory'&&!ui.s.search||ui.ask||document.activeElement===ime||e.ctrlKey||e.metaKey||ui.press)return
  e.preventDefault()
  const n=performance.now(),dy=e.deltaY*(e.deltaMode===1?22:e.deltaMode===2?90:1)
  if(!dy||n-rollAt<(ui.page==='replay'?48:164))return
  if(Math.sign(rollStep)!==Math.sign(dy))rollStep=0
  rollStep+=dy
  if(abs(rollStep)>=(ui.page==='replay'?24:46)){
   rollAt=n;rollStep=0;ui.focus=''
   if(ui.page==='replay'){fineSeek(ui.s,dy<0?-1:1);reelSnap();paint();return}
   if(ui.page==='letter'&&trigger(dy>0?'more':'front'))return
   trigger(dy>0?'next':'prev')
  }
 },{passive:false})
 stage.addEventListener('contextmenu',e=>{
  e.preventDefault();mouse(e);let z=targetAt()
  if(z?.data?.right)z.data.right()
  else back()
  afterInput()
 })
 document.addEventListener('selectionchange',()=>{if(document.activeElement===ime&&ui.field)paint()})
 ime.addEventListener('keyup',()=>{if(ui.field)paint()})
 ime.addEventListener('blur',()=>{if(ui.field&&!composing)ui.field.write(ime.value);ui.field=null})
 ime.addEventListener('compositionstart',()=>composing=true)
 ime.addEventListener('compositionend',()=>{composing=false;ui.field?.write(ime.value);paint()})
 ime.addEventListener('input',()=>{if(!composing)ui.field?.write(ime.value);ui.inputAt=ui.t;paint()})
 window.addEventListener('keydown',e=>{
  if(e.metaKey||e.altKey||e.ctrlKey||e.isComposing||composing)return
  let k=e.key
  if(document.activeElement===ime){
   if(k==='Enter'||k==='Escape'||k==='Tab'){
    e.preventDefault();let action=ui.field?.submit,id=ui.field?.id
    ime.blur();ui.focus=''
    if(k==='Tab'){ui.focus=id;navigateUI(e.shiftKey?-1:1,zones.filter(z=>z.kind==='field').length>1)}
    if(k==='Enter'&&action)action()
    afterInput()
   }
   return
  }
  let l=k.toLowerCase()
  if(ui.capture){e.preventDefault();bindKey(l);afterInput();return}
  const nav=k==='ArrowDown'||k==='ArrowUp'||k==='Tab'
  if(nav){
   e.preventDefault()
   navigateUI(e.shiftKey||k==='ArrowUp'?-1:1);return
  }
  if(e.repeat&&!k.startsWith('Arrow'))return
  if(!ui.audio&&ui.want)enableAudio(true)
  if(k==='Escape'||k==='Backspace'){e.preventDefault();back()}
  else if(k==='Enter'){
   e.preventDefault()
   const selected=zones.find(z=>z.id===ui.focus)
   let id=selected?.id||(ui.ask?'yes':ui.page==='title'?'start':ui.page==='watch'?!ui.on?'power':ui.side?'go':'play':zones.find(z=>z.id==='go'||z.id==='pickup')?.id)
   if(selected?.kind==='slider')tell('按左右键微调')
   else if(id)trigger(id)
   else navigateUI(1)
  }else if(ui.ask)return
  else if(ui.page==='archiveTape'&&k===' '){e.preventDefault();listenTape(ui.s)}
  else if(ui.page==='corner'&&!ui.s.photo&&k===' '){e.preventDefault();stopDrawing(ui.s)}
  else if(ui.page==='dayFilm'&&k===' '){e.preventDefault();playFilm(ui.s)}
  else if(ui.page==='carriage'&&k===' '&&tramView(ui.s)?.step===3){e.preventDefault();tryBell(ui.s)}
  else if(['ArrowLeft','ArrowRight'].includes(k)){
   e.preventDefault()
   const field=zones.find(z=>z.id===ui.focus)
   if(ui.page==='replay'){
    const inc=(k==='ArrowLeft'?-1:1)*(e.shiftKey?10:1)
    if(field?.data?.nudge)field.data.nudge(inc);else fineSeek(ui.s,inc)
    reelSnap()
   }else if(field?.data?.nudge)field.data.nudge(k==='ArrowLeft'?-1:1)
   else if(ui.page==='atlas'&&!ui.s.quiet){ui.s.z=mod(ui.s.z+(k==='ArrowLeft'?-1:1),12);ui.focus='';fx('tick')}
   else if(ui.page==='sketchBook'&&!e.shiftKey)leafThrough(ui.s,k==='ArrowLeft'?-1:1)
   else if(ui.page==='corner'&&!ui.s.photo)stopDrawing(ui.s,k==='ArrowLeft'?-1:1)
   else if(ui.page==='archiveTape')readBeat(ui.s,k==='ArrowLeft'?-1:1)
   else if(ui.page==='dayFilm')fixFilm(ui.s,filmFrame(ui.s)+(k==='ArrowLeft'?-1:1))
   else if(ui.page==='negativeStory')pinTime(ui.s,scanTime(ui.s)+(k==='ArrowLeft'?-1:1))
   else if(ui.page==='watch'&&ui.on)seekBy(k==='ArrowLeft'?-5:5)
   else trigger(k==='ArrowLeft'?'prev':'next')
  }else if((ui.page==='work'||ui.page==='job')&&/^[0-9]$/.test(k)){
   const j=(Number(k)||10)-1
   const id=ui.page==='job'?'job':g.work?.redo?'slug':'work'
   if(trigger(id+j))e.preventDefault()
  }else if(ui.page==='watch'&&ui.on&&/^[1-4]$/.test(k)){switchFeed(Number(k)-1)}
  else{
   let id=commands.find(a=>keyOf(a[0])===l)?.[0]
   if(!id)return
   e.preventDefault()
   if(id==='sound')enableAudio(!ui.want)
   else if(id==='full')full()
   else if(id==='filter')nextFilter()
   else if(id==='help'&&ui.page==='help')back()
   else if(id==='help'&&ui.page!=='watch'){
    const map={corner:11,sketchBook:11,scratch:11,duty:5,directory:2,thread:18,evidence:18,guideBox:19,dayFilm:19,puzzle:22,wire:3,fellow:3,replay:4,life:5,journal:2,person:7,phone:7,carriage:20,departures:20,mail:21,library:21,archiveTape:6,job:15,work:15,attic:12,relief:14,reliefPage:14,borrow:13,last:23,after:23,ending:23,carbon:23,answerMail:23}
    go('help',{i:map[ui.page]||0})
   }
   else if(ui.page==='title'&&id==='settings')go(id)
   else if(ui.page==='negativeStory'&&id==='play')switchProjector(ui.s)
   else if(ui.page==='watch'&&ui.on)watchCommand(id)
   else if(ui.page==='watch'&&!ui.on&&id==='play')standby()
  }
  afterInput()
 })
 document.addEventListener('visibilitychange',()=>{if(document.hidden){ui.playing=false;if(ui.page==='archiveTape')ui.s.play=false;save();soundDesk()}prevTick=performance.now();ui.inputAt=ui.t;paint()})
 addEventListener('pagehide',()=>save())
}

