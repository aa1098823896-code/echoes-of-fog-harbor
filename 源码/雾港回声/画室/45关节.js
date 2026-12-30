// 手腕由道具或摆臂给定。肘点取两节骨段的相交点，向身体外侧弯。
// 走路保持摆幅，伸手时限制过伸。电话另有带碰撞点的动作线。
function jointOf(a,sign,sx,sy,ex,ey,hx,hy){
 const {i,dir:d,post:k}=a
 const length=clamp(10.6,heights[i]*.166,12.4)
 let u=hx-sx,v=hy-sy,travel=hypot(u,v)||1,dist=min(travel,length*2+.2)
 if(dist<travel){hx=R(sx+u*dist/travel);hy=R(sy+v*dist/travel);u=hx-sx;v=hy-sy;travel=hypot(u,v)||1}
 const side=(k==='stretch'||k==='dance'||k==='photo'&&a.wave)&&sign===-1?-d:d
 let bend=sqrt(max(.55,length*length-travel*travel*.25))
 // 近正面举杯或掌心贴近胸口时，上臂有一部分朝画面前方。
 if(travel<6)bend*=.77
 if(k==='walk'||k==='wire'||k==='enter'||k==='leave')bend*=.6
 if(!a.wire&&(a.turn||a.lookAngle===0||a.peek))bend*=.23
 let tx=sx+u*.5-side*v*bend/travel,ty=sy+v*.5+side*u*bend/travel
 if(hypot(u,v)<2.5){tx=sx+d*4;ty=sy+9}
 // 旧动作里有意向下收的肘；优先保留这些轻微差异。
 const mixIn=a.walk?.2:.12
 let xx=R(lerp(tx,ex,mixIn)),yy=R(lerp(ty,ey,mixIn))
 if(hypot(xx-sx,yy-sy)>13||hypot(xx-hx,yy-hy)>13){xx=R(tx);yy=R(ty)}
 return [xx,yy,hx,hy]
}
function setWrists(a,sign,cx,cy,sx,sy){
 const t=a.t,s=sin(t*2.9),c=a.person,k=a.post,d=a.dir
 const end=(x,y)=>[sx+d*4,sy+11,R(x),R(y)]
 if(c===41&&k==='type'){
  const beat=typeBeat(a.elapsed||0),n=beat.at<0?0:(beat.at*7)%11,h=n%4,j=floor(n/4)
  const active=sign>0?h<2:h>=2
  let x=active?101+4*h+j*3:sign>0?103:112
  let y=active?114-4*j+beat.down:109
  if(sign>0){x=lerp(x,116-beat.travel,beat.returning);y=lerp(y,99,beat.returning)}
  return end(x,y)
 }
 if(c===41&&k==='write')return end(sign>0?163+R(3*sin(t*3)):167,106+R(1.4*s))
 if(c===34&&k==='repair')return end(sign>0?122+2*s:128,sign>0?103+1.8*s:106)
 if(c===34&&k==='tap')return end(sign>0?118+R(s*3):114,sign>0?104+2*cos(6*t):106)
 if(c===37&&k==='shovel')return end(sign>0?164+3*s:153+2*s,sign>0?97+5*sin(t*2.9+1.3):93+3*s)
 if(c===40&&k==='seat')return end(sign>0?59+R(3*s):57,100+R(s*1.3))
 if(c===24&&k==='lift')return end(sign>0?107+s*3:102,102+5*s+sign*2)
 if(k==='scope'&&c>3)return end(cx+d*(sign>0?9:13),cy-10+R(.9*s)+sign*2)
 if(k==='drink'&&c>3){
  const up=ramp(cos((t*.81+c)*1.31),.05,.85)
  if(sign<0)return end(cx+d*(4+8*(1-up)),cy+19-up*2)
  return end(cx+d*(13-3*up),cy+13-18*up)
 }
 if(c===45&&k==='hush'&&sign>0)return end(cx-9,cy-5)
}
function fingers(a,sx,sy,x,y,sign,skin){
 const d=a.dir,k=a.post
 if(k==='type'){
  for(let i=0;i<3;i++){let u=x+i*d;box(u,y,1,i===1?4:3,i===2?mix(skin,0xa15839,.56):skin);p(u,y+3,0x9a4c3a)}
 }else if(!a.walk&&k!=='wire'&&k!=='call'){
  const tx=R(x+Math.sign(x-sx)*2),ty=R(y+Math.sign(y-sy)*2)
  p(x-d,y+1,mix(skin,0xa14b44,.4));box(tx-1,ty-1,2,2,skin)
  if(sign>0)p(x+d,y-1,0xffdd9b)
 }
}
function byHand(a){
 if(a.habit?.c===15&&a.joints&&!a.wire){leverAt(148,129,2,sin(4)*.72,[...a.joints.arms[1].slice(4),a.habit.k]);return}
 if(!a?.joints||a.walk||a.turn||a.blend<.52||a.wire)return
 const {i,person:c,post:k,t,dir:d}=a
 const [coat,shade,hi,pants,accent,hair,skin]=suits[i]
 const [, ,ex,ey,x,y]=a.joints.arms[1]
 if(k==='type'&&c===41){
  for(let j=0;j<2;j++){
   const [,,u,v,h,l]=a.joints.arms[j]
   let tx=R(lerp(u,h,.55)),ty=R(lerp(v,l,.55))
   heavy(tx,ty,h,l,3,ink);heavy(tx,ty,h,l,2,j?coat:shade)
   oval(h,l,3,3,ink);oval(h,l,2,2,skin)
   fingers(a,tx,ty,h,l,j?1:-1,skin)
  }
 }else if(c===41&&k==='write'){
  poly(ink,154,106,169,101,177,114,160,118);poly(0xffdc98,155,107,169,102,175,113,160,117)
  for(let j=0;j<3;j++)line(161,108+3*j,169-j,106+3*j,0x92433d)
  line(x+5,y-5,x-3,y+4,0x331829);oval(x,y,2,2,skin);p(x+1,y-2,0xffeab4)
 }else if(k==='scope'&&c>3){
  const [u,v]=a.joints.face,z=u+11*d
  for(let j of [0,1]){
   let h=v-2+j*4
   heavy(u+d*5,h,u+d*15,h,2,ink);line(u+d*5,h-2,z,h-2,shade);line(z,h-1,z,h+2,copper)
   box(u+d*15-1,h-2,3,4,0x181435);line(u+d*16,h-1,u+d*16,h+1,0x91c3d5)
  }
  oval(x,y,2,2,skin);p(x,y-1,cream)
 }else if(c===34&&k==='repair'){
  let end=R(109+2*cos(t*2.9))
  line(ex,ey,x,y,hi);heavy(x-3,y+2,x+4,y-3,1,0x492035)
  oval(x,y,2,2,skin);line(x-3,y+2,x-6,end,0xd5ab82)
  if(end>=110){p(x-6,end,0xffc342);p(x-5,end-2,cream)}
 }else if(c===37&&k==='shovel'){
  const [u,v]=a.joints.arms[0].slice(-2)
  heavy(u-3,v-3,x+7,y+5,1,ink);line(u-3,v-4,x+7,y+4,0xf1ba6c)
  oval(x+7,y+6,6,3,ink);oval(x+7,y+5,6,2,copper)
  oval(x+7,y+4,5,2,putty)
  for(let j of [0,1,2])p(x+5+j*2,y+3+j%2,cream)
  oval(x,y,2,2,skin);p(x,y-1,putty)
 }else if(c===40&&k==='seat'){
  poly(ink,45,98,64,95,70,103,52,105);poly(putty,47,98,63,96,68,102,52,104)
  line(54,102,62,101,wood);line(56,100,63,99,0xa04429)
  line(x+3,y-6,x-3,y+2,ink);oval(x,y,2,2,skin)
 }
}

// 双脚在同一站位的左右关系始终相同。整段使用偶数步，第一只支撑脚在起点前五格，
// 最后那只踩在终点后五格。中间只移动摆动脚，避免奇数步停下瞬间交换双鞋。
function strideAt(a,b,t){
 const dx=b.x-a.x,d=dx<0?-1:1,distance=abs(dx)
 const n=2*max(1,Math.ceil((distance-2)/22))
 const u=sat((t-a.b)/max(.00001,b.a-a.b)),alpha=min(.2,.53/n)
 const f=(u<alpha?u*u/(2*alpha):u>1-alpha?1-alpha-(1-u)**2/(2*alpha):u-alpha*.5)/(1-alpha)
 const phase=clamp(0,f*n,n-.000001),k=floor(phase),s=phase-k
 function anchor(j){
  if(j===0)return a.x-d*5
  if(j===n+1)return b.x+d*5
  return R(lerp(a.x+5*d,b.x-5*d,(j-1)/(n-1)))
 }
 const first=anchor(k),plant=anchor(k+1),end=anchor(k+2),lens=sat(abs(end-first)/18)
 const other=[R(lerp(first,end,ease(s))),R((3+lens*2)*sin(PI*s)*min(1,distance/7))]
 const contacts=k%2===(d>0?1:0)?[[plant,0],other]:[other,[plant,0]]
 return {x:R(a.x+dx*f),contacts,step:phase*.5,stride:cos(phase*PI)*lens*ramp(phase,0,.45)*ramp(phase,n,n-.45),bob:-R(1.4*sin(s*PI)*lens),f}
}
