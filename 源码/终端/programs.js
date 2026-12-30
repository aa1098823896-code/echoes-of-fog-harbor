// 夜航终端。导航一直留在工作区外，子程序统一使用镜头的 250 × 173 位置。
const C={back:0x0b2028,black:0x07161e,base:0x112e36,raised:0x1c4246,hover:0x285854,
 text:0xdaf1d6,mint:0x7edabb,mid:0x5c9c93,low:0x366068,dark:0x25505a,amber:0xffbf63,gold:0xffdb8b,red:0xf77157,white:0xf8efd4}
const programs=[
 ['watch','现场监看','eye'],['person','人物档案','face'],['notes','观察笔记','book'],
 ['search','资料检索','find'],['replay','时段回看','clock'],['settings','设备设置','settings']
]
let zones=[],focusList=[],hoverTip='',keyTarget='',fieldBox=null
const hit=(id,x,y,w,h,title,run,kind='button')=>{
 const r=[x,y,w,h],inside=inBox(r,ui.mx,ui.my)
 const item={id,r,title,run,kind}
 zones.push(item)
 if(kind!=='passive')focusList.push(item)
 if(inside)hoverTip=title
 return inside||keyTarget===id
}
function icon(name,x,y,c,bg=C.base){
 const b=(a,d,w,h,k=c)=>box(x+a,y+d,w,h,k),l=(a,d,m,n,k=c)=>line(x+a,y+d,x+m,y+n,k),o=(a,d,w,h,k=c)=>oval(x+a,y+d,w,h,k)
 switch(name){
  case 'eye':l(0,5,3,2);b(3,2,6,1);l(8,2,11,5);l(0,6,3,9);b(3,9,6,1);l(8,9,11,6);o(5,5,2,2);b(6,4,1,1,bg);break
  case 'face':o(5,3,2,3);b(4,3,3,2,bg);b(4,6,3,1);b(2,8,7,1);l(0,10,2,8);l(8,8,10,10);b(0,10,11,1);break
  case 'book':b(2,0,9,11);b(3,1,7,9,bg);b(5,3,4,1);b(5,5,3,1);for(let i=1;i<11;i+=3)b(0,i,3,1);break
  case 'find':o(4,4,4,4);o(4,4,3,3,bg);l(7,7,11,11);l(8,7,11,10);b(2,3,2,1);break
  case 'clock':o(5,5,5,5);o(5,5,4,4,bg);b(5,2,1,4);l(5,5,8,6);break
  case 'settings':for(let i=0;i<3;i++){b(0,1+i*4,11,1);b([2,7,3][i],i*4,3,3);b([3,8,4][i],1+i*4,1,1,bg)}break
  case 'play':poly(c,x+3,y+1,x+3,y+9,x+9,y+5);break
  case 'pause':b(2,1,3,9);b(7,1,3,9);break
  case 'prev':b(1,2,1,7);poly(c,x+8,y+1,x+8,y+9,x+3,y+5);break
  case 'next':b(9,2,1,7);poly(c,x+2,y+1,x+2,y+9,x+7,y+5);break
  case 'plus':b(5,1,1,9);b(1,5,9,1);break
  case 'close':l(2,2,9,9);l(2,9,9,2);break
  case 'speaker':case 'mute':b(0,4,3,4);poly(c,x+2,y+4,x+5,y+1,x+5,y+10,x+2,y+7)
  if(name==='mute'){l(7,4,10,7);l(7,7,10,4)}else{b(7,4,1,4);b(9,3,1,6);b(8,2,1,1);b(8,9,1,1)}break
  case 'full':for(let [a,d] of [[0,0],[7,0],[0,7],[7,7]]){b(a,d===0?0:10,4,1);b(a===0?0:10,d,1,4)}break
  case 'pin':b(2,1,7,1);b(3,2,5,4);b(1,6,9,1);b(5,7,1,4);break
  case 'check':l(1,5,4,8);l(4,8,10,1);l(4,9,10,2);break
  case 'mail':b(0,2,12,8);b(1,3,10,6,bg);l(1,3,5,6);l(6,6,10,3);break
 }
}
function outline(x,y,w,h,c){
 box(x,y,w,1,c);box(x,y+h-1,w,1,c);box(x,y,1,h,c);box(x+w-1,y,1,h,c)
}
function liveMap(x,y,w,h,t,hover=false){
 windowTo(x,y,w,h)
 seed=748
 box(x,y,w,h,hover?0x16434a:0x102f39)
 for(let j=y+4;j<y+h;j+=8)box(x,j,w,1,0x17434a)
 for(let i=x+4;i<x+w;i+=8)box(i,y,1,h,0x17434a)
 // 海岸线和码头由原格单独绘出，未使用摄像头缩略图
 let land=hover?0x3e7964:0x285752
 for(let j=0;j<h;j++){
  let len=R(w*.52+5*sin(j*.29)+2*sin(j*.68)-.43*j)
  if(j>h*.40&&j<h*.76)len+=18
  box(x,y+j,len,1,land);p(x+len,y+j,0x78c197)
 }
 for(let i=0;i<w*.38;i+=7){
  for(let j=0;j<h-3;j+=6){
   let a=x+i+1,b=y+j+1
   if(read(a+5,b)===land)box(a,b,5,4,pick([0x183f43,0x204448,0x2f655a]))
  }
 }
 for(let i=0;i<4;i++)box(x+R(w*.55)-i*2,y+R(h*.58)+i*3,ri(3,9),2,0x508b72)
 for(let i=0;i<14;i++)p(x+R(w*.61)+i*3,y+R(h*.8)+R(3*sin(i*.43)),0x428595)
 const u=x+R(w*.45),v=y+R(h*.53)
 let rr=R(mod(t*4,15))+3
 for(let i=0;i<56;i++){
  let a=u+R(rr*cos(i*TAU/56)),b=v+R(rr*sin(i*TAU/56))
  if(inBox([x,y,w,h],a,b))glaze(a,b,0xc0ffbe,.6-rr*.03)
 }
 for(let i=-12;i<=12;i+=3){p(u+i,v,C.mint);p(u,v+i,C.mint)}
 oval(u,v,3,3,C.black);box(u-1,v-1,3,3,C.amber);p(u,v,C.white)
 box(x+w-19,y+3,16,9,C.black);micro(x+w-10,y+5,'N',C.gold)
 path(C.mint,x+w-17,y+8,x+w-15,y+5,x+w-13,y+8);box(x+w-15,y+6,1,4,C.mint)
 path(C.mid,x+w-15,y+h-7,x+w-15,y+h-4,x+w-5,y+h-4,x+w-5,y+h-7)
 windowTo()
}
function nav(t){
 const [x,y,w,h]=channel
 if(ui.pick&&ui.page==='watch'){selectionCard(sensed())}else{
 let over=hit('lines',x,y,w,h,'线路与位置',()=>go('lines'))
 box(x,y,w,h,C.base)
 const fg=over||ui.page==='lines'?C.amber:C.mint
 box(x,y,w,18,over?C.hover:0x193e40)
 box(x+3,y+3,16,12,fg);micro(x+6,y+6,'01',C.black)
 type(x+23,y+3,'潮汐室',C.white,1)
 for(let j=0;j<4;j++)box(x+w-17+3*j,y+12-2*j,2,2+j*2,fg)
 liveMap(x,y+19,w,h-19,t,over)
 outline(x,y+19,w,h-19,over?C.amber:C.low)
 }
 const [a,b,sw,sh]=rail
 for(let i=0;i<programs.length;i++){
  let [name,label,g]=programs[i],v=b+floor(i*sh/6),bh=b+floor((i+1)*sh/6)-v-1
  let sel=ui.page===name||name==='notes'&&(ui.page==='compose'||ui.page==='detail')||name==='search'&&ui.page==='article'||name==='settings'&&ui.page==='help',hi=hit(name,a,v,sw,bh+1,label,()=>go(name))
  let base=sel?C.mint:hi?C.hover:C.base,c=sel?C.black:hi?C.gold:C.text
  box(a,v,sw,bh,base);box(a,v,2,bh,sel?C.gold:C.low)
  icon(g,a+6,v+3,sel?c:C.mint,base)
  type(a+23,v+3,label,c,1)
  if(name==='notes'&&ui.notes.length)micro(a+80,v+6,zero(min(99,ui.notes.length)),sel?C.black:C.amber)
  else micro(a+83,v+6,'>',sel?C.back:hi?C.amber:C.mid)
 }
}
function transport(s){
 const [x,y,w,h]=bar
 box(x,y,w,h,C.base)
 function button(id,title,dx,bw,g,click,active=false){
  let over=hit(id,x+dx,y,bw,h,title,click)
  let bg=over?C.hover:active?C.amber:0x193c41
  box(x+dx,y,bw-1,h,bg);icon(g,x+dx+floor((bw-12)/2),y+1,active&&!over?C.back:over?C.gold:C.text,bg)
 }
 button('previous','上一时段',0,17,'prev',()=>skip(-1))
 button('play',isRunning()?'暂停':'继续',17,19,isRunning()?'pause':'play',toggle,true)
 button('next','下一时段',36,17,'next',()=>skip(1))
 let rate=hit('rate',x+53,y,26,h,'切换倍速',changeRate)
 center(x+53,y+1,26,ui.rate+'×',rate?C.amber:C.text)
 const left=x+80,bw=139
 let hover=hit('timeline',left,y,bw,h,'拖动回看',()=>{},'slider')
 const pos=R((bw-1)*ui.time/duration)
 box(left,y+5,bw,3,C.low);box(left,y+5,pos,3,C.mint)
 for(let m of marks)box(left+R(m.t/duration*(bw-1)),y+4,1,5,C.mid)
 for(let m of ui.notes)box(left+R(m.time/duration*(bw-1)),y+1,1,4,C.amber)
 box(left+pos-1,y+2,3,9,C.amber)
 let tm=hover||ui.dragging?hourAt(seekFrom(ui.mx)):s.h
 center(x+220,y+1,40,dateTime(tm),hover?C.mint:C.gold)
 button('sound',ui.audio?'静音':'打开声音',261,19,ui.audio?'speaker':'mute',toggleSound)
 let add=hit('add',x+280,y,46,h,'在此刻记一笔',()=>editNote(null,null))
 box(x+280,y,45,h,add?C.amber:C.raised)
 icon('plus',x+283,y+1,add?C.black:C.amber);type(x+297,y+1,'记录',add?C.black:C.gold)
 button('full','全屏',326,20,'full',fullScreen)
}
function desktop(s,t){
 const [x,y,w,h]=cameraBox
 if(!ui.on){darkGlass();return}
 box(...glass,0x06141d)
 for(let j=0;j<h;j++)board.set(camera.out.subarray(j*w,(j+1)*w),(y+j)*W+x)
 if(ui.dim&&(s.flash||s.echo)){
  // 只压低信号区的亮度，保持信号出现与回复的时刻。
  const u=x+(s.flash?128:95),v=y+(s.flash?85:40)
  for(let j=-13;j<=13;j++)for(let i=-16;i<=16;i++){
   const gain=bloom(u+i,v+j,u,v,17,14)
   if(gain>0)glaze(u+i,v+j,0x52384a,gain*.64)
  }
 }
 if(ui.page==='watch')watchRegions(s)
 else drawProgram(s)
 nav(t);transport(s)
 if(keyTarget){
  let item=zones.find(o=>o.id===keyTarget)
  if(item&&item.kind!=='object')outline(...item.r,C.gold)
 }
 emitTube()
}
