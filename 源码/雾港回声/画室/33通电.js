// 实物墙机。登记原点是转盘中心。不同的房间有各自的安装面，避开证物和陈设。
const callPost=[
 [171,90],[231,84],[189,87],[225,87],
 [12,84],[201,94],[192,86],[191,88],
 [171,90],[230,95],[110,87],[234,84],
 [117,84],[110,83],[28,89],[224,86],
 [237,84],[228,86],[27,86],[228,88],
 [23,91],[18,89],[30,92],[222,90],
 [157,86],[231,87],[92,84],[226,86],
 [15,86],[219,86],[120,84],[198,88],
 [59,86],[30,86],[18,87],[237,93],
 [235,75],[235,86],[24,87],[232,89],
 [24,86],[222,86],[237,86],[237,86],
 [82,86],[231,86],[151,77],[216,86]
]
// 每处安装以号盘定位。台式机头在号盘上方九格，竖机的听筒靠通道一侧。
// 最后一项是承重面高度。落地机的底脚和台机下的柜面分别适配房间里的地平线。
const housings=[
 ['台',0,101],['舱',3,99],['票',2,102],['台',1,107],
 ['墙',0],['台',4,107],['木',1],['墙',5],
 ['瓷',5],['台',0,107],['棚',6,106],['票',1,101],
 ['舱',2,118],['木',4],['台',1,108],['棚',2,123],
 ['瓷',5],['墙',6],['棚',4,118],['瓷',5],
 ['台',7,103],['岗',1,131],['木',4],['墙',3],
 ['舱',2,126],['岗',0,132],['岗',3,125],['票',5,104],
 ['木',1],['台',4,100],['墙',7],['台',1,102],
 ['墙',3],['棚',2,137],['木',4],['岗',5,121],
 ['舱',2,90],['木',1],['台',7,105],['票',0,104],
 ['台',1,107],['台',5,101],['舱',0,116],['台',0,102],
 ['棚',2,139],['木',4],['瓷',5],['票',6,103]
]
const lineColours=[
 [0x772438,0xd94432,0xff9155],  // 枣红
 [0x282236,0x463049,0xbc8060],  // 胶木
 [0x85422c,0xe78231,0xffda74],  // 工业黄
 [0x2a3552,0x536988,0xbdd4da],  // 铁灰蓝
 [0x603341,0x92513c,0xe9a459],  // 老木匣
 [0x876460,0xd9b995,0xffebb8],  // 奶油
 [0x3b3753,0x806e7c,0xf0c793],  // 银灰
 [0x834457,0xda8167,0xffcd99]   // 胭脂粉
]
function lineMount(c,x,y,kind,floorY,d,l,m,h){
 const dark=0x201629,edge=0x432639,copper=0xbf6d43,wood=0x824537
 if(kind==='棚'||kind==='岗'){
  // 铁脚用四颗膨胀钉；桥岗借用栏杆，戏台是灯架，天台则包一片旧的镀锌铁皮。
  let k=c===33?0xac392f:c===44?0x9f7471:c===21?0x583044:c===18||c===10?wood:0x51536b
  let u=floorY,z=c===21||c===44||c===26||c===25
  let q=x+(z?d*3:0)
  oval(q+1,u,9,2,dark)
  box(q-4,y-5,8,u-y+4,dark);box(q-3,y-3,5,u-y+2,k)
  box(q-3,y-3,1,u-y+2,mix(k,0xffce97,.49))
  box(q+1,y-3,1,u-y+2,mix(k,dark,.52))
  for(let j=y+16;j<u-5;j+=13){
   box(q-4,j,8,3,dark);box(q-3,j,6,1,mix(k,0xffb880,.45));p(q,j+1,copper)
  }
  box(q-6,u-5,12,5,dark);box(q-5,u-4,10,3,k);box(q-8,u-2,16,3,dark)
  box(q-7,u-2,14,1,mix(k,copper,.6));p(q-5,u-3,h);p(q+4,u-3,h)
  if(kind==='棚'){
   // 遮雨檐，盐场积有一道白霜。下沿锁扣绕过号盘。
   let trim=c===44?0xe5d1b8:c===10?0xb45d44:c===33?0xc13c2b:0x4e5363
   box(x-10,y-13,21,26,dark);box(x-9,y-12,19,24,edge)
   poly(dark,x-11,y-13,x-8,y-17,x+8,y-17,x+11,y-13,x+11,y-11,x-11,y-11)
   poly(trim,x-10,y-13,x-7,y-16,x+7,y-16,x+10,y-13)
   box(x-8,y-16,14,1,h);box(x-10,y-13,21,1,mix(trim,0xffce97,.55))
   box(x+9*d,y-11,1,21,trim);p(x+9*d,y+9,h)
   box(x-7,y+9,15,2,trim);box(x-5,y+9,6,1,h)
  }else{
   box(x-8,y-6,17,17,edge)
   if(c===21)for(let i=0;i<6;i++){p(x-4+i,y+22-i,0xdea65c);p(x-4+i,y+25-i,0xdea65c)}
  }
 }else if(kind==='舱'){
  let low=floorY-y-10
  box(x+3*d-2,y+7,4,low+4,dark);box(x+3*d-1,y+8,1,low+2,copper)
  box(x-3,y+low+6,7,3,edge);box(x-2,y+low+6,5,1,h)
  box(x-9,y-12,19,26,dark);box(x-8,y-11,17,24,mix(m,0x302035,.5))
  box(x-8,y-11,17,2,m)
  for(let j of [-7,7]){p(x+j,y-10,h);p(x+j,y+11,h)}
 }else if(kind==='台'){
  // 先落柜脚。一部木壳的转盘机约二十格宽。
  const leg=c===0?0x734037:c===5?0x483348:c===43?0x94413c:wood
  const top=y+11,a=max(0,floorY-top)
  if(c===0){
   for(let j=0;j<4;j++)line(x-9+j,top,x,top+9-j,j===0?dark:j===1?copper:wood)
   box(x-7,top-1,11,1,dark)
  }
  if(a){
   box(x-9,top,19,a+1,dark)
   box(x-8,top,17,a,leg)
   box(x-7,top+1,15,max(1,a-2),edge)
   if(a>5){
    box(x-6,top+2,13,a-4,mix(leg,copper,.31));box(x-2,top+3,5,2,dark);box(x-2,top+3,4,1,h)
   }
  }
  box(x-10,top-3,21,4,dark);box(x-9,top-2,19,2,leg)
  box(x-8,top-2,17,1,copper);box(x-7,top-2,8,1,h)
 }else if(kind==='票'){
  const low=floorY-y
  box(x-8,y+4,17,low-3,dark)
  box(x-7,y+7,15,low-7,l)
  box(x-9,floorY-3,19,4,dark);box(x-8,floorY-2,17,1,h)
 }else{
  let f=x+d*4,j=y+(kind==='木'?13:11)
  box(f-1,j-1,3,6,dark);box(f,j-1,1,4,kind==='瓷'?0xbfafa1:copper)
  path(dark,f,j+4,f+2*d,j+6,f+4*d,j+6)
  box(f+3*d-1,j+5,3,3,edge);p(f+3*d,j+5,h)
  if(kind==='木'){
   box(x-9,y-12,19,27,dark);box(x-8,y-11,17,25,wood)
   box(x-8,y-11,17,1,copper);box(x-8,y-10,1,22,copper)
   box(x-8,y+10,17,3,edge);box(x-9,y+10,19,1,copper)
   for(let q of [-6,6]){p(x+q,y-10,h);p(x+q,y+12,h)}
  }
 }
}

function wallPhone(c,w){
 const [x,y]=callPost[c],d=x>124?1:-1,[kind,color,level]=housings[c]
 let [l,a,h]=lineColours[color]
 const b=0x1c1523,k=0x381c2a,table=kind==='台',coin=kind==='票',shell=kind==='瓷'
 const side=x-d*6
 lineMount(c,x,y,kind,level,d,l,a,h)
 const ring=w?.ring,sh=ring?R(sin(w.s*51)):0
 if(table){
  for(let j of [-5,5]){box(x+j-2,y-8,5,4,b);box(x+j-1,y-8,3,4,a)}
  poly(b,x-6,y-6,x+6,y-6,x+9,y+4,x+9,y+8,x-9,y+8,x-9,y+4)
  poly(l,x-5,y-5,x+5,y-5,x+8,y+4,x+8,y+7,x-8,y+7,x-8,y+4)
  poly(a,x-5,y-5,x+5,y-5,x+7,y+4,x-7,y+4)
  line(x-5,y-5,x-7,y+3,h);box(x-7,y+5,14,1,mix(h,a,.3))
  box(x-3,y+6,6,1,k);box(x-2,y+6,4,1,h)
  if(!w?.off){
   path(b,x+d*6,y-8,x+d*9,y-4,x+d*9,y+4,x+d*8,y+7)
   receiverAcross(x,y-10+sh,d,0,color)
  }
 }else{
  if(coin){
   box(x-7,y-12,15,24,b);box(x-6,y-11,13,21,l)
   box(x-6,y-11,13,1,h);box(x-5,y-10,11,4,a)
   box(x-3,y-9,6,1,b);p(x+4*d,y-8,h)
   box(x-4,y+6,9,4,b);box(x-3,y+6,7,1,copperColor(color))
   box(x-1,y+9,3,1,a)
  }else if(shell||kind==='墙'){
   // 家用机圆肩，医院的搪瓷机沿边包一圈金属。
   oval(x,y-6,7,5,b);box(x-7,y-6,15,14,b);oval(x,y+7,7,4,b)
   oval(x,y-6,6,4,a);box(x-6,y-6,13,13,l);oval(x,y+6,6,3,l)
   box(x-5,y-8,11,15,a);box(x-4,y-9,9,1,h);box(x-6,y-6,1,10,h)
   box(x-3,y+5,7,2,b);box(x-2,y+5,5,1,shell?0xdf4332:h)
   if(shell){box(x-3,y-8,6,2,0xac3c37);box(x-2,y-8,3,1,0xffaf62)}
   else for(let f=-2;f<=2;f+=2)box(x+f,y-8,1,2,b)
  }else{
   box(x-7,y-10,15,21,0x241827);box(x-6,y-9,13,19,l)
   box(x-6,y-9,13,2,a);box(x-6,y-9,9,1,h)
   if(kind==='岗'||kind==='舱'){
    box(x-4,y-8,9,2,b)
    for(let q=-3;q<=3;q+=2)box(x+q,y-8,1,2,copperColor(color))
   }
   if(kind==='木'){
    for(let j of [-3,3]){oval(x+j,y-7,3,2,b);oval(x+j,y-7,2,1,0xbd6c43);p(x+j,y-8,h)}
   }
   box(x-6,y-5,13,10,b);box(x-5,y-5,11,10,a);box(x-5,y-5,11,1,h)
   box(x-3,y+6,7,2,b);box(x-2,y+6,5,1,0xe1b17c)
  }
  if(!w?.off){
   const count=kind==='票'||c===17||c===22||c===36?11:15
   for(let n=0;n<count;n++)p(side+R(d*(sin(n*.68)+n*.17)),y+5+n,b)
   path(b,side+R((sin((count-1)*.68)+(count-1)*.17)*d),y+4+count,side+5*d,y+4+count,side+7*d,y+2+count,side+7*d,y+9)
   handset(side+sh,y,d,false)
  }else{
   box(side-1,y-2,3,3,0x271426);box(side-1,y-2,3,1,0xe1a379)
  }
 }
 const u=x+(coin||shell?d:0),v=y-(table?0:1)
 if(kind==='舱'||kind==='岗'||coin&&color===6){
  // 单键直通和内线按键盘。
  if(kind==='岗'&&c!==35){
   oval(u,v,5,4,b);oval(u,v,4,3,l);oval(u,v-1,3,2,0xce3829);box(u-1,v-2,3,1,0xffb16e)
  }else{
   box(u-4,v-4,9,9,b)
   for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)box(u-1+i*3,v-1+j*3,2,2,i===1&&j===1?0xe74e2e:0xf0b876)
  }
 }else{
  oval(u,v,4,4,b);oval(u,v,3,3,color===5?0x9b5b51:0xc68960)
  for(let j=0;j<9;j++)p(u+R(cos(j*.68)*3),v+R(sin(j*.68)*3),b)
  oval(u,v,2,2,color===5?0xf5d8ac:0xf1b075);p(u,v,0x481e2c)
 }
 if(ring){
  oval(x+d*(table?6:3),y-(table?3:8),2,1,0xff8936);p(x+d*(table?6:3),y-(table?3:8),0xffffb6)
  for(let j=0;j<3;j++){
   const f=(j-1)*5,u=x-d*13,v=y-12+f
   line(u,v,u-d*4,v-2+j*2,0xffdf85)
  }
 }
}
const copperColor=k=>mix(0xefa768,lineColours[k][1],.26)
// 在原格上算两个听头和手柄的支点，沿圆弧抬起，始终围住手。用在台面横放和拿起的前半秒。
function receiverAcross(u,v,d,t,k,skin){
 const f=1.32*ease(t),dx=d*(6.2*cos(f)),dy=5.1*sin(f),[low,a,h]=lineColours[k]
 const dark=0x1a1423,m=k===1?0x452436:low
 for(let j=-1;j<=1;j++){
  let x=-R(d*sin(f)*j),y=R(cos(f)*j)
  line(u-dx+x,v-dy+y,u+dx+x,v+dy+y,j===-1?a:j===0?m:dark)
 }
 for(let sign of [-1,1]){
  let x=R(u+dx*sign),y=R(v+dy*sign)
  oval(x,y,3,3,dark);oval(x,y-1,2,2,m)
  box(x-1,y-2,3,1,k===1?0xc47652:h)
  if(t<.25)box(x-2,y+2,5,1,dark)
 }
 if(skin!=null){
  oval(u,v,3,2,dark);oval(u,v,2,2,skin)
  box(u-1,v-1,3,1,0xffcb92);p(u+d,v+1,0x984831)
 }
}
function handset(u,v,d,inHand,skin=0xf59a60){
 const b=0x1a1423,m=0x452436
 let forward=inHand?3*d:0
 line(u-1,v-5,u+forward-1,v+5,b)
 line(u,v-5,u+forward,v+5,b);line(u+1,v-5,u+forward+1,v+5,m)
 for(let a of [-1,1]){
  let x=u+(a===1?forward:0),y=v+a*5
  oval(x,y,3,3,b);oval(x,y-1,2,2,m);box(x-1,y-2,3,1,0xc47652)
 }
 if(inHand){
  let x=u+1*d
  oval(x,v,3,2,b);oval(x,v,2,2,skin)
  box(x-1,v-1,3,1,0xffcb92);p(x+d,v+1,0x984831)
 }
}
// 把原动作的重心、坐姿和双脚带入接线。话筒从挂钩到耳边始终跟随手。
function pickUp(c,s,actor,seat,look){
 const [x,y]=callPost[c],d=x>124?1:-1,table=housings[c][0]==='台'
 const hook=table?x:x-d*6,hookY=y-(table?10:0),end=x-d*(table?17:20)
 const start=actor.x,turn=Math.sign(end-start)||d
 const pause=.34+(c%5)*.082+seat*.56
 const length=abs(start-end),arrive=pause+(length>4?.39+length/(43+c%6):0)
 const walk=s>=pause&&s<arrive?strideAt({x:start,b:pause},{x:end,a:arrive},s):null
 const duration=s-arrive
 const reach=ramp(duration,.1,.56),lift=ramp(duration,.58,1.21)
 const off=duration>=.56-1e-9
 const front=s<pause&&actor.dir!==turn&&s>=pause-.22||duration>=-.05&&duration<.23&&turn!==d
 const ring=!off&&mod(s,1.33)<.55
 const glance=look>=.18&&look<=1.53&&lift>.98
 const roll=ramp(look,.04,.35)*ramp(look,1.68,1.38)*ramp(lift,.84,1)
 return {c,s,x,y,table,hook,hookY,end,start,pause,arrive,turn,wasTurning:actor.dir!==turn,reach,lift,off,walk,ring,front,glance,roll,d,dx:s<pause?start:walk?walk.x:end,dir:s<pause?actor.dir:walk?turn:d,grip:null}
}
function armOnWire(a,cx,cy,sx,sy,ex,ey,hx,hy){
 const w=a.wire,d=w.d
 const f=sin(PI*w.lift)
 const x=R(lerp(lerp(hx,w.hook,w.reach),cx+d*(1-5*w.roll),w.lift)+d*f)
 const y=R(lerp(lerp(hy,w.hookY,w.reach),cy-4+.6*sin(a.t*2),w.lift)-(w.table?4:2)*f)
 w.grip=[x,y]
 // 以真实的肩、手为支点。伸手时肘尖渐平，拿回时靠向胸前，转脸时肘跟着退。
 const run=(x-sx)*d,rise=y-sy
 const bend=sqrt(max(0,12**2-.25*(run*run+rise*rise)))
 const open=1-.76*w.lift
 const shove=lerp(7-w.roll*2,Math.min(5,-rise*.26),open)
 ex=R(lerp(ex,(sx+x)*.5+d*shove,w.reach))
 ey=R(lerp(ey,(sy+y)*.5+bend*(.96-.31*w.lift)+w.lift*1.8,w.reach))
 return [ex,ey,x,y]
}
function answerHome(regular,w){
 const {s,walk,front,glance,reach,lift,start,end,dir,pause,arrive}=w
 const stand=ramp(s,.13,.18+.8*(pause-.25))
 const m={...regular,x:w.dx,dir,close:false,down:0,cold:0,tap:false,fire:false,flash:false,echo:false,pour:0,nod:0,think:0,attention:0,sit:0,bed:0,lie:0,
   k:'gaze',look:front||glance?'front':'',step:0,stride:0,lean:0,f:0,sh:{x:end,from:start,d:dir},a:s,b:30,u:0,speak:false}
 if(s<.14)return regular
 if(s<pause){
  let p=1-ramp(s,.14,pause)
  Object.assign(m,{lie:regular.lie*p,bed:regular.bed*p,sit:regular.sit*p,down:.14*stand,lean:regular.lean*p+.23*sin(PI*p)})
 }else if(walk){
  m.k='walk';m.step=walk.f*max(1,R(abs(start-end)/28));m.stride=ramp(s,pause,pause+.24)*ramp(s,arrive,arrive-.28)
 }else{
  const a=s-arrive
  m.wire=w;m.k='gaze';m.a=a;m.f=reach
  m.lean=.28*(reach-lift)+.085*sin(a*1.8)*lift;m.down=.6*(reach-lift)+(.29+.26*cos(a*2))*lift
  m.speak=lift>.87&&mod(s,4.11)<2.4
 }
 return m
}
function finishReceiver(o){
 const w=o.wire
 if(!w.off)return
 const grip=o.c===0?o.subject.hands?.[1]:w.grip
 if(!grip)return
 w.grip=grip
 const [u,v]=grip,dir=w.d,x=w.x,y=w.y
 const shade=0x1d1322
 const angle=w.table?1.32*ease(w.lift):1.32
 const tailX=w.table?u+dir*6.2*cos(angle):u+3*dir,tailY=w.table?v+2+5.1*sin(angle):v+7
 const socketX=w.table?x+dir*7:x,socketY=w.table?y+6:y+10
 let old=[socketX,socketY]
 for(let n=1;n<=57;n++){
  const t=n/57,f=4*t*(1-t)
  const a=R(lerp(socketX,tailX,t)+f*(1.5*sin(w.s*3+t*3)+.8*sin(n*2.11))),b=R(lerp(socketY,tailY,t)+f*(16+w.lift*8))
  line(...old,a,b,shade);if((n%4)===0)p(a+1,b,0x8b544b)
  old=[a,b]
 }
 const skin=o.c===0?0xed966a:suits[o.c>3?o.c+2:o.c][6]
 if(w.table)receiverAcross(u,v,dir,w.lift,housings[w.c][1],skin)
 else handset(u-dir,v,dir,true,skin)
}
// 只有交换台补画手势，事件钟在通话中暂停，挂机后接回居民原先的日程。
function liveLine(c,seconds=9,look=20){
 const d=min(g.day,areaBase(c+1)+4),m=clamp(startAt(d),g.m,endAt(d)-.01)
 const shutter=shutterAt(c,g.day,g.m)
 if(shutter&&!shutter.pass)return {black:true}
 let v=probe(c,d,m,true),row=c<4?c:c+2
 let a=v.cast.find(z=>z.i===row)
 if(!a)a={i:row,x:callPost[c][0]<125?262:-12,y:142,dir:callPost[c][0]<125?-1:1,post:'walk',t:v.t,walk:null,blend:0,sit:0}
 let old=c===0?camera.state(v.t,d):null
 const w=pickUp(c,seconds,a,c===0?max(old.lie,old.sit):a.sit||0,look)
 v.wire=w
 const outcome=g.decisions[c+1]
 v.response=outcome?.pick??-1
 if(v.response!==-1)v.change=remnants[c]
 if(d!==g.day)v.facts=[]
 if(c===0){
  v.clerk=answerHome(old,w)
  v.t+=seconds*.68
 }else{
  const n={...a,t:a.t+seconds}
  if(seconds>.16){
   const f=1-ramp(w.s,.16,w.pause)
   Object.assign(n,{x:w.dx,dir:w.dir,post:w.walk?'walk':f>0?a.post:'wire',walk:w.walk,turn:w.front||w.glance,sit:f*a.sit,blend:f*a.blend,step:w.walk?.step||0,wire:w,speaks:w.lift>.85&&mod(seconds+c*1.7,4.31)<2.34})
  }
  v.cast=[...v.cast.filter(z=>z.i!==row),n];v.t+=seconds*.72
 }
 return renderCamera(v)
}

// 住户自己拨打的日常电话。取、讲、挂三段在同一条可回看的时间线上。
function phoneStop(c){
 const [x]=callPost[c],d=x>124?1:-1
 return [x-d*(housings[c][0]==='台'?17:20),d,'call']
}
function dayReceiver(c,a){
 const s=min(a.elapsed,a.remaining)
 const w=pickUp(c,s,a,0,20)
 w.ring=false;w.s=a.elapsed
 return w
}
