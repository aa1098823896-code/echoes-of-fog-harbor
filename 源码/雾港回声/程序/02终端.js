// 壳体与显示管独立。显示层只能作用于玻璃内沿。
const panels={}
const OPTO=['原色','辉光','显像管']
function chassisBase(){
 const zinc=0x392e3b
 seed=3982
 oval(238,232,157,6,0x140f20)
 panel(115,222,252,12,ink,0x55383f,0x352635,0x261827)
 for(let i=0;i<2;i++)box(114+215*i,230,44,4,0x1a101a)
 const ring=(x,y,w,h,r,c)=>chamfer(x,y,w,h,r,c)
 ring(49,3,382,228,10,0x100d1b)
 ring(51,3,378,225,9,0x553742)
 ring(52,3,376,224,9,0xa47259)
 ring(53,4,374,223,9,0x44313a)
 ring(54,4,372,220,8,0xa47865)
 ring(55,5,370,219,7,0x715357)
 ring(56,6,368,217,6,0x45394a)
 box(63,5,351,1,0xf4b77a);box(64,7,316,1,0x957669)
 box(54,11,1,205,0xe39e76);box(424,11,1,204,0xc1815f)
 for(let i=0;i<8;i++)box(71+39*i,8,32,1,0x221c2d)
 for(let j=0;j<2;j++)for(let k=0;k<65;k++){
  let x=ri(59,416),y=j?ri(213,225):ri(4,12)
  box(x,y,ri(1,4),1,mix(read(x,y),pick([0xe0a97d,0x312636]),.25))
 }
 for(let x of [56,419]){
  box(x,16,4,194,zinc)
  for(let y=24;y<=205;y+=4){
   box(x,y,3,2,0x271d28);box(x,y,3,1,0x110f1a)
   if(y%16===0)p(x,y+2,0x83554a)
  }
 }
 ring(58,10,363,205,6,0xad7d66);ring(59,10,361,204,6,0x271c2c)
 ring(60,11,359,202,5,0x110f19);ring(62,14,356,198,4,0x070916)
 box(63,15,354,197,0x0d0b16)
 for(let x of [58,420]){
  oval(x,218,2,2,0x1c1520);line(x-1,219,x+1,217,0x7b5848)
 }
 // 夹在通风栅之间的取样孔，末班抽屉里能知道它的来历。
 oval(239,8,5,4,0x251525);oval(239,8,4,3,0x633231);oval(239,8,3,3,0x101123)
 p(239,10,0x562643);box(237,6,2,1,0xe29b59);p(238,7,0xceb2ad);p(241,9,0xba392e)
}
// 复用机壳原格和它的磨痕。跳过透明圆角，机壳上的活动部件在后面单画。
let shellArt=null
function chassis(){
 if(!shellArt){
  const dest=board,empty=0xffffffff,pixels=new Uint32Array(N).fill(empty)
  board=pixels
  try{chassisBase()}finally{board=dest}
  const runs=[]
  for(let i=0;i<N;){
   while(i<N&&pixels[i]===empty)i++
   let begin=i
   while(i<N&&pixels[i]!==empty)i++
   if(i>begin)runs.push({begin,colors:pixels.subarray(begin,i)})
  }
  shellArt={runs,seed}
 }
 for(const run of shellArt.runs)board.set(run.colors,run.begin)
 seed=shellArt.seed
 sightButton()
 if(normal())dutyPlate()
 else{
  box(87,215,36,9,0xad7752);box(88,216,34,7,0x2c1925)
  micro(90,217,'HZ-048',0xffcc89)
  box(116,217,4,5,0xc43526);box(117,218,2,3,0xffb553)
 }
 // 胶带条和可以拨动的机械三段开关
 panel(351,215,32,9,0x211925,0x1d1220,0x110c1b,0x92635a)
 for(let j=0;j<3;j++){
  const x=354+j*9
  box(x,217,7,4,ui.filter===j?0xf4c589:0x473242)
  box(x+1,218,5,2,ui.filter===j?0xee6630:0x251d2d)
 }
 box(386,216,4,6,0x231824)
 chamfer(393,214,22,10,3,0x2c1e29);chamfer(394,214,20,9,3,0x854337)
 chamfer(395,215,18,6,2,ui.on?0xd7a173:0xe34d32);box(398,215,12,1,0xffcb91)
 path(0x462834,401,217,401,219,406,219,406,217)
 box(403,216,2,2,0x462834)
 box(61,225,358,1,0x3d2c36)
}
function hardware(){
 const actions={
  台灯:['lamp','开关台灯',()=>{ui.lamp=!ui.lamp;storePrefs()}],
  电话:['phone',bellTime()?'接听公用电话':kioskOpen()?'公话回拨或查通讯录':'拿起电话',pickup],
  手册:['journal','翻开值班簿',()=>go('journal')],键盘:['directory','查号台',()=>go('directory')],
  相片:['chase','冲洗相片 · 追影',()=>openPhotos()],
  鼠标:['help','操作说明',()=>go('help')],滤镜:['filter','显像　'+OPTO[ui.filter],nextFilter],电源:['power',ui.on?'待机':'重新接通',standby],
  收音机:['radio','收听港区电台',()=>go('radio')],墙图:['district',normal()?'街区和人物　/　右键查门牌':'街区和人物',()=>go('district')],
  钥匙:['city','拿钥匙出门',()=>go('city')],窗户:['window','起身　回到小满的阁楼',openLoft],
  信封:['mail','拆信',()=>go('mail')],杯子:['life','吃饭、休息和交班',()=>go('life')],耳机:['shop','器材和补给',()=>go('shop')],
  细看:['scan',ui.inspect?'收起细看，回到监看':'细看这间屋　/　暂停看三件物品',()=>watchCommand('scan')],
  铭牌:['plate',normal()?'当班　下一步、时限和交班账':'设置 / 存档',pressDuty],票据:['job','账本和兼职',()=>go('job')]
 }
 const sideOptions={
  chase:['看录带',()=>go('clips')],
  phone:['存档或读档',()=>go('vault')],journal:[freeView()?'选景册':'委托清单',()=>go('journal')],
  directory:['写手记',()=>go('scratch')],radio:['录下的带',()=>go('clips')],district:[freeView()?'街区和人物':'委托清单',()=>freeView()?go('district'):go('journal')],
  window:['选景或委托',()=>go('journal')],city:['选择玩法',()=>go('modes')],mail:[g.mode==='editor'?'写留言':'写手记',()=>g.mode==='editor'?go('editor'):go('scratch')],
  life:['设置与进度',()=>go('settings')],shop:['显示调校',()=>go('lens')],job:['为当前画面留标记',()=>recordClip(episode().cam)]
 }
 for(let [name,r] of Object.entries(layout.桌面)){
  const [id,tip,fn]=actions[name];if(!ui.on&&!['lamp','power'].includes(id))continue
  const [label,act]=noClock()&&sideOptions[id]||[tip,fn]
  let door=id==='district'&&normal()
  if(door&&hasDocket()){
   oval(465,24,6,5,0x39182b);oval(465,22,5,5,0xce3a26)
   box(463,19,2,2,0xffeba3);path(0xffc77c,469,27,474,33,474,41)
  }
  if(hit(id,...r,label,act,'desk',door?{right:()=>oldWall()}:id==='plate'&&normal()?{right:()=>go('settings')}:null))corners(...r,0xffcb79,4)
 }
 if(ui.on&&normal()){
  const [x,y]=layout.反馈
  const info=[
   [0,43,'现有 '+g.purse+' 元　欠租 '+g.arrears+' 元　/　去接活','job'],
   [43,58,'饱腹 '+R(g.hunger)+'　/　吃点东西','life'],
   [101,58,'精力 '+R(g.sleep)+'　健康 '+R(g.health)+'　/　休息','life'],
   [159,63,'暴露 '+floor(g.heat*10)+'　交班到 80 会被查　/　出门','city']]
  for(let [i,[a,w,hint,to]] of info.entries())hit('gauge'+i,x+a,y,w,15,hint,()=>go(to))
 }
}
function deskPage(){
 let ep=episode(),{m,day:d,cam}=ep,t=sceneTime(g.m),l=daylight(g.m/60,g.day)
 ui.sceneCam=cam;ui.notes=g.notes.length?g.notes.slice(0,3).map(a=>({time:sceneTime(a.t)})):[];ambient=l.day
 apartment(l,t);surroundings(t,l);windowGuest();chassis()
 if(ui.on){
  box(...glass,0x090913)
  monitor(d,m,cam)
  transport(ep)
 }else{
  box(...glass,0x1b1624)
  for(let x=64;x<220;x++)for(let y=16;y<211;y++)if((x+y*.46)%55<29)glaze(x,y,0xcab6bb,.065*bloom(x,y,84,21,132,152))
  micro(233,115,'- - -',0x493243)
 }
 objects(t,l);deskPrint();lightRoom(null,l,t)
 box(387,217,2,4,ui.on?0xff9742:0xad3324)
 if(ui.on)p(388,217,0xffef96)
 if(g.letters.some(n=>!n.read)){
  box(64,242,5,4,0xa72524);box(64,242,5,1,0xf36e3e);box(66,241,1,4,0xffcc67)
 }
 if(ui.on&&ui.intro!=null&&ui.t-ui.intro<13){
  if(ui.dim||sin(ui.t*4)>.05)lampBloom(464,190,23,18,0xff762b,.43)
 }
 deskBell();hardware()
 if(ui.on&&normal()&&ui.autoStop&&g.mode!=='hard'&&!ui.side&&!ui.inspect){
  if(g.day>1&&!ui.review)pointToWork(ep)
 }
}
function displayStrip(hot){
 const [x,y,w,h]=layout.反馈
 box(x,y,w,h,0x1a121a);box(x,y+h-1,w,1,0x926051);box(x+1,y+1,w-2,h-3,0x20141d)
 const msg=(ui.note&&performance.now()<ui.until?ui.note:'')||hot?.tip||ui.hint
 if(msg){
  if(tw(msg)>w-5){
   const W1=min(408,tw(msg)+16),a=floor((480-W1)/2)
   box(a,231,W1,18,0x251727);box(a,231,W1,1,0x8a4935)
   center(a,234,W1,cut(msg,W1-8),0xffd8a0)
  }else {center(x,y+1,w,msg,0xffc178);return}
 }
 if(!ui.on)return center(x,y+1,w,'待机　/　按电源接通',0xc6866c)
 if(noClock()&&!freeView())return center(x,y+1,w,modeCaption(),0xffb372)
 if(freeView())return center(x,y+1,w,'自由观察　　'+date(g.day),0xffb372)
 let col=0xffac60
 type(x+4,y+1,cut(g.purse+'元',39),col)
 for(let [j,n] of [g.hunger,g.sleep,10*g.heat].entries()){
  let a=x+45+58*j
  if(j===0){path(col,a,y+6,a+2,y+10,a+7,y+10,a+9,y+6,a,y+6);box(a+2,y+4,1,2,col);box(a+6,y+3,1,2,col)}
  else if(j===1){oval(a+4,y+6,4,4,col);oval(a+6,y+4,3,3,0x20141d)}
  else{icon('eye',a,y+1,col,0x20141d)}
  const ink=j===2?n>=70?0xff5032:0xb8a4cb:n<28?0xff5032:col
  for(let i=0;i<8;i++)box(a+15+i*4,y+4,3,6,n>i*12.5?ink:0x54302b)
  if(j===2)box(a+40,y+11,2,1,0xff8660)
 }
}
function feedName(cam){return ROOM[cam].spot}
function transport(ep){
 const [x,y,w,h]=bar
 box(x,y,w,h,0x191824)
 const act=(id,a,w,label,fn,tip,col=C.text)=>{
  const hot=hit(id,a,y,w,14,tip,fn)
  if(hot)box(a,y,w,h,C.gold)
  center(a,y,w,label,hot?C.black:col)
 }
 metalIcon('play',67,195,17,14,ui.playing?'pause':'play',()=>watchCommand('play'),ui.playing?'暂停　空格':'播放　空格',C.gold)
 act('speed',84,26,ui.rate+'×',()=>watchCommand('speed'),'改变播放速度',C.gold)
 box(111,197,1,9,0x59434a)
 micro(115,199,ui.review?'REV':'D'+zero(ep.day),ui.review?C.red:C.light)
 const stamp=hm(ep.m)
 act('calendar',127,35,stamp,()=>ui.review?leaveReel():noClock()&&!freeView()?modeAdvance():go('replay'),ui.review?'返回现场':noClock()&&!freeView()?'定位委托':'调阅各时段录像',ui.review?C.red:C.white)
 const bx=165,by=195,range=37,day=ep.day,minute=startAt(day),end=endAt(day)
 const pos=clamp(0,(ep.m-minute)/(end-minute),1)
 const msel=()=>clamp(minute,minute+R((end-minute)*(ui.mx-bx)/(range-1)),end-1)
 let a=hit('track',bx,by,range,14,'查看 '+hm(msel())+' 的录像',()=>moment(ep.day,msel(),ep.cam),'tick')
 box(bx,201,range,2,C.low);box(bx,201,range*pos,2,a?C.gold:0xab794e)
 for(let e of FACTS.filter(q=>q.day===day&&g.seen[q.id]))box(bx+R((e.m-minute)/(end-minute)*(range-1)),199,1,5,C.red)
 box(bx+R((range-1)*pos),198,2,8,C.gold)
 if(a)box(ui.mx,198,1,8,C.text)
 metalIcon('advance',203,195,19,14,'next',()=>watchCommand('advance'),g.mode==='hard'?'快进三十分钟':'快进到下一处动静',C.light)
 const tabs=noClock()?[['journal',freeView()?'选景':'委托'],['replay',freeView()?'回放':'定位'],['clips','录带'],['scratch','手记'],['help','说明']]:[['replay','回看'],['journal','案卷'],['directory','查号'],['phone','电话'],['city','外出']]
 for(let j=0;j<tabs.length;j++){
  const [id,label]=tabs[j],split=gameLang==='ja'&&!noClock()?[223,255,293,327,361,393]:null
  const a=split?split[j]:223+j*34,w=split?split[j+1]-a-1:33
  box(a,198,1,8,0x483643)
  const incoming=id==='phone'&&bellTime()
  act('go-'+id,a+1,w,incoming?'来电':label,()=>watchCommand(id),incoming?'接听公用电话':label,incoming?C.gold:C.text)
 }
 metalIcon('config',395,195,18,14,'settings',()=>go('settings'),'设置、帮助与存档')
}
function caption(sub,voice=null){
 if(!sub)return
 const w=min(240,tw(sub)+14),x=67+floor((250-w)/2),rows=textRows(sub,w-12,3)
 const count=min(langBook?4:3,rows.length),h=6+14*count
 let y=189-h
 const score=ty=>zones.filter(z=>(z.id.startsWith('fact')||z.id.startsWith('look')||z.id==='visitor')&&z.r[0]<x+w&&z.r[0]+z.r[2]>x&&z.r[1]<ty+h&&z.r[1]+z.r[3]>ty).reduce((n,z)=>n+(z.id.startsWith('fact')?12:z.id==='visitor'?5:1),0)
 if(score(y)>score(37))y=37
 if(voice&&hit('hear',x,y,w,h,'记下这句话',()=>saveSpeech(voice),'object'))corners(x-1,y-1,w+2,h+2,C.gold)
 shadeBox(x,y,w,h,0x100d1b,.87);box(x,y,2,h,C.red)
 for(let j=0;j<count;j++)center(x+1,y+3+14*j,w-1,cut(rows[j]+(langBook&&j===count-1&&count<rows.length?'…':''),w-8),0xffebce)
 if(langBook&&count<rows.length)langHint(x,y,w,h,lineString(sub))
}
function monitor(day,m,cam){
 const [x,y,w,h]=cameraBox
 const no=areaBase(day)
 const main=[0,1,2,3].map(i=>no+i)
 const list=ui.quad?main:main.filter(n=>n!==cam)
 if(!ui.quad){
  shown=studio.drawCamera(cam,day,m)
  blit(shown.image,250,x,y,w,h)
  shotObjects(shown)
  if(!ui.side){
   let hovered=hit('quad',x+2,y+2,21,14,'四路并看',()=>watchCommand('quad'))
   shadeBox(x+3,y+3,19,12,C.black,.79)
   box(x+6,y+7,3,3,hovered?C.gold:ui.review?C.blue:C.red);micro(x+11,y+6,idFor(cam),0xffe5bb)
   if(hovered)corners(x+2,y+2,21,14,C.gold,3)
   if(shown.visitor&&normal())exposureIcon(shown.visitor.errand,x+221,y+2)
  }
 }else{
  for(let j=0;j<4;j++){
   const [u,v,b,k]=layout.并看[j],i=main[j]
   blit(studio.preview(i,day,m,true),250,u,v,b,k)
   const alert=g.mode!=='hard'&&available(day,m,i)
   const hot=hit('cam'+j,u,v,b,k,'切换到'+feedName(i),()=>switchFeed(j),'button',{right:()=>recordClip(i)})
   shadeBox(u+2,v+2,17,9,C.black,.72)
   box(u+4,v+5,3,3,alert?C.red:C.dim)
   micro(u+9,v+4,idFor(i),hot?C.gold:C.white)
   if(hot||ui.focus==='sidecam'+j||!ui.focus&&inBox([320,53+28*j,93,27],ui.mx,ui.my))outline(u,v,b,k,C.gold)
  }
 }
 if(ui.side)sideDrawer(ui.side)
 else if(ui.quad)quadSide(day,m)
 else if(ui.inspect)detailStrip(shown)
 else{
  for(let j=0;j<list.length;j++){
   let q=list[j],[u,v,b,h1]=layout.侧窗[j],num=q-no
   const moving=visible(day,m,q)
   const alert=moving.some(a=>!g.seen[a.id])
   let hot=hit('cam'+num,u,v,b,h1,feedName(q)+'　按 '+(num+1)+' 切换',()=>switchFeed(num),'button',{right:()=>recordClip(q)})
   box(u,v,b,h1,hot?0x4d3340:0x181621)
   blit(studio.preview(q,day,m),250,u,v,b,44)
   if(!hot)shadeBox(u,v,b,44,0x160f26,.12)
   type(u+6,v+44,feedName(q),hot?C.gold:0xe5c9ac,0,alert&&g.mode!=='hard'?56:70)
   micro(u+80,v+48,idFor(q),hot?C.white:0xc6a6a1)
   if(alert&&g.mode!=='hard'){
    box(u,v+43,2,13,C.red)
    for(let i=0;i<4;i++){let a=ui.dim?4:2+R(abs(sin(ui.t*5+i*1.3))*6);box(u+63+i*3,v+50-floor(a/2),2,a,C.red)}
   }
   let arrival=meetingAt(q,day,m)
   if(arrival&&g.mode!=='hard'&&normal()&&!printed(arrival)){shadeBox(u+b-16,v+1,15,12,ink,.77);cameraIcon(u+b-15,v+2,C.gold)}
   if(hot)corners(u,v,b,h1,C.gold)
  }
 }
 let intro=ui.intro!=null?ui.t-ui.intro:null
 if(!ui.quad&&!ui.side){
  const speech=dialogNow(shown)
  if(intro!==null&&intro<13){
   caption(intro<4?'“小满？别挂。”':intro<8.5?'母亲失踪七年了，是她的声音。':'“看看窗下那张蓝票。”')
  }else if(ui.sub&&speech)caption(speech,talkNow(shown))
  else if(shown.away&&!shown.shade&&!ui.subtitle)caption(RNAME(cam)+'正在阁楼替你值班。')
  if(ui.subtitle)caption(ui.subtitle)
 }
}
function shotObjects(s){
 const [x,y]=cameraBox
 const ev=visible(s.d,s.m,s.c)
 if(s.shade&&!ui.side&&!s.shade.pass)return drawShutterUI(s.shade,x,y)
 if(!ui.side){lookIn(s,x,y);markChange(s,x,y);callInPlace(s,x,y)}
 for(let act of s.cast){
  let {x:a,y:b}=act,q=act.person??act.i
  if(s.c<4&&(q===4||q===5))continue
  let u=clamp(0,a-13,224)
  const hot=hit('person'+q,x+u,y+b-67,25,66,ROOM[q].name+'　'+ROOM[q].job,()=>openPerson(q),'object')
  if(hot||ui.inspect)corners(x+u,y+b-67,25,66,C.white,3)
 }
 if(!ui.side&&s.visitor&&normal())liveVisitor(s.visitor,x,y)
 for(let z of s.objects){
  const q=z.q,[a,b,w,h]=z.r
  const u=x+max(0,a-2),v=y+max(0,b-2),k=min(w+4,317-u),l=min(h+4,192-v)
  const hot=hit('fact'+q.id,u,v,k,l,(g.seen[q.id]?'复查　':'留底　')+q.name,()=>capture(q),'object',{right:()=>recordClip(q.cam)})
  if(hot||ui.inspect||g.gear.meter&&ui.showNew&&!g.seen[q.id])corners(u,v,k,l,g.seen[q.id]?C.white:C.gold,4)
 }
 if(s.shade&&!ui.side)drawShutterUI(s.shade,x,y)
 if(ev.length&&ui.inspect)ui.hint='有 '+ev.length+' 处可留底'
}
function quadSide(d,m){
 type(324,23,'四路同时',C.gold,0,87)
 type(324,38,hm(m),C.text)
 for(let j=0;j<4;j++){
  let i=areaBase(d)+j,y=53+28*j
  let [x,v,w,h]=layout.并看[j]
  let hot=hit('sidecam'+j,320,y,93,27,feedName(i),()=>switchFeed(j),'button',{right:()=>recordClip(i)})||ui.focus==='cam'+j||!ui.focus&&inBox([x,v,w,h],ui.mx,ui.my)
  box(320,y,93,27,hot?0x4c3041:0x201b2a)
  micro(324,y+5,idFor(i),hot?C.gold:C.light)
  const c=ROOM[i]
  type(338,y+1,feedName(i),hot?C.gold:C.white,0,70)
  type(338,y+14,c.name,C.light,0,70)
  if(g.mode!=='hard'&&available(d,m,i))box(326,y+17,4,4,C.red)
 }
 key('unquad',323,168,86,19,'返回单路',()=>{ui.quad=false},'charcoal')
}
function dialogNow(s){return talkNow(s)?.say}
function watchCommand(id){
 if(noClock()&&['phone','job','city','mail','directory'].includes(id))return go(({phone:'vault',job:'clips',city:'journal',mail:g.mode==='editor'?'editor':'scratch',directory:'scratch'})[id])
 if(id==='chase')return openPhotos()
 if(id==='replay'&&noClock()&&!freeView())return modeAdvance()
 if(id==='play'){if(ui.side)ui.side=null;togglePlay()}
 else if(id==='quad'){ui.quad=!ui.quad;ui.side=null;ui.inspect=false}
 else if(id==='scan'){switchInspect()}
 else if(id==='phone')pickup()
 else if(id==='speed'){ui.rate=cycle([.5,1,2,4,8],ui.rate);tell('速度　'+ui.rate+' 倍')}
 else if(id==='advance')nextSignal()
 else go(id)
}

