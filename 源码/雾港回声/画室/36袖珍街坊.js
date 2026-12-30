// 三十余格的人物和十八格的侧窗剪影。帽檐、衣领、脚步、端杯和拿工具均用终格绘制。
const insetFaces=[
 ['髻','点','袖'],['帽','胡','背'],['军','眉','带'],['尾','镜','围'],['工','眉','背'],['短','镜','长']
]
function pocketPerson(q,a){
 const {L,X,Y,w,h,s,c,big,lit,tint,ivory,light,plank,red}=q
 const {i}=a,z=i?null:s.home,[style,feature,cloth]=i<6?insetFaces[i]:[profiles[i].style,profiles[i].feature,profiles[i].cloth]
 let [coat,shade,hi,pants,accent,hair,skin]=suits[i]
 let d=z?.dir||a.dir,x=X(z?.x??a.x),feet=Y(a.y),t=a.t
 if(x<-13||x>w+14||z?.lie>.6)return
 if(z){
  const set=[0xe99b40,0x498f8d,0xca6c65,0xc29253][z.day-1]||coat
  coat=set;shade=tint(set,.45);hi=lit(set,.47)
 }
 const sit=z?.sit??a.sit??0,pose=z?.k||a.post,walk=a.walk,isWalk=!!walk||pose==='walk'||pose==='enter'||pose==='leave'
 const look=a.turn||z?.look==='front',wave=sin(t*3.4+i)
 const u=big?clamp(30,R(heights[i]*.49),38):clamp(17,R(heights[i]*.27),21)
 const seated=R(sit*L(5,3)),bob=walk?R(walk.bob*.5):R(sin(t*2+i)*.56)
 const lean=['write','read','eat','dip','prep','stitch','wipe','sew','sort','weigh','knock','stamp','slice','shovel','type','pour','repair','doze','punch'].includes(pose)||z?.think>.3
 const hip=feet-L(13,7)+seated+bob
 const wide=big?(profiles[i]?.wide>=10?5:4):3
 const cx=x+(a.habit?d*R(a.habit.lean*L(.49,.29)):lean?d*L(3,1):isWalk?d:0),head=feet-u+L(5,3)+seated+bob+(a.habit?R(a.habit.bow*L(.5,.28)):lean?L(2,1):0)
 const centerY=head+L(6,3),face=cx+(look?0:d)
 const hat=hatNames.includes(style)
 const D=(j,k)=>x+d*j
 const B=(a,y,u,v,col)=>box(face+d*a-(d<0?u-1:0),head+y,u,v,col)
 const circle=(a,y,r,e,col)=>oval(face+d*a,head+y,r,e,col)
 const dot=(a,y,col)=>p(face+d*a,head+y,col)
 const legSize=L(2,1)
 function limb(x,y,u,v,k,col){
  if(big){
   heavy(x,y,u,v,k,ink);heavy(x,y,u,v,max(0,k-1),col)
  }else{
   line(x,y,u,v,ink);line(x+1,y,u+1,v,col)
   if(k>0)line(x-1,y,u-1,v,tint(col,.22))
  }
 }
 oval(x+1,feet+1,L(9,6),L(2,1),0x342039)
 if(sit>.1){
  box(x-L(6,4),hip+1,L(12,8),L(3,2),ink);box(x-2,hip+2,3,max(1,feet-hip-2),plank)
  box(x-4,feet-1,8,1,ink)
 }
 // 落地时沿大窗同一步态的落点安脚。沈禾的步幅取她自己的动作节拍。
 for(let j of [-1,1]){
  const foot=walk?.contacts?.[j>0?1:0]
  const f=foot?X(foot[0]):D(R(j*L(2,1)+(isWalk?cos((z?.step??t)*TAU)*L(5,3)*j:0)+L(5,3)*sit))
  const dy=foot?R(foot[1]*(big?.49:.31)):isWalk?R(max(0,j*sin((z?.step??t)*TAU))*L(2,1)):0
  const y=feet-dy,kx=R((x+f)*.5+d*(dy*.8+sit*L(4,2))),ky=R((hip+y)/2-sit*L(3,2))
  const col=j>0?pants:tint(pants,.24)
  limb(x+j,hip,kx,ky,legSize,col);limb(kx,ky,f,y-1,legSize,col)
  box(f-(d>0?1:3),y-L(1,0),L(5,4),L(2,1),nightInk)
  if(j>0)p(f+1,y-2,lit(pants,.35))
 }
 const angle=walk?walk.stride||0:sin((z?.step??t)*TAU)
 function sleeve(j){
  const side=j>0,sx=cx+(side?0:2)*d,b=R(wave*L(2,1))
  let tx=cx+d*(side?0:3),ty=hip-L(1,0),tool=''
  if(isWalk)tx+=(walk?1:d)*R((side?-1:1)*angle*L(5,3))
  else if(['drink','sip','hold','eat','listen','phone','scope','call','aim','hush','fan','wipe'].includes(pose)){
   if(side||pose==='scope'||pose==='aim'){
    const atEar=['listen','call','phone'].includes(pose)
    tx=face+d*(atEar?-1:L(5,3));ty=head+(atEar?L(2,1):pose==='hold'?L(7,4):L(3,2))+R(wave*.7)
    tool=atEar?'ear':pose==='scope'||pose==='aim'?'lens':pose==='drink'||pose==='sip'||pose==='hold'?'sip':''
   }
  }else if(lean||['serve','repair','stretch','bell','feel','raise','tug','dance','tray','wave','wheel','carry','parcel','pluck','knock','talk','fold','count','gaze','iron','pour','torch','type'].includes(pose)){
   const high=['tug','bell','dance','wave','raise','knock','stretch'].includes(pose)
   tx=cx+d*(L(7,5)+(side?b:1));ty=high?head+b+L(1,0):centerY+L(5,3)+b
   if(side)tool=['write','read','proof','type','sort','count','post'].includes(pose)?'paper':['carry','tray','serve'].includes(pose)?'box':['bell','wave','gaze','talk','feel','dance','stretch','raise','tug'].includes(pose)?'':'tool'
  }
  if(a.i===4&&pose==='carry'){
   const [at,lev0]=floorThings.inHand(a);tx=X(at+8*j);ty=Y(lev0-3);tool=''
  }
  if(a.habit){
   const [xr,yr]=side?a.habit.near:a.habit.far
   tx=cx+R(xr*L(.48,.27))*d;ty=centerY+R((yr-2)*L(.48,.27));tool=''
  }
  if(side&&a.localLine){
   const w=a.localLine
   tx=R(lerp(lerp(cx+d*L(4,2),X(w.hook),w.reach),face,w.lift))
   ty=R(lerp(lerp(hip,Y(w.hookY),w.reach),head+L(2,1),w.lift))
   tool=w.off?'ear':''
  }
  const ex=R((sx+tx)/2+(ty<head+4?d*L(4,2):-d)),ey=R((centerY+ty)*.5+(ty<hip-1?L(4,2):0))
  const color=side?coat:shade
  limb(sx,centerY,ex,ey,legSize,color);limb(ex,ey,tx,ty,legSize,color)
  if(side&&big)line(sx-d,centerY,ex,ey-1,hi)
  oval(tx,ty,L(1,0),L(1,0),skin)
  if(side&&a.habit&&a.habit.k>.1)tinyThing(a.habit,tx,ty,face,head,feet,d,q)
  if(tool==='sip'){
   box(tx-1,ty-L(3,2),L(4,3),L(4,3),ink);box(tx,ty-L(2,1),L(3,2),L(2,1),0x6ca7aa);p(tx+1,ty-L(3,2),ivory)
  }else if(tool==='ear'){
   if(a.localLine){
    const u=X(a.localLine.x),v=Y(a.localLine.y)+L(4,2)
    line(u,v,u-d*L(3,1),v+L(6,3),nightInk)
    line(u-d*L(3,1),v+L(6,3),tx,ty+L(3,2),nightInk)
   }
   line(tx,ty-L(3,2),tx+d,ty+L(3,2),ink);p(tx+1,ty,skin)
  }else if(tool==='lens'){
   box(tx-L(2,1),ty-3,L(6,4),3,ink);p(tx+1,ty-2,light)
  }else if(tool==='paper'){
   box(tx-2,ty-3,L(6,4),4,ink);box(tx-2,ty-3,L(5,3),3,ivory);p(tx,ty-2,red)
  }else if(tool==='box'){
   box(tx-3,ty-4,7,5,ink);box(tx-2,ty-3,5,3,0xb56a3e);box(tx-2,ty-3,4,1,light)
  }else if(tool==='tool')line(tx,ty-1,tx+d*2,ty+1,ivory)
 }
 sleeve(-1)
 const hem=cloth==='裙'?L(6,3):cloth==='围'||cloth==='长'?L(3,2):0
 poly(ink,cx-wide,centerY,cx,centerY-3,cx+wide,centerY-1,x+wide,hip+hem,x-wide,hip+hem)
 poly(shade,cx-wide+1,centerY,cx,centerY-2,cx+wide-1,centerY,x+wide-1,hip+hem-1,x-wide+1,hip+hem-1)
 poly(coat,cx-wide+2,centerY,cx+wide-1,centerY,x+wide-1,hip+hem-1,x-L(2,1),hip+hem-1)
 line(cx-wide+1,centerY,cx+1,centerY-2,hi)
 if(cloth==='围')box(D(-1),centerY+2,L(4,2),max(1,hip+hem-centerY-3),accent)
 else if(cloth==='背'||cloth==='带')line(cx-wide+1,centerY,x+wide-2,hip,accent)
 else box(x-2,hip-2,L(5,4),1,shade)
 if(big){box(x+1,centerY+3,2,1,hi);p(x+1,centerY+5,accent)}
 box(cx-2,centerY-1,L(6,4),1,accent)
 if(big){
  circle(0,-1,4,5,ink);circle(-1,-1,4,4,hair)
  B(-2,-2,5,5,tint(skin,.18));B(-1,-1,5,4,skin);B(3,0,2,2,skin)
  B(-4,-3,6,2,hair);B(-4,-2,3,3,hair)
  dot(-2,1,skin);dot(-2,2,0xffbe65);B(-2,-5,4,1,lit(hair,.35))
  if(style==='尾'||style==='髻'||style==='卷'){
   circle(-4,style==='髻'?-4:0,2,2,ink);circle(-4,style==='髻'?-5:-1,2,2,hair)
   if(style!=='髻')B(-6,0,3,5,hair)
   B(-5,-3,3,1,accent)
  }
  if(style==='稀')B(-2,-4,5,3,skin)
  if(hat){
   const col=i===2?0x233249:style==='白'?ivory:accent
   B(-5,-5,10,3,ink);B(-4,-5,8,2,col);B(-5,-3,11,1,col);B(-3,-5,5,1,lit(col,.6));dot(2,-4,light)
  }
  if(look){B(-3,-1,6,4,skin);dot(-2,0,ink)}
  dot(look?1:2,0,ink)
  if(feature==='胡'||feature==='须')B(-1,3,5,1,hair)
  if(feature==='镜')B(1,-1,4,1,nightInk)
  if(a.speaks&&wave>.2)dot(3,2,red)
 }else{
  circle(0,0,3,3,ink);B(-2,-2,5,4,hair);B(-1,-1,4,3,skin)
  B(-2,-2,4,1,hair);B(-2,-3,3,1,lit(hair,.26));dot(2,0,ink)
  if(hat){B(-3,-2,7,1,i===2?0x343947:accent);B(-2,-3,5,1,accent)}
  if(style==='髻'||style==='尾')circle(-3,style==='髻'?-3:-1,1,1,hair)
  if(feature==='胡')B(0,2,3,1,hair)
 }
 sleeve(1)
 if(a.errand){
  let u=x+L(6,4)*d,v=hip+1
  const item=a.errand.thing||0,col=[0xe9b535,0xf53e2a,0x3751b6,0xb23939,0x366cbc][item]||light
  box(u-3,v-6,7,6,ink);box(u-2,v-5,5,4,col);box(u-1,v-5,3,1,ivory)
 }
}


function pocketPhone(q){
 const {X,Y,L,c,frame,light,red}=q
 const [kind,k,y1]=housings[c],[low,paint,hot]=lineColours[k],off=q.s.cast[0]?.localLine?.off
 const [u,v]=callPost[c],x=X(u),y=Y(v),d=u<125?-1:1
 const r=L(4,3),z=L(5,3)
 if(kind==='棚'||kind==='岗'){
  let base=Y(y1)
  box(x-1,y,3,base-y,ink);box(x,y,1,base-y,0x90766a)
  box(x-L(3,2),base,L(7,5),1,ink);p(x,base-1,hot)
  if(kind==='棚'){box(x-r-1,y-z-1,2*r+3,2,ink);box(x-r,y-z-1,2*r,1,hot)}
 }
 if(kind==='台'){
  if(!off){box(x-r-1,y-z+1,r*2+3,2,ink);box(x-r,y-z+1,r*2+1,1,paint)}
  box(x-r,y-z+2,2*r+1,2*z-2,ink)
  box(x-r+1,y-z+3,2*r-1,2*z-4,paint)
  box(x-r-1,y+z,2*r+3,1,low)
 }else{
  frame(x-r,y-z,r*2+1,z*2+1,paint,low)
  if(!off){box(x-d*(r-1)-1,y-z+2,2,z*2-3,ink);p(x-d*r,y-1,hot)}
 }
 oval(x,y,L(2,1),L(2,1),ink)
 if(q.big)oval(x,y,1,1,0xcf7951)
 p(x,y,light)
}
function pocketProof(q,o){
 if(o.model)return o.model.print(q,o)
 const {X,Y,L,c,frame,light,red,ivory,shine,plank,big,disc}=q,{sprite:k}=o
 if(!k)return
 const x=X(o.x),y=Y(o.y),u=L(5,4),z=L(8,5)
 if(k==='卷'||k==='盘'||k==='钟'){
  disc(x,y-floor(z/2),L(4,3),1,k==='钟'?ivory:0xa06f60,3)
  p(x,y-1,red)
 }else if(k==='灯'||k==='瓶'||k==='花'||k==='线'){
  box(x-2,y-z+2,5,z-2,ink);box(x-1,y-z+3,3,z-3,k==='灯'?0xffd25b:red);box(x-2,y-3,4,1,light)
  oval(x,y-z+1,2,1,k==='花'?0xff5645:ivory)
 }else if(k==='钥'||k==='针'||k==='钳'||k==='铁'){
  line(x-u,y,x+u-1,y-z+2,ink);line(x-u,y-1,x+u-1,y-z+1,light)
  oval(x-u+1,y-2,1,1,ink);p(x-u+1,y-2,shine);p(x+u-1,y-z+2,red)
 }else if(k==='碗'||k==='面'){
  oval(x,y-2,u,2,ink);oval(x,y-3,u-1,1,ivory);box(x-2,y-3,4,1,shine);p(x-1,y-4,red)
 }else if(k==='箱'||k==='盒'){
  frame(x-u,y-z,u*2,z+1,k==='箱'?0x3d689c:plank)
  box(x-u+1,y-z+2,u*2-2,1,ivory);p(x,y-z+2,red)
 }else if(k==='衣'){
  box(x-u+1,y-z+1,u*2-1,2,red);box(x-2,y-z,5,z,red);box(x-1,y-z,2,1,light)
 }else{
  const sheet=['信','报','票','图','书'].includes(k),a=sheet?u:u-1
  frame(x-a,y-z,a*2,z+1,sheet?ivory:0xc78862)
  box(x-a+1,y-z+1,2*a-3,1,k==='照'?0x513d54:red)
  p(x,y-2,k==='信'?red:plank)
 }
}
function insetView(c,d,m,big){
 board=frame
 let s=probe(c,d,m),q=pocketLens(s,big)
 windowTo(0,0,q.w,q.h)
 const shade=shutterAt(c,d,m)
 if(shade&&!shade.pass){tinyShade(shade,q.w,q.h);windowTo();return frame}
 if(c===0){s.home=camera.state(s.t,d);if(s.away)s.home={...s.home,lie:0,fire:false,tv:false,echo:false,flash:false}}
 const result=g.decisions[c+1]
 s.response=result&&result.at<=timeVal(d,m)?result.pick:-1
 q.woodFloor()
 const front=insetPlaces[c](q)
 afterAt(q,false)
 pocketPhone(q)
 const items=propsFor(c,d,m,s.facts)
 for(const o of items)if(o.model?.behind)pocketProof(q,o)
 for(const a of s.cast.slice().sort((a,b)=>a.y-b.y))pocketPerson(q,a)
 if(front)front()
 afterAt(q,true)
 if(c===0&&!s.away&&(s.home.echo||s.home.flash))oval(q.X(s.home.flash?128:95),q.Y(s.home.flash?85:40),q.L(2,1),q.L(2,1),q.light)
 q.bulbs()
 for(const o of items)if(!o.model?.behind)pocketProof(q,o)
 const bearer=s.cast.find(v=>v.i===4&&v.post==='carry')
 if(bearer&&!items.some(v=>v.held)){
  const [x,y]=floorThings.inHand(bearer)
  floorThings.mini(q,{x,y,model:{shape:m>=565?'封':'冷',color:0xbad0df}})
 }
 if(!['editor','extra'].includes(g.mode)){
  let a=passerAt(c,d,m)
  if(a)pocketPerson(q,a)
 }
 windowTo()
 return frame
}
