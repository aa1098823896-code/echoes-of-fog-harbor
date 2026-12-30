// 把人物设定译到现场的一格眉梢、两格瞳仁。正脸、斜面、侧脸各有下颌和眼鼻位置。
// 不经过照相馆成片，不用位图翻转或缩小。朝向只改变落笔的格子。
function glanceOf(a){
 if(Number.isFinite(a.lookAngle))return a.lookAngle
 const {dir:d,post,turn,wire,walk,habit,elapsed:l,remaining:r}=a
 if(wire){
  if(a.localLine&&wire.lift<.04&&a.poseYaw!=null)return a.poseYaw
  if(wire.front||wire.glance)return 0
  if(wire.roll>.06&&wire.lift>.89)return d
  if(wire.walk&&((wire.s-wire.pause<.16&&wire.wasTurning)||(wire.turn!==wire.d&&wire.arrive-wire.s<.21)))return d
  if(!wire.walk&&wire.turn!==wire.d&&wire.s-wire.arrive<.41&&wire.s>=wire.arrive)return d
  return d*2
 }
 if(a.poseYaw!=null)return a.poseYaw
 if(walk)return d*(a.peek||a.turn?1:2)
 if(habit)return d*(habit.face===1?1:2)
 if(turn)return 0
 if(post==='talk'||post==='hush'||post==='wave'||post==='raise'||post==='toast')return d*(mod(a.t*.22+a.i,1)<.66?1:2)
 if(post==='call'||post==='listen'||post==='scope'||post==='parcel')return 2*d
 if(a.speaks&&l>.35&&r>.35&&mod(a.t+2.43*a.i,8.4)<3.9)return d
 if(l>1.2&&r>1.2&&a.blend>.08){
  // 中间偶尔瞥向另一边。手上正在用力的时候眼神留在物件上。
  let idle=mod(l+1.93*a.i,17.8)
  if(l-idle+12.3<=1.2||r+idle-13.38<=1.2)return 2*d
  if(idle>12.3&&idle<13.38&&['watch','wait','sit','seat','look','sort','rest','fan','read','fold','check'].includes(post))return d*(idle>12.61&&idle<13.07&&a.blend>.94?0:1)
 }
 return 2*d
}
function atWorkHead(a,cx,cy,down,mouth,eyes){
 const ang=glanceOf(a),idx=a.i<4?a.i:a.i-2,face=passport.notes(idx),side=abs(ang),d=Math.sign(ang)||face.d
 const x=cx+ang,y=cy+((down&&side>0)?1:0)
 const B=(u,v,w,h,c)=>box(x+d*u-(d<0?w-1:0),y+v,w,h,c)
 const P=(u,v,c)=>p(x+d*u,y+v,c),O=(u,v,w,h,c)=>oval(x+d*u,y+v,w,h,c)
 const L=(u,v,h,z,c)=>line(x+u*d,y+v,x+h*d,y+z,c)
 const G=(c,...ps)=>poly(c,...ps.map((v,i)=>i%2?y+v:x+d*v))
 const A=(c,...ps)=>path(c,...ps.map((v,i)=>i%2?y+v:x+d*v))
 const {r,age,jaw,long,round,mark,skin,hair,hairS,hairM,hairH,lit,mid,sh,deep,lip,style,emotion:g,lips,female,trim}=face
 const s=side===2,j=side===1,f=side===0,t=a.t
 const w=(r>=19?8:r<=15?6:7)-(s&&r===19?1:0),chin=long?8:round||jaw==='梨'?6:7
 const brow=down?1:0
 const n=s?w:j?4:0,ear=f?-w:j?-w+1:-2
 const turn=side===0?0:side===1?2:4
 const arg={...face,a,idx,s,j,f,P,O,L,B,A,G,side,d,t,w,chin,brow,ear,n,turn}
 a.facing=ang
 a.joints.face=[x,y]
 // 后颈与发底。帽子也要露出鬓角，秃顶会从眉骨一直画到头顶。
 O(-1,-1,w+1,9,ink);O(-1,-2,w,8,hairS)
 nape(arg)
 const jawWidth=jaw==='方'||jaw==='阔'?4:jaw==='长'||jaw==='凿'?3:2
 const jawX=s?2:j?1:0
 const bald=style==='秃'||style==='疏'||style==='稀'
 for(let v=bald?-9:-7;v<=chin;v++){
  let u=v< -5?(w-1-max(0,(-v-6)*(-v-6)/2.8)):v<2?w-1:lerp(w-1,jawWidth,Math.pow((v-2)/(chin-2),round?1.95:1.31))
  const h=v<2?1:(chin-v)/(chin-2)
  const back=R(lerp(jawX-jawWidth,(s?-2:j?-w+3:-w+1)+max(0,-v-6),min(1,h*(round?1.4:1.17))))
  let right=R(s?w-1-max(0,2-h*3):u+(j?1:0))
  if(v===chin)right=min(right,jawX+jawWidth,s?w-2:w-1)
  let left=bald&&v<-2?R(-u):back
  if(s&&v>=-4&&v<3)left=-2
  if(v<-5){left=max(left,-R(u));right=min(right,R(u))}
  if(right<=left)continue
  B(left-1,v,right-left+3,1,ink)
  B(left,v,right-left+1,1,sh)
  B(left+1,v,right-left,1,mid)
  B(left+min(right-left,2),v,max(1,right-left-1),1,skin)
  if(v>=-4&&v<4&&right>n-1)P(right,v,lit)
  if(v>0&&v<4)P(left+1,v,mid)
  if(v===chin)B(left,v+1,right-left+1,1,ink)
 }
 if(!s)for(let q of f?[-1,1]:[-1]){
  O(q*(w-1),1,2,2,ink);O(q*(w-1),1,1,2,mid);P(q*(w-1),0,lit)
 }
 if(!f){
  O(ear,1,2,3,hairS);O(ear,1,2,2,mid)
  B(ear-1,0,2,2,skin);P(ear,1,sh);P(ear,2,lit)
 }
 // 颧骨、鼻尖。转到正面时借鼻翼色块拆开眼距。
 if(s){
  B(w-2,brow-3,2,4,lit);B(w-1,brow,3,2,sh);B(w,brow,1,1,lit);P(w+1,brow,ink);P(w-1,brow+2,deep)
 }else{
  B(n,brow-1,1,3,lit);B(n-1,brow+1,1,2,mid);B(n-1,brow+2,2,1,sh);P(n+1,brow+1,lit)
 }
 const blink=eyes||mod(t+idx*.371,3.12+(idx%9)*.147)<.126
 const tight=['倦','眯笑','思索'].includes(g),stern=['质问','坚决','皱眉','专心'].includes(g)
 const near=s?w-3:j?-1:-3,far=f?3:w-2
 const peep=(!a.walk&&!a.wire&&!a.habit&&mod(t+idx,6.93)<.4)
 for(let k of s?[0]:[0,1]){
  let u=k?far:near,v=brow,dir=k?-1:1,short=j&&k
  const above=mark==='妆'?0xa82647:mix(hairS,deep,.56),inside=u+dir,outside=u-dir
  B(u-1,2+v,short?2:3,1,lips?mix(mid,0xe33448,.38):mid)
  const e=v-3-(g==='讶'||g==='挑眉'&&!k?1:0)
  if(stern){B(u-1,e,3,1,above);P(inside,e+1,above)}
  else if(g==='微忧'||g==='谨慎'){B(u-1,e,3,1,above);P(inside,e-1,above)}
  else if(tight){B(u-1,e+1,short?2:3,1,above);P(outside,e,above)}
  else{B(u-1,e,short?2:3,1,above);P(outside,e+1,above)}
  if(blink){
   B(u-1,v,short?2:3,1,deep);if(!short)P(inside,v+1,mid)
  }else{
   B(u-1,v-1,short?2:3,1,ink)
   if(!tight||mark==='镜'||mark==='胡'){
    B(u-1,v,short?2:3,1,0xffefd2)
    let pupil=u+(peep?-1:s&&!down?1:0)
    P(pupil,v,ink)
    if(!short&&g!=='讶'&&mark!=='镜')P(pupil+(pupil>u?-1:1),v,ink)
    if(g==='讶'||mark==='妆')P(pupil,v+1,ink)
   }else{P(u,v,ink);P(u-1,v,0xffe9bc)}
   if(lips&&!short)P(u-2,v-1,ink)
  }
  if(age===3){B(u-1,v+2,2,1,sh);P(outside,v+1,mid)}
  if(mark==='点')P(outside,v+2,sh)
 }
 let moustache=mark==='须'||mark==='胡'
 let m=s?w-3:j?3:0,o=chin>=8?5:4
 if(down&&chin>6)o++
 if(moustache){
  if(mark==='胡'){
   G(hairS,ear,3,m-3,5,m+3,4,w-1,6,m+1,chin+2,m-3,chin+2,ear,5)
   B(m-2,chin,4,1,hairM)
   L(ear,3,m-3,chin-1,hair);P(m-1,chin+1,hairH)
  }
  O(m-2,o-1,2,1,hairS);O(m+1,o-1,2,1,hair);P(m-2,o-1,hairM);P(m,o-2,mid);P(m+1,o-2,sh)
 }
 let smile=['浅笑','笑','眯笑','爽朗','自得'].includes(g)
 const color=mark==='妆'||lips?0x9e2c41:lip
 if(mouth){
  B(m-1,o-1,4,3,0x5c1934);B(m-1,o-1,3,1,0xffdeb5);B(m,o+1,2,1,0xdb6558)
 }else if(g==='讶'){O(m,o,1,1,lip);P(m,o,ink)}
 else if(smile){
  B(m-1,o,3,1,color);P(m-2,o-1,color)
  if(!s&&g!=='自得')P(m+2,o-1,color)
  if(g==='笑'||g==='爽朗')B(m-1,o-1,3,1,0xffebbe)
 }else{
  B(m-1,o,3,1,color);if(g==='微忧'||g==='皱眉')P(m-2,o+1,lip)
 }
 if(mark==='痣')P(near-1,3,ink)
 if(mark==='疤')L(near-1,-2,near+1,3,0xaa5143)
 if(age===3){
  B(near-1,-5,3,1,mid)
  if(s||!j)L(m-3,o-1,m-4,o+1,sh)
 }
 hairline(arg)
 headPieces(arg)
 atWorkFrames(arg,near,far)
 if([2,5,14,20,23,35,39,47].includes(idx)){
  B(ear,3,1,2,0xffc25c);P(ear,4,0xffec96)
  if(f)P(-ear,4,0xffdc70)
 }
}

// 转身应从离开原岗位前开始。前脚落地之前，先转头，随后收肩，最后换鞋尖方向。
// 原四个场景用各自的故事钟，不拿港区分钟硬套原场景的步态。
function workTurn(q,from,here,to,m,pace=1){
 let t=Infinity
 if(q.walk){
  if(from&&from.dir!==q.dir)t=min(t,m-from.b)
  if(here.dir!==q.dir)t=min(t,here.a-m)
 }else{
  if(from&&(Math.sign(here.x-from.x)||from.dir)!==q.dir)t=min(t,m-here.a)
  if(to&&(Math.sign(to.x-here.x)||to.dir)!==q.dir)t=min(t,here.b-m)
 }
 if(t*pace<.32){
  q.poseYaw=t*pace<.111?0:q.dir
  q.turn=q.poseYaw===0
  q.peek=true
 }
}
function headOnOldRoute(c,d,q){
 const a=routeFor(c,c,d),m=q.t
 let n=a.findIndex((s,j)=>m<=s.b||a[j+1]&&m<a[j+1].a)
 if(n<0)return
 if(q.walk)n++
 if(!a[n])return
 q.elapsed=m-a[n].a;q.remaining=a[n].b-m
 workTurn(q,a[n-1],a[n],a[n+1],m,1.98)
}

