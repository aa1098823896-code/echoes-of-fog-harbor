// 海岬器材厂 · 四轨回放机。刻度、命中、读头和动静只用同一条带长换算。
// 点一段取开头，拖动取指针时刻。右下调速盘负责补回被 318 格带尺略过的每一分钟。
const tapeX=(d,t)=>118+R((t-startAt(d))*318/(endAt(d)-startAt(d)))
const tapeT=(d,x)=>clamp(startAt(d),R(startAt(d)+(x-118)*(endAt(d)-startAt(d))/318),endAt(d)-1)
const tapeSeek=(s,c,m,id=null)=>{
 s.m=clamp(startAt(s.d),m,endAt(s.d)-.001);s.cam=c;s.n=id
}
function fineSeek(s,dir,c=s.cam){
 const t=dir>0?floor(s.m)+dir:Math.ceil(s.m)+dir
 tapeSeek(s,c,clamp(startAt(s.d),t,endAt(s.d)-1))
}
function reelSnap(){
 if(!ui.audio||performance.now()<(ui.nextReelTick||0))return
 ui.nextReelTick=performance.now()+93;fx('tick')
}
function reelGesture(s,c,tap){
 let pinch,drag
 return {
  start(){
   pinch={m:s.m,n:s.n,cam:s.cam,x:ui.mx,y:ui.my};drag=false;tap()
  },
  move(){
   if(!pinch)return
   if(!drag&&abs(ui.mx-pinch.x)<2&&abs(ui.my-pinch.y)<5)return
   drag=true
   const m=tapeT(s.d,ui.mx)
   if(s.m!==m)reelSnap()
   // 离开磁轨时锁住起拖的线路，防止松手前错切到另一户。
   tapeSeek(s,c,m)
  },
  cancel(){if(pinch)Object.assign(s,{m:pinch.m,cam:pinch.cam,n:pinch.n})},
  release(){fx('tap')},
  nudge:j=>fineSeek(s,j,c)
 }
}
function reelCounter(x,y,m,gap){
 const hot=gap?0xffaa50:0xff6845
 panel(x,y,59,23,0x130c13,0x080714,0x251422,0x977568)
 for(let j=0;j<4;j++){
  let a=x+5+j*11+(j>1?6:0),b=y+4
  let n=Number((zero(floor(m/60))+zero(floor(m%60)))[j])
  let mask=[63,6,91,79,102,109,125,7,127,111][n]
  box(a-1,b-1,11,17,0x1b0f19)
  for(let [i,[u,v,w,h]] of [[1,0,7,2],[7,1,2,6],[7,8,2,6],[1,13,7,2],[0,8,2,6],[0,1,2,6],[1,6,7,2]].entries()){
   const on=!!(mask&1<<i)
   box(a+u,b+v,w,h,on?hot:0x3c2025)
   if(on)box(a+u,b+v,w,1,mix(hot,0xffe196,.41))
  }
 }
 box(x+27,y+8,2,2,hot);box(x+27,y+13,2,2,hot)
}
function reelTop(d,m,nowM){
 const gap=m>nowM
 officeCase()
 panel(30,19,87,23,0x17121f,0xffedb5,0xd6a374,0x845044)
 box(35,22,77,1,0xf6c382)
 for(let x of [37,109]){oval(x,30,2,2,0x663530);p(x,29,0xffdf95)}
 center(30,24,87,'四轨回放',0x38202b,1)
 const frac=(m-startAt(d))/(endAt(d)-startAt(d))
 panel(122,18,96,25,0x0d0f19,0x080817,0x1c1421,0x786262)
 box(129,39,80,1,0xd9865a)
 box(144,25,50,10,0x110c17)
 for(let x of [135,204])roller(x,30,9,m*.13,0xe1b383)
 for(let j=0;j<13;j++){
  let c=j<=frac*12?(j===12?0xff653c:0xefad5e):0x573640
  box(151+j*3,28,2,5,c);box(151+j*3,27,2,1,mix(c,0xfbb77d,.35))
 }
 micro(155,20,'AV 04 - B',0xceaca0)
 box(149,36,42,1,0x9a695a)
 if(langBook){
  const stamp=cut(date(d),54),u=232+tw(stamp)
  type(226,24,stamp,C.text)
  langPair(u,24,359-u,DIST[district(d)].area,gap?'等待':'回放',C.gold,gap?C.gold:C.text,4)
 }else{
  type(228,24,date(d),C.text)
  type(293,24,DIST[district(d)].area,C.gold)
  type(334,24,gap?'等待':'回放',gap?C.gold:C.text)
 }
 reelCounter(364,19,m,gap)
 leaveX(428,19)
 panel(29,45,421,114,0x100e18,0x171323,0x1c1a2a,0x756069)
 // 日首、日尾不抛弃零头，中间显示真实钟点。鲜红的短灯表示实时时刻。
 micro(38,49,'4  CH',0xeca16e);micro(69,49,nowM<endAt(d)?'REC '+hm(nowM):'ARCHIVE',nowM<endAt(d)?0xff7853:0xc9aa9d)
 const a=startAt(d),b=endAt(d),interval=d===1?60:120
 for(let n=Math.ceil(a/15)*15;n<b;n+=15){
  const x=tapeX(d,n),h=!(n%interval)?4:n%60?1:2
  const long=h===4&&x>=145&&x<=410
  box(x,60-h,1,h,long?0xffd6a2:0x6f5d62)
  if(long)micro(x-9,49,hm(n),0xe3c3a9)
 }
 for(let v of [a,b]){const x=tapeX(d,v);micro(x-9,49,hm(v),0xe3c3a9);box(x,56,1,4,0xd3aa8c)}
}
function channelKey(s,idx,evs,fine){
 const y=60+24*idx,c=areaBase(s.d)+idx,l=s.cam===c
 const act=()=>{
  const q=evs.find(e=>e.cam===c&&!g.seen[e.id])
  if(q&&fine)trackStamp(s,q)
  else{s.cam=c;s.n=null}
 }
 const hot=hit('select'+idx,33,y,79,21,'切到'+ROOM[c].spot,act,'button',{nudge:j=>fineSeek(s,j,c)})
 const tint=l?0xffb95f:hot?0xffdf9a:0xd8be9d
 panel(33,y,79,21,0x0b0a14,l?0xa75536:0xffebbf,tint,l?0xb9653a:0x75545a)
 box(35,y+2,16,17,l?0xad3526:0x51414a)
 center(35,y+4,16,String(idx+1),l?C.white:0xf3d3ab)
 if(!langBook||!twoLineKey(52,y-1,58,22,ROOM[c].spot,0x2e1c2a))center(52,y+4,58,ROOM[c].spot,0x2e1c2a)
 if(l){box(28,y+4,3,13,0xdb482d);box(29,y+5,1,11,0xffcd70)}
}
function markSealed(c,d,y){
 const z=shutterAt(c,d,startAt(d))
 if(!z||z.pass)return
 const a=tapeX(d,z.z.start),b=max(a+1,tapeX(d,z.p.broke??z.z.end))
 box(a,y+2,b-a,17,0x120f18)
 for(let i=0;i<17;i++)for(let u=a;u<b;u++)if(mod(i+u,5)<2)p(u,y+2+i,0x806261)
}
function reelCut(s,c,y,q,split){
 let d=s.d,a=tapeX(d,q.m),w=max(4,tapeX(d,q.end)-a),known=!!g.seen[q.id]
 const lower=split&&q.link==='side'
 const yy=y+(lower?10:0),hh=split?10:21
 const tap=()=>trackStamp(s,q)
 let over=hit('evt'+q.id,a-2,yy,w+3,hh,hm(q.m)+'　'+(known?q.name:'不明动静')+'　点到段首，拖到任意时刻',tap,'spool',reelGesture(s,c,tap))
 let col=known?0x90bcff:q.link==='side'?0xf49abb:0xffbc55
 const top=split?1:2,h=split?8:17
 box(a,yy+top,w-1,h,mix(col,0x100c1c,.69));box(a,yy+top,w-1,1,mix(col,0x100c1c,.42))
 seed=3161+q.id*33
 for(let i=0;i<w-1;i+=2){
  let level=(q.say&&i<12?.92:.45)+.17*sin(i*.51+q.id)
  let dy=clamp(1,R((level+(.42*rng()-.14))*ri(2,h/2)),floor(h/2))
  box(a+i,yy+(split?5:10)-dy,1,2*dy+(split?0:1),col)
 }
 if(over||q.id===s.n)corners(a-1,yy+(split?0:1),w+1,split?10:19,C.white,3)
}
function reelBars(s,evs,fine,nowM){
 let d=s.d,pos=tapeX(d,s.m),edge=tapeX(d,nowM)
 for(let j=0;j<4;j++){
  const c=areaBase(d)+j,y=60+24*j
  channelKey(s,j,evs,fine)
  panel(115,y,325,21,C.black,0x0e0d18,0x191821,0x514051)
  box(118,y+2,edge-117,17,0x27314a)
  seed=c*31+d
  for(let i=118;i<437;i+=2){
   let dy=ri(0,ri(1,4))
   box(i,y+10-dy,1,2*dy+1,i>edge?0x393542:0x617199)
  }
  const tap=()=>tapeSeek(s,c,tapeT(d,ui.mx))
  hit('track-'+j,116,y,323,21,ROOM[c].spot+'　拖动选择时刻，左右键微调',()=>ui.mx<0?tapeSeek(s,c,s.m):tap(),'spool',reelGesture(s,c,tap))
  const track=evs.filter(a=>a.cam===c&&(fine||g.seen[a.id]))
  for(let q of track)reelCut(s,c,y,q,track.some(e=>e!==q&&tapeX(d,e.m)-3<tapeX(d,q.end)&&tapeX(d,q.m)-3<tapeX(d,e.end)))
  markSealed(c,d,y)
  if(nowM<endAt(d)){box(edge,y+1,1,19,0xf46046);box(edge-1,y+1,3,2,0xf5ad66)}
  for(let a of g.clips.filter(a=>a.day===d&&a.cam===c&&a.m<=nowM)){
   const x=tapeX(d,a.m),pick=()=>tapeSeek(s,c,a.m)
   const hot=hit('mark'+a.index,x-4,y,9,8,'录带标记　'+hm(a.m),pick,'spool',reelGesture(s,c,pick))
   box(x-2,y,5,7,0x2b1929);box(x-1,y+1,3,5,hot?C.white:0xe95237);box(x-1,y+1,3,1,0xffe499);p(x,y+5,C.black)
  }
 }
 const dark=0x2b1422,lit=0xfff3c1
 box(pos,58,1,99,lit)
 for(let y of [55,156]){box(pos-4,y,9,4,dark);box(pos-3,y+1,7,2,0xfc743f);box(pos-2,y+1,4,1,lit)}
 poly(0xff6337,pos-3,58,pos+3,58,pos,62)
}
function reelWheel(s){
 const x=263,y=186
 let pinch,drag,arc,phase
 const tap=()=>fineSeek(s,ui.mx<x?-1:1)
 const hot=hit('trim',x-25,y-22,51,45,'左右微调一分钟，旋转拖动或滚轮',tap,'spool',{
  start(){pinch={x:ui.mx,y:ui.my,m:s.m,n:s.n};phase=atan2(ui.my-y,ui.mx-x);arc=0;drag=false},
  move(){
   if(!pinch)return
   let h=ui.mx-pinch.x,k=pinch.y-ui.my
   if(!drag&&abs(h)+abs(k)<2)return
   drag=true
   // 转一圈过一小时，允许跨过十二点继续卷带；抓住轴心则沿直线逐格挪动。
   const turn=atan2(ui.my-y,ui.mx-x)
   if(hypot(ui.mx-x,ui.my-y)>4)arc+=mod(turn-phase+PI,TAU)-PI
   phase=turn
   let delta=hypot(pinch.x-x,pinch.y-y)<9?h+k:R(arc*60/TAU)
   let t=clamp(startAt(s.d),R(pinch.m)+delta,endAt(s.d)-1)
   if(t!==s.m)reelSnap()
   tapeSeek(s,s.cam,t)
  },
  release(){if(!drag)tap();fx('tap')},
  cancel(){if(pinch)tapeSeek(s,s.cam,pinch.m,pinch.n)},
  nudge:j=>fineSeek(s,j)
 })
 const a=s.m*TAU/60,bronze=hot?0xf6ad56:0xbb8864
 oval(x,y+1,20,20,0x100f1c);oval(x,y,19,19,0x5b4750);oval(x,y,18,18,0x11101b)
 for(let i=0;i<28;i++){
  let v=i*TAU/28+a
  line(x+cos(v)*15,y+sin(v)*15,x+cos(v)*17,y+sin(v)*17,i%7?0x897064:bronze)
 }
 oval(x,y,14,14,bronze);oval(x,y+1,14,13,0x6b4645)
 oval(x,y,13,12,0x433540);oval(x,y,11,11,0x2b2230)
 micro(x-9,y-2,'1 MIN',C.text)
 box(x+R(sin(a)*12)-1,y-R(cos(a)*12)-1,3,3,0xffad56)
 box(x-25,y,5,1,C.gold);box(x+21,y,5,1,C.gold);box(x+23,y-2,1,5,C.gold)
}
function reelStudy(s,evs,gap,fine){
 const {m,cam,d}=s,matte=shutterAt(cam,d,m)
 const sealed=matte&&!matte.pass
 const visible=evs.filter(q=>q.cam===cam&&anytime(m,q)&&(fine||g.seen[q.id]))
 const f=visible.find(q=>q.id===s.n)||visible[0]
 const mark=g.clips.find(q=>q.day===d&&q.cam===cam&&abs(q.m-m)<.01)
 panel(30,162,96,48,0x0b0915,0x977064,0x392639,0x211320)
 if(!gap){
  photoClip(35,165,cam,d,m,86,41,sealed?null:f?.id)
  box(35,197,29,9,C.base);micro(38,199,hm(m),C.white)
  if(mark)box(115,167,4,4,C.red)
 }else{
  seed=cam*34+78
  box(34,165,88,41,0x161421)
  for(let i=0;i<44;i++)box(ri(35,108),ri(166,203),ri(1,11),1,0x393244)
  box(53,178,50,16,0x161421)
  center(34,179,88,'未录下',C.light)
 }
 const hot=hit('viewer',30,162,96,48,gap?'等到此刻再看':'打开这段录像',()=>moment(d,m,cam))
 if(hot)corners(34,165,88,41,C.gold,5)
 type(134,169,ROOM[cam].spot,C.text,0,101)
 const status=sealed?(matte.window?'只留一处':'按约停录'):gap?'还要 '+waitSpan(m):f?g.seen[f.id]?f.name:'有人留下东西':mark?'我的录带':normal()&&meetingAt(cam,d,m)?'有人经过':'回看这一刻'
 const col=sealed?C.light:gap?C.gold:f?g.seen[f.id]?0xadceff:f.link==='main'?C.gold:0xffadcb:C.light
 type(134,188,cut(status,101),col)
 reelWheel(s)
 if(fine){
  for(let [i,col,name] of [[0,0xeca853,'案情'],[1,0xed9aba,'私事'],[2,0x96b9f8,'已取']]){
   const x=299+i*50
   box(x,170,6,6,0x110c1a);box(x+1,171,4,4,col)
   type(x+10,167,name,C.text,0,39)
  }
 }else type(300,167,'独立调查',C.gold)
}
function motorKey(id,x,y,w,label,run,tone=0){
 const hot=hit(id,x,y,w,22,label,run)
 const down=hot&&ui.down===id
 const dark=!run
 const tint=dark?0x373141:hot?0xffc977:tone===2?0xd24627:tone===1?0xbc996e:0x73606a
 const light=hot||tone===1&&!dark
 const face=dark?0xaa99a2:light?0x201423:C.white
 const h=down?19:22,v=y+(22-h)
 box(x-1,y,w+1,23,0x110e19)
 panel(x,v,w,h,0x0b0a12,mix(tint,0xffe1aa,.58),tint,mix(tint,0x241326,.68))
 box(x+3,v+h-4,w-6,1,mix(tint,0x120b14,.38))
 const arrow=['prev','next','prevEvt','nextEvt'].includes(id)&&(!langBook||locWidth(lineString(label),true)<=32)
 if(arrow){
  const a=id.startsWith('p'),sign=a?-1:1
  let u=x+R(w/2)+(a?-17:17),b=v+10
  poly(face,u+sign*2,b,u-sign*2,b-3,u-sign*2,b+3)
  if(id.endsWith('Evt'))box(u+sign*4,b-4,1,9,face)
 }
 const offset=arrow?(id.startsWith('p')?4:-4):0
 if(langBook&&arrow)center(x+offset+floor((w-32)/2),v+4,32,label,face)
 else if(!langBook||!twoLineKey(x+2,v,w-4,h,label,face))center(x+offset,v+4,w,label,face)
}
function replayStep(s,a,dir){
 // 旧片可停在段中。上段和下段始终取相邻卷，避免来回跳到同一张已经留过的照片。
 let at=a.findIndex(q=>q.id===s.n)
 if(at<0)at=a.findIndex(q=>q.cam===s.cam&&anytime(s.m,q))
 let q=at>=0?wrap(a,at+dir):dir>0?a.find(q=>q.m>s.m)||a[0]:[...a].reverse().find(q=>q.m<s.m)||a.at(-1)
 if(q)trackStamp(s,q)
}
