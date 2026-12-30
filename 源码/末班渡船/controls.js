
// 一处登记命中矩形，键盘焦点、鼠标、触摸、录像标记都从同一组热点取位置。
let zones=[]
const rateSteps=[.5,1,2,4]
const stageScale=()=>stage.getBoundingClientRect().width*mul/stage.width
function hit(id,x,y,w,h,tip,run,kind='button',data=null){
 const r=[x,y,w,h],on=ui.focus===id||(!ui.focus&&inBox(r,ui.mx,ui.my))
 if(run)zones.push({id,r,tip,run,kind,data})
 return on&&!!run
}
function targetAt(x=ui.mx,y=ui.my){
 for(let j=zones.length-1;j>=0;j--)if(inBox(zones[j].r,x,y))return zones[j]
}
function go(page,attrs={}){
 if(page==='help'&&ui.page!=='help')ui.helpFrom={page:ui.page,pg:ui.pg,tab:ui.tab,brackets:ui.brackets}
 else if(page!=='help')ui.helpFrom=null
 if(ime===document.activeElement)ime.blur()
 ui.field='';ui.prevPage=ui.page;ui.page=page
 ui.focus='';ui.pg=0;ui.tab=0;ui.pick=null;ui.down='';ui.dragging=false;ui.ask=null;ui.keyCatch='';ui.anim=ui.t
 ui.brackets=false;ui.notice=''
 Object.assign(ui,attrs)
 if(!ui.inTitle&&g&&ui.page!=='title')saveGame()
 tubeFX.forget()
}
function tell(text,sec=2.6){
 ui.notice=String(text);ui.expires=performance.now()+sec*1000
 statusLine.textContent=ui.notice
}
function ask(title,body,fn,label='确定'){
 ui.ask={title,body,fn,label};ui.focus='';ui.down=''
 if(document.activeElement===ime)ime.blur()
}
function confirmed(){
 const a=ui.ask
 ui.ask=null;ui.focus=''
 a?.fn()
}
function cancelAsk(){ui.ask=null;ui.focus=''}
function warnReason(msg){return ()=>{fx('fail');tell(msg)}}
// 对叙事文本执行简体中文行首、行尾避头尾规则。光标编辑框仍按原输入顺序索引。
function textRows(s,w,limit){
 const rows=lines(String(s),w)
 if(rows.length<2)return rows
 const out=[]
 const close=/^[，。、？！：；…）》”」』】〕]$/,open=/[（《“「『【〔]$/
 for(const row of String(s).split('\n')){
  let pending=''
  for(let ch of row){
   if(tw(pending+ch)>w){
    let next=''
    if((open.test(pending)||close.test(ch))&&[...pending].length>1){
     const a=Array.from(pending)
     do{next=a.pop()+next}while(a.length>1&&(open.test(a.at(-1))||close.test(Array.from(next)[0])))
     if(tw(next+ch)>w)return rows
     pending=a.join('')
    }
    out.push(pending);pending=next
   }
   pending+=ch
  }
  out.push(pending)
 }
 return out.length<=limit?out:rows
}
function txt(x,y,s,w,c=C.text,maxLines=9,gap=14){
 const parts=textRows(s,w,maxLines),n=min(maxLines,parts.length)
 for(let i=0;i<n;i++){
  let part=parts[i]
  if(i===n-1&&i<parts.length-1)part=cut(part+'…',w)
  type(x,y+i*gap,part,c)
 }
 return y+n*gap
}
function btn(id,x,y,w,h,s,run,style='',tip=s,ico='',kind='button',data=null){
 const hover=hit(id,x,y,w,h,tip,run,kind,data),held=hover&&ui.down===id
 let primary=style==='main',active=style==='on',red=style==='red',low=style==='dim'||!run,flat=style==='flat'
 const bg=held?C.text:hover?C.gold:primary?C.amber:active?C.mint:red?0x723838:flat?C.base:low?C.back:C.raised
 let fg=hover||primary||active?C.black:red?0xffcb92:low?C.mid:C.text
 box(x,y,w,h,bg)
 if(!flat){
  box(x,y+h-1,w,1,held?C.black:mix(bg,C.black,.42))
  box(x,y,w,1,mix(bg,0xfffdd4,low?.06:.16))
  if(style==='outline')outline(x,y,w,h,C.mid)
 }
 const text=s?cut(s,max(0,w-(ico?17:2))):'',ty=y+floor((h-12)/2)+(held?1:0)
 if(ico){
  const u=x+floor((w-(tw(text)+(text?16:12)))/2)
  icon(ico,u,ty,fg,bg)
  if(text)type(u+16,ty,text,fg)
 }else center(x,ty,w,text,fg)
 return hover
}
function tool(id,x,y,w,h,ico,run,tip,style='flat'){
 return btn(id,x,y,w,h,'',run,style,tip,ico)
}
function row(id,x,y,w,h,name,tail,run,style='',tip=name){
 const hot=hit(id,x,y,w,h,tip,run),bg=hot?C.hover:style==='on'?0x214d4d:style==='gold'?0x443735:C.base
 box(x,y,w,h,bg)
 const fg=hot?C.gold:style==='dim'?C.mid:style==='gold'?C.amber:C.text
 const y0=y+floor((h-12)/2)
 box(x,y,2,h,hot?C.amber:style==='gold'?C.amber:style==='on'?C.mint:C.low)
 type(x+6,y0,cut(name,w-tw(tail)-15),fg)
 right(x+w-5,y0,tail,hot?C.white:style==='gold'?C.gold:C.mint)
}
function corners(x,y,w,h,c,size=5){
 for(let i of [0,1])for(let j of [0,1]){
  box(x+i*(w-size),y+j*(h-1),size,1,c);box(x+i*(w-1),y+j*(h-size),1,size,c)
 }
}
function blit(data,stride,x,y,w,h,a=0,b=0){
 for(let j=0;j<h;j++)board.set(data.subarray((j+b)*stride+a,(j+b)*stride+a+w),(y+j)*W+x)
}
function portrait(i,x,y){
 if(i===0)photo(x,y)
 else blit(rooms.faceSmall(i),250,x,y,66,76)
 outline(x,y,66,76,C.black)
}
function sheet(title,exit=back,tag=''){
 box(...spaces.程序,C.back)
 box(67,19,346,18,0x184348);box(67,19,3,18,C.mint)
 type(75,22,cut(title,tag?183:273),C.white)
 if(tag)right(370,22,cut(tag,110),C.mint)
 if(exit)btn('back',377,20,34,16,'返回',exit,'flat','返回上页 · Esc')
}
function tabs(items,at=ui.tab,change=i=>{ui.tab=i;ui.pg=0},x=73,y=41,w=334){
 let span=floor((w+2)/items.length)
 items.forEach((s,i)=>btn('tab'+i,x+span*i,y,span-2,16,s,()=>change(i),i===at?'on':'flat'))
}
function pager(count,per,x=324,y=173){
 const pages=Math.ceil(count/per)
 ui.pg=clamp(0,ui.pg,max(0,pages-1))
 if(pages<=1)return 0
 tool('pgprev',x,y,18,16,'prev',ui.pg>0?()=>ui.pg--:null,'上一页')
 center(x+19,y+2,43,(ui.pg+1)+'/'+pages,C.mid)
 tool('pgnext',x+63,y,18,16,'next',ui.pg<pages-1?()=>ui.pg++:null,'下一页')
 return ui.pg*per
}
function drawAsk(){
 zones=[];ui.fieldArea=null
 shadeBox(65,17,350,192,0x050715,.76)
 const a=ui.ask,parts=lines(a.body,260),hh=66+min(parts.length,6)*15,y=R(112-hh*.5)
 box(100,y+3,287,hh,0x071c25);panel(98,y,284,hh,C.black,C.amber,0x142e36,0x3a5550)
 type(110,y+9,cut(a.title,255),C.gold)
 txt(110,y+28,a.body,260,C.text,6,15)
 btn('no',111,y+hh-27,122,19,'取消',cancelAsk)
 btn('yes',241,y+hh-27,127,19,a.label,confirmed,'main')
}
function toast(){
 let v=cut(ui.notice,420),w=tw(v)+18
 box(R((480-w)/2),244,w,20,C.black);center(0,248,480,v,C.gold)
}
function feedback(hot){
 const now=performance.now(),text=now<ui.expires&&ui.notice||hot?.tip
 const r=layout.反馈,x=r[0],y=r[1],w=r[2]
 box(x,y,w,r[3],0x2c2531);box(x+1,y+1,w-2,13,0x161c2a)
 if(text&&tw(text)<=188)center(x,y+1,w,text,C.gold)
 else{
  if(ui.page==='reel')center(x,y+1,w,'港区影像  /  '+ends[g.ended][0],C.mint)
  else if(g.mode==='free')center(x,y+1,w,'观察模式  ·  时间可自由拖动',C.mint)
  else{
   const money=g.debt?'欠'+g.debt:g.cash+'元'
   type(x+4,y+1,cut(money,50),g.debt?C.red:C.gold)
   if(!casual()){
    type(x+50,y+1,'饱'+Math.ceil(g.hunger),g.hunger<20?C.red:C.text)
    type(x+92,y+1,'力'+Math.ceil(g.energy),g.energy<25?C.red:C.mint)
   }else type(x+53,y+1,'本班免租',C.mint)
   type(x+137,y+1,'警觉 '+g.risk,g.risk>=4?C.red:C.amber)
  }
  if(text){
   const s=cut(text,406),l=tw(s)+16
   box(240-floor(l/2),234,l,19,C.black);center(0,237,480,s,C.gold)
  }
 }
}
const cycle=(list,v)=>list[(list.indexOf(v)+1)%list.length]
function setFilter(i){
 ui.filter=i===2&&!tubeFX.supported?1:i;tubeFX.forget();storePrefs()
 tell(i!==ui.filter?'设备不支持弧面，已切换整格辉光':['原生像素 · 无滤镜','整格辉光 · 不弯曲','显像管 · 曲面和荧光'][i])
}
function cycleFilter(){setFilter(cycle(tubeFX.supported?[0,1,2]:[0,1],ui.filter))}
function togglePower(){
 ui.on=!ui.on;ui.afterglow=ui.on?0:1;ui.focus=''
 if(!ui.on){ime.blur();ui.down=''}
 tubeFX.forget();fx('power')
 tell(ui.on?'终端已接通':'待机，点亮右下方的红色开关')
}
function toggleFull(){
 try{
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
  else document.documentElement.requestFullscreen().catch(()=>{tell('请使用浏览器的全屏功能');paint()})
 }catch(e){tell('请使用浏览器的全屏功能')}
}
function afterAction(){
 if(!g||ui.inTitle)return
 if(g.ended&&ui.page!=='ending'&&ui.page!=='sail')endRun()
 else if(g.closed&&!['night','config','vault','help'].includes(ui.page))go('night')
 else saveGame()
}
function back(){
 if(ui.ask)return cancelAsk()
 if(!ui.on)return togglePower()
 if(ui.page==='help')return exitManual()
 if(ui.inTitle){if(ui.page!=='title')mainTitle();return}
 if(g.intro&&ui.page!=='letter')return go('letter')
 if(g.ended){if(ui.page==='ending')mainTitle();else go('ending');return}
 if(g.closed){if(ui.page==='night')go('config');else go('night');return}
 if(ui.page==='watch'){
  if(ui.quad)ui.quad=false
  else if(ui.review)returnLive()
  else go('config')
 }else if(ui.page==='letter')go('config')
 else if(ui.page==='paired')openExchange()
 else if(ui.page==='exchange')go('phone')
 else if(ui.page==='puzzle')go('board')
 else if(['finding','doc','archiveCard'].includes(ui.page))go('case')
 else if(ui.page==='job')go('orders')
 else if(['vault','help','badges'].includes(ui.page))go('config')
 else if(ui.page==='work')quitWork()
 else if(ui.page==='compose')go('notes')
 else go('watch')
}

