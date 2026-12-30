// 现场角色共用骨架。以落脚处为基准，手掌和道具在同一格里接触。
function human(a){
 let {i,x,y,dir:d,post,t}=a
 const outfit=costumeFor(a)
 const habit=a.habit&&!a.wire?a.habit:null
 const [coat,shade,hi,pants,accent,hair,skin]=suits[i]
 const phase=t*3.4+i,S=sin(phase),Q=cos(phase*.51),down=habit?habit.look:['write','repair','read','seat','proof','tune','punch','type'].includes(post)
 const walk=a.walk,seated=post==='seat'||post==='type'&&a.person===41,stride=walk?.stride||0
 let lean=R((down?4:post==='talk'?1:0)*a.blend)
 if(post==='repair')lean=R(8*a.blend)
 if(habit)lean=habit.lean
 const lift=habit?habit.crouch-R(10*a.sit):walk?.bob||0
 const py=y-31+R(10*a.sit)+lift,cy=py-(heights[i]-49)+R(.6*sin(t*2+i))+(habit?.bow||0)+(post==='repair'?R(8*a.blend):0)
 const cx=x+d*lean,shoulder=[cx,cy+3],wide=i>5?profiles[i].wide:i===5?10:i===1?9:7
 oval(x,y+1,16,3,0x292139);oval(x,y+1,12,2,0x191a2a)
 if(seated){box(x-11,y-22,21,4,ink);box(x-10,y-21,19,2,0x94604c);box(x-6,y-20,3,19,plum);box(x-8,y-2,15,2,ink)}
 // 双腿分别落地，走动时摆脚抬高。
 for(let sign of [-1,1]){
  const foot=walk?.contacts[sign===-1?0:1]
  const ax=x+sign*3,fx=foot?foot[0]:x+R(d*10*a.sit+sign*5),fy=y-(foot?.[1]||0)
  const kx=R(lerp((ax+fx)*.5+(outfit?.side===0?0:d)*(2+(foot?.[1]||0)*.83),x+d*15+sign*3,a.sit)),ky=R(lerp((py+fy)*.5,py+2,a.sit))
  for(let r of [4,3]){
   const c=r===4?ink:sign<0?mix(pants,0x181735,.42):pants
   heavy(ax,py,kx,ky,r,c);heavy(kx,ky,fx,fy-5,r,c)
  }
  line(kx+2,ky,fx+2,fy-5,mix(pants,hi,.22))
  if(outfit){
   const shadow=mix(pants,ink,.49)
   line(kx-2,ky-1,kx+2,ky+1,shadow);line(kx-1,ky-2,kx+2,ky-1,mix(pants,hi,.24))
   shoesOf(outfit,fx,fy,kx,ky,pants,d,sign,foot?.[1]||0)
  }else{box(fx-4,fy-4,8,3,0x211929);box(fx-(d<0?7:3),fy-2,11,3,ink);box(fx-(d<0?7:3),fy-1,10,1,0x805349)}
 }
 a.joints={face:[cx+(a.turn?0:2*d),cy-10],arms:[]}
 function arm(sign){
  const center=outfit?.opening>.5&&outfit.side===0
  let delta=sign*(wide-3)
  if(outfit&&!a.wire&&!a.habit){
   let rest=-sign*R(lerp(wide-1,3,outfit.side*.5))
   if(i>5&&sign>0)delta=max(1,wide-6)
   delta=R(lerp(delta,rest,outfit.opening))
  }
  let sx=shoulder[0]+d*delta,sy=shoulder[1],ex=sx+R(3*d),ey=sy+12,hx=sx+d*5,hy=ey+9
  if(outfit?.loose){
   const opening=center?-sign*2:outfit.side===1?1-sign*2:sign>0?1:4
   hx=sx+opening*d;ex=sx+R((center?-sign:-1)*2*d)
  }
  if(post==='carry'){
   const [at,level]=floorThings.inHand(a)
   hx=at+sign*8;hy=level-3
   ex=R((hx+sx)*.5)-sign*3;ey=hy-5+R(8*ramp(cy+21-hy,0,14))
  }
  else if(walk){hx-=R(sign*stride*8);ex-=R(sign*stride*4)}
  else if(post==='scope'){
   ex=cx+10;ey=cy+9+sign*4;hx=cx+16;hy=cy-11+sign*2
  }else if(post==='punch'){
   ex=sx-8;ey=cy+13;hx=sign>0?65:63;hy=sign>0?88+R(5*max(0,sin(phase))):106
  }else if(post==='proof'||post==='type'){
   ex=sx-7;ey=cy+14;hx=cx-16-R(S*2);hy=cy+9+sign*3
  }else if(post==='tune'){
   ex=sx-8;ey=cy+13;hx=sign>0?78:82;hy=cy+12+sign*2+R(1.5*S)
  }
  else if(post==='write'||seated){ex=sx+d*5;hx=cx+d*(17+sign*2)+R(S*2);hy=cy+11+R(sign*S);ey=hy+1}
  else if(post==='repair'){hx=cx+d*(16+sign);hy=cy+13+R(S*3);ex=sx+d*4}
  else if(post==='read'){hx=x+d*(13+sign);hy=cy+6+sign*3;ey=cy+17}
  else if(post==='drink'){hx=x+d*11;hy=cy+7-R(12*ramp(Q,-.2,.8));ey=cy+14-R(8*ramp(Q,-.2,.8))}
  else if((post==='call'&&!a.wire||post==='listen')&&sign>0){ex=sx+d*8;ey=cy+8;hx=cx+d*4;hy=cy-9}
  else if(post==='flash'||post==='count'){ex=sx+d*8;ey=cy+7;hx=cx+d*17;hy=cy-4+(post==='count'?R(S*5):0)}
  else if(post==='talk'||post==='wave'){hx=sx+d*12;hy=cy+(post==='wave'?-12:6)+R(S*4);ex=sx+d*6;ey=cy+9}
  if(habit)[ex,ey,hx,hy]=habitWrist(a,sign,cx,cy,sx,sy)
  else if(i>5&&(!walk||a.errand)){const k=setWrists(a,sign,cx,cy,sx,sy)||armDetail(a,sign,cx,cy,sx,sy);if(k)[ex,ey,hx,hy]=k}
  if(!walk&&post!=='carry'){
   const f=a.blend
   ex=R(lerp(sx+(center?-sign*2:3)*d,ex,f));ey=R(lerp(sy+10,ey,f))
   hx=R(lerp(sx+(center?-sign*2:4)*d,hx,f));hy=R(lerp(sy+21,hy,f))
  }
  if(a.wire&&sign>0)[ex,ey,hx,hy]=armOnWire(a,cx,cy,sx,sy,ex,ey,hx,hy)
  else if(i>5||habit)[ex,ey,hx,hy]=jointOf(a,sign,sx,sy,ex,ey,hx,hy)
  for(let r of [4,3]){
   const col=r===4?ink:sign<0?square?mix(coat,shade,.38):shade:coat
   heavy(sx,sy,ex,ey,r,col);heavy(ex,ey,hx,hy,r-1,col)
  }
  if(outfit)sleeveOf(a,sign,sx,sy,ex,ey,hx,hy,outfit)
  else line(sx+1,sy,ex+1,ey-2,sign===1?hi:coat)
  oval(hx,hy,3,3,ink);oval(hx,hy,2,2,i===2?accent:skin);p(hx+1,hy-1,0xffde92)
  if(i>5)fingers(a,ex,ey,hx,hy,sign,skin)
  a.joints.arms.push([sx,sy,ex,ey,hx,hy])
  return [hx,hy]
 }

 const square=outfit?.opening>.32&&outfit.side===0
 if(!square)arm(-1)
 box(cx-3,cy-7,7,10,0x9a493b)
 for(let border of [1,0]){
  let w=wide+border
  poly(border?ink:coat,cx-w,cy,cx-4,cy-2,cx+5,cy-2,cx+w,cy+2,x+w-1,py+2,x-w+1,py+2)
 }
 poly(shade,cx-wide,cy,cx-3,cy+1,x-1,py,x-wide+1,py)
 line(cx+wide-2,cy+1,x+wide-3,py-1,hi)
 line(cx+d*3,cy+1,x+d*3,py,shade)
 for(let j=cy+5;j<py;j+=5)box(cx+2*d,j,2,1,hi)
 box(x-wide+1,py-2,wide*2-2,3,i===4?shade:mix(shade,ink,.3))
 if(outfit)tailored(a,cx,cy,py,wide,outfit)
 else if(i===1||i===2){
  poly(accent,cx-6,cy-3,cx+5,cy-3,cx+6,cy,cx+2,cy+5,cx-5,cy)
  path(hi,cx-6,cy-2,cx+1,cy,cx+5,cy-2)
  if(i===1){box(x-5,py-7,5,3,0x39597b);box(x-5,py-7,5,1,0x85b6ba)}
 }
 if(!outfit&&(i===3||i===4)){
  let back=0x482738
  line(cx-5*d,cy-1,x+6*d,py,back);line(cx-4*d,cy-1,x+7*d,py,accent)
  if(i===4){box(x-8,py-4,12,9,ink);box(x-7,py-3,10,7,0xa14531);box(x-7,py-3,10,2,0xec8147)}
  if(i===3){box(x-6,py-10,14,14,0x2b5557);box(x-6,py-7,14,1,accent);box(x+1,py-4,5,4,0x38706a)}
 }
 if(i===5){
  poly(0xf1e9c4,cx-5,cy,cx+6,cy,x+3*d,py-4)
  line(cx,cy+2,x+2*d,py-4,accent);box(cx-1,cy+1,3,3,accent)
 }
 if(!outfit&&i>5)coatDetail(a,cx,cy,py,wide)
 if(square)arm(-1)
 const speaking=!!(a.speaks?sin(t*12)>.2:habit?habit.c===41&&habit.u>4&&habit.u<8:post==='talk'&&S>.3)
 if(i!==4&&i!==5&&post!=='photo')atWorkHead(a,cx,cy-10,down&&(habit||a.blend>.44),speaking,habit?.eyes)
 else if(a.turn)turnFace(i,cx,cy-10)
 else faceActor(i,cx+2*d,cy-10,d,t,speaking,down&&a.blend>.44)
 const [hx,hy]=arm(1);if(i>5)handDetail(a,hx,hy)
 if(habit)personalThings(a,cx,cy)
 if(post==='write'){
  if(i!==2){
   poly(ink,hx-9,hy+1,hx+6,hy-2,hx+12,hy+9,hx-4,hy+12)
   poly(0xf3c993,hx-8,hy+2,hx+5,hy-1,hx+10,hy+8,hx-3,hy+11)
   line(hx,hy+6,hx+6,hy+5,0x845352)
  }
  line(hx-2*d,hy-4,hx+3*d,hy+3,0xffd889)
 }
 if(post==='type'&&i<6){
  box(hx-5,hy-2,6,5,ink);box(hx-4,hy-2,3,3,0xbba08a)
  line(hx-3,hy-1,hx-3,hy+1,0x442736)
 }
 if(post==='proof'){box(hx-7,hy-4,10,9,0xdab377);box(hx-6,hy,8,1,0x714343)}
 if(post==='repair'&&i===1){line(hx-10,hy-4,hx+2,hy+3,0xe3e5b5);box(hx-1,hy,5,3,0xe24526)}
 if(post==='repair'&&i===2){line(hx,hy-1,hx+4,hy+7,0xa7d2c7);oval(hx+4,hy+7,2,2,ink);p(hx+4,hy+7,0xd5f2a8)}
 if(post==='flash'){
  box(hx-2,hy-4,9,4,0x181622);box(hx+5,hy-5,4,6,0x9c7141);box(hx+8,hy-4,2,4,0xffdc85)
 }
 if(post==='read'){poly(0xf9dca8,hx+d*2,hy-10,hx+d*10,hy-8,hx+d*8,hy+4,hx,hy+4);line(hx+3*d,hy-5,hx+8*d,hy-4,0x885058)}
 if(post==='drink'){
  box(hx-3,hy-4,7,6,a.chip?0x247c76:0xbb5a31);box(hx-3,hy-5,7,2,0xffe8a1)
  box(hx+1,hy-3,2,3,a.chip?0x70cab2:0xee8a3c)
  if(a.chip){p(hx-2,hy-5,0x463434);box(hx-1,hy-4,3,1,0x653535)}
 }
 if(!a.wire&&!a.localLine&&(post==='call'||post==='listen')){box(hx-2,hy-5,4,10,ink);box(hx-1,hy-4,1,8,0x6b7883)}
 if(post==='carry'){
  const [at,level]=floorThings.inHand(a)
  floorThings.parcel(at,level,a.t>=sceneTime(565))
  box(at-10,level-3,4,2,skin);box(at+6,level-3,4,2,skin)
 }
 if(i===5)box(hx-3,hy+1,2,2,cream)
}
