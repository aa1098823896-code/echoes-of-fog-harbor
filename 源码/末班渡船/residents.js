// 角色的鞋、外套、头饰、发型、眼镜和站姿使用实际格数。身高含头发约 64 至 76 格。
const suits=[
 [0xf2a74a,0xbc6543,0xffce72,0x2d5960,0x743436,0x321c26,0xf6b16d],
 [0x397284,0x244263,0x6eaaad,0x313352,0xe38641,0xcac3a2,0xd9905a],
 [0xd34e39,0x872a30,0xf2854c,0x323754,0x52c3b4,0x212338,0xe69b5c],
 [0x558c6e,0x255459,0xa0c389,0x49364d,0xeebe79,0x502735,0xffbd88],
 [0xe5af44,0xb96929,0xffdf72,0x2a576b,0x427788,0x3a2833,0xdc8655],
 [0x696588,0x383753,0x9a94a6,0x32304a,0xa93838,0x332938,0xf3b47d]]
const heights=[66,70,69,65,63,73]
const colorSkin=(i,k)=>mix(suits[i][6],k>0?0xffefa8:0x862f37,abs(k))
const drawTag=(x,y,s,c)=>{for(let ch of s){let q=glyph(ch);for(let j=0;j<q.pts.length;j+=2)p(x+q.pts[j],y+q.pts[j+1],c);x+=q.w}}
function border(x,y,w,h,c){box(x,y,w,1,c);box(x,y+h-1,w,1,c);box(x,y,1,h,c);box(x+w-1,y,1,h,c)}
function heavy(x,y,u,v,r,c){
 const n=max(1,abs(x-u),abs(y-v))
 for(let j=0;j<=n;j++)oval(lerp(x,u,j/n),lerp(y,v,j/n),r,r,c)
}
function faceActor(i,x,y,dir,tm,mouth=false,down=false){
 const [coat,shade,hi,trouser,accent,hair,skin]=suits[i],s=colorSkin(i,-.6),lit=colorSkin(i,.56)
 const blink=mod(tm+i*.83,3.77)<.12,dy=down?2:0
 const B=(u,v,w,h,c)=>box(x+dir*u-(dir<0?w-1:0),y+v,w,h,c)
 const O=(u,v,w,h,c)=>oval(x+dir*u,y+v,w,h,c)
 const L=(u,v,k,l,c)=>line(x+dir*u,y+v,x+dir*k,y+l,c)
 O(-1,-1,7,8,ink);O(-1,-2,6,7,hair)
 O(1,0,6,7,s);O(2,0,5,6,skin)
 B(5,dy-3,2,5,lit);B(2,4,4,3,skin);B(6,dy+1,3,2,s);B(6,dy,2,2,lit)
 // 鼻梁、耳朵和碰到光的鬓发
 B(-6,-5,5,9,hair);O(-1,1,1,2,s);B(-2,0,2,2,skin);B(-3,-4,3,4,hair)
 B(2,dy-3,4,1,ink);B(4,dy-1,2,blink?1:2,ink)
 if(!blink)B(3,dy-1,1,1,0xffffce)
 B(2,dy+2,3,1,colorSkin(i,-.23))
 B(4,dy+4,3,mouth?2:1,mouth?0x522037:0x892e2d)
 B(3,6,2,1,lit)
 if(i===1){
  // 守塔人的绒帽和海盐色短须
  O(-2,-7,7,5,0x20243b);O(-2,-8,6,4,0x934132)
  B(-9,-8,16,4,ink);B(-8,-7,15,3,0xcf5440)
  for(let j=-7;j<7;j+=3)B(j,-7,1,2,0xf18b45)
  B(-5,-9,5,1,0xf59b56);B(0,-4,2,4,0xeee2bd)
  B(-1,2,4,5,0xc2bb9e);B(2,5,4,3,0xded4aa);B(2,3,5,1,0xffe0ab)
  B(4,6,2,1,0xffefd1);B(3,-2,3,1,0xf4e4ad)
 }else if(i===2){
  O(-7,-1,3,4,hair);O(-8,4,2,5,ink);L(-8,8,-5,12,hair)
  B(-9,-1,4,2,accent);B(-7,-7,15,3,ink)
  O(-3,-8,6,3,0x18233a);B(-7,-9,13,4,0x2d476b)
  B(-7,-7,14,1,0x75b4b5);B(4,-5,6,1,0x16223b);B(3,-9,2,2,0xffda72)
  B(-1,3,1,2,0xffcc60)
 }else if(i===3){
  O(-4,-6,6,5,hair);O(-7,-1,4,6,0x462336)
  B(-9,2,7,4,hair);B(-2,-6,8,2,hair);L(-4,-9,3,-7,0xb64b37)
  B(-9,-4,2,3,0xa64839);B(-7,-5,4,1,0xffceb0)
  B(1,dy-2,7,1,0x322439);B(2,dy+1,5,1,0x322439)
  B(1,dy-1,1,3,0x322439);B(7,dy-1,1,2,ink);B(2,dy-1,1,1,0xeeeece)
 }else if(i===4){
  O(-1,-7,7,5,0x7d482e);O(-1,-8,6,4,0xffb329)
  B(-8,-7,16,3,0xf4a327);B(3,-6,8,2,0xffcb5e)
  B(-4,-11,4,1,0xffea84);B(-3,-4,4,2,hair);B(-3,-2,2,2,hair)
  B(-8,-6,2,3,0x643d2c);B(3,-9,2,2,0xd8462e)
 }else if(i===5){
  B(-7,-6,12,3,hair);L(-6,-4,-1,-7,0xa5957f);B(-4,-4,3,4,0xb3aba0)
  L(-6,-7,5,-9,hair);B(-2,-9,7,2,hair)
  B(1,dy-2,7,2,0x332034);B(3,dy-1,2,1,0x967374);B(3,dy+3,4,1,0x583330)
  B(1,7,5,1,0xe79861)
 }else{
  O(-5,-8,4,4,hair);B(-7,-6,6,1,0xe33531)
  B(-5,-4,3,2,hair);B(-2,-6,6,2,hair);B(-1,4,1,2,0xffdc85)
 }
}

function human(a){
 let {i,x,y,dir:d,post,t}=a
 const [coat,shade,hi,pants,accent,hair,skin]=suits[i]
 const phase=t*3.4+i,S=sin(phase),Q=cos(phase*.51),down=['write','repair','read','seat','proof','tune','punch','type'].includes(post)
 const walk=a.walk,seated=post==='seat',stride=walk?.stride||0
 let lean=R((down?4:post==='talk'?1:0)*a.blend)
 if(post==='repair')lean=R(8*a.blend)
 const lift=walk?.bob||0
 const py=y-31+R(10*a.sit)+lift,cy=py-(heights[i]-49)+R(.6*sin(t*2+i))+(post==='repair'?R(8*a.blend):0)
 const cx=x+d*lean,shoulder=[cx,cy+3],wide=i===5?10:i===1?9:7
 oval(x,y+1,16,3,0x292139);oval(x,y+1,12,2,0x191a2a)
 if(seated){box(x-11,y-22,21,4,ink);box(x-10,y-21,19,2,0x94604c);box(x-6,y-20,3,19,plum);box(x-8,y-2,15,2,ink)}
 // 双腿分别落地，走动时摆脚抬高。
 for(let sign of [-1,1]){
  const foot=walk?.contacts[sign===-1?0:1]
  const ax=x+sign*3,fx=foot?foot[0]:x+R(d*10*a.sit+sign*5),fy=y-(foot?.[1]||0)
  const kx=R(lerp((ax+fx)*.5+d*(2+(foot?.[1]||0)*.83),x+d*15+sign*3,a.sit)),ky=R(lerp((py+fy)*.5,py+2,a.sit))
  for(let r of [4,3]){
   const c=r===4?ink:sign<0?mix(pants,0x181735,.42):pants
   heavy(ax,py,kx,ky,r,c);heavy(kx,ky,fx,fy-5,r,c)
  }
  line(kx+2,ky,fx+2,fy-5,mix(pants,hi,.22));box(fx-4,fy-4,8,3,0x211929)
  box(fx-(d<0?7:3),fy-2,11,3,ink);box(fx-(d<0?7:3),fy-1,10,1,0x805349)
  if(i===2||i===1)box(fx-4,fy-12,8,2,accent)
 }
 function arm(sign){
  let sx=shoulder[0]+sign*d*(wide-3),sy=shoulder[1],ex=sx+R(3*d),ey=sy+12,hx=sx+d*5,hy=ey+9
  if(post==='carry'){hx=x+d*12+sign*6;hy=cy+21;ex=sx+d*6}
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
  else if(post==='call'||post==='listen'){if(sign>0){ex=sx+d*8;ey=cy+8;hx=cx+d*4;hy=cy-9}}
  else if(post==='flash'||post==='count'){ex=sx+d*8;ey=cy+7;hx=cx+d*17;hy=cy-4+(post==='count'?R(S*5):0)}
  else if(post==='talk'||post==='wave'){hx=sx+d*12;hy=cy+(post==='wave'?-12:6)+R(S*4);ex=sx+d*6;ey=cy+9}
  if(!walk&&post!=='carry'){
   const f=a.blend
   ex=R(lerp(sx+d*3,ex,f));ey=R(lerp(sy+10,ey,f))
   hx=R(lerp(sx+d*4,hx,f));hy=R(lerp(sy+21,hy,f))
  }
  for(let r of [4,3]){
   const col=r===4?ink:sign<0?shade:coat
   heavy(sx,sy,ex,ey,r,col);heavy(ex,ey,hx,hy,r-1,col)
  }
  line(sx+1,sy,ex+1,ey-2,sign===1?hi:coat)
  oval(hx,hy,3,3,ink);oval(hx,hy,2,2,i===2?accent:skin);p(hx+1,hy-1,0xffde92)
  return [hx,hy]
 }

 arm(-1)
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
 if(i===1||i===2){
  poly(accent,cx-6,cy-3,cx+5,cy-3,cx+6,cy,cx+2,cy+5,cx-5,cy)
  path(hi,cx-6,cy-2,cx+1,cy,cx+5,cy-2)
  if(i===1){box(x-5,py-7,5,3,0x39597b);box(x-5,py-7,5,1,0x85b6ba)}
 }
 if(i===3||i===4){
  let back=0x482738
  line(cx-5*d,cy-1,x+6*d,py,back);line(cx-4*d,cy-1,x+7*d,py,accent)
  if(i===4){box(x-8,py-4,12,9,ink);box(x-7,py-3,10,7,0xa14531);box(x-7,py-3,10,2,0xec8147)}
  if(i===3){box(x-6,py-10,14,14,0x2b5557);box(x-6,py-7,14,1,accent);box(x+1,py-4,5,4,0x38706a)}
 }
 if(i===5){
  poly(0xf1e9c4,cx-5,cy,cx+6,cy,x+3*d,py-4)
  line(cx,cy+2,x+2*d,py-4,accent);box(cx-1,cy+1,3,3,accent)
 }
 if(a.turn)turnFace(i,cx,cy-10)
 else faceActor(i,cx+2*d,cy-10,d,t,a.speaks?sin(t*12)>.2:post==='talk'&&S>.3,down&&a.blend>.44)
 const [hx,hy]=arm(1)
 if(post==='write'){
  if(i!==2){
   poly(ink,hx-9,hy+1,hx+6,hy-2,hx+12,hy+9,hx-4,hy+12)
   poly(0xf3c993,hx-8,hy+2,hx+5,hy-1,hx+10,hy+8,hx-3,hy+11)
   line(hx,hy+6,hx+6,hy+5,0x845352)
  }
  line(hx-2*d,hy-4,hx+3*d,hy+3,0xffd889)
 }
 if(post==='type'){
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
 if(post==='call'||post==='listen'){box(hx-2,hy-5,4,10,ink);box(hx-1,hy-4,1,8,0x6b7883)}
 if(post==='carry'){
  const shift=d===1&&walk?R(lerp(-9,9,ramp(walk.f,.16,.33))):9*d
  cooler(x+shift,cy+9)
  box(x+shift-10,cy+21,4,2,skin);box(x+shift+6,cy+21,4,2,skin)
 }
 if(i===5)box(hx-3,hy+1,2,2,cream)
}
function facePort(i){
 board=frame;windowTo(0,0,66,76);seed=302+i
 const [coat,shade,hi,pants,accent,hair,skin]=suits[i],s=colorSkin(i,-.52),lit=colorSkin(i,.57)
 for(let j=0;j<76;j++)box(0,j,66,1,mix(0x3b5f70,0xe7bd83,j/80))
 for(let j=0;j<150;j++){let x=ri(0,64),y=ri(0,73);glaze(x,y,cream,.2)}
 oval(33,32,21,23,ink);oval(33,32,20,22,hair)
 poly(ink,0,76,8,62,25,56,26,47,40,47,41,55,57,62,66,76)
 poly(coat,1,76,9,63,28,55,39,55,55,62,64,76)
 poly(hi,40,57,55,62,62,75,42,71)
 box(26,48,14,13,s)
 poly(accent,20,57,34,62,43,56,51,60,35,69,16,60)
 if(i===5){poly(0xf2ddbc,20,57,33,62,45,57,31,76);box(31,63,3,13,accent)}
 poly(s,16,27,43,21,48,36,44,50,32,56,23,54,15,43)
 poly(skin,17,27,40,22,42,42,36,51,26,54,16,44)
 poly(lit,17,28,25,27,23,42,18,45,16,39)
 oval(44,38,4,5,skin);oval(44,39,2,3,s)
 for(let x of [17,30]){
  box(x,32,7,2,i===1?0xd2c497:hair);box(x,36,6,3,0xffe9c4)
  box(x+1,36,3,4,ink);box(x+1,36,1,1,cream)
  box(x,35,7,1,ink);box(x+1,41,6,2,mix(skin,0xe34b41,.45))
 }
 path(s,25,38,23,44,26,44);box(24,48,8,1,0x702d32);box(26,50,5,1,lit)
 if(i===1){
  poly(0xcdc7a6,14,39,20,45,26,43,33,45,42,38,45,44,40,53,30,60,19,54)
  box(23,48,10,2,0x683632);box(20,51,12,2,0xf3db9e)
  oval(32,19,21,15,0xad3932);box(8,18,48,10,ink);box(9,19,46,8,0xd74937)
  for(let j=12;j<52;j+=4)box(j,20,2,6,0xf0864d)
 }else if(i===3){
  oval(45,20,15,16,hair);oval(39,19,16,9,hair);oval(24,20,16,9,hair)
  box(46,27,11,22,hair);box(49,18,5,3,0xeab074)
  border(14,33,11,9,ink);border(28,33,12,9,ink);box(24,35,5,1,ink);box(39,35,6,1,ink)
 }else if(i===5){
  poly(hair,12,26,9,15,15,9,49,11,55,28,42,36,36,19,27,24)
  path(0xcdaf97,39,17,45,23,45,31);path(0xb5978c,43,17,49,22,47,32)
  box(14,34,28,3,ink);box(20,35,6,1,0xab8c72);box(25,46,10,2,0x73322d)
 }else{
  let c=i===2?0x22405d:0xf5ac2e
  oval(33,17,22,14,c);box(4,22,51,6,ink);box(4,21,49,4,c);box(14,18,39,2,hi)
  box(24,9,8,8,i===2?0xffd275:0xc84233);box(26,11,4,4,accent)
  box(43,26,8,10,hair);box(47,33,6,13,hair)
 }
 windowTo();return frame
}

function turnFace(i,x,y){
 const [coat,shade,hi,trouser,accent,hair,skin]=suits[i]
 oval(x,y-2,8,9,ink);oval(x,y-3,7,8,hair);oval(x,y+1,6,6,skin)
 box(x-5,y-4,11,2,hair)
 for(let k of [-1,1]){
  box(x+k*3-1,y-1,2,2,ink)
  if(i===3)border(x+k*3-2,y-2,5,4,ink)
  box(x+k*6,y,1,3,skin)
 }
 box(x,y+1,2,2,colorSkin(i,-.21));box(x-2,y+4,4,1,wood)
 if(i===1){
  oval(x,y-6,7,5,0x903637);box(x-8,y-6,17,3,accent)
  for(let j=-7;j<8;j+=3)box(x+j,y-6,1,2,honey)
  box(x-5,y+4,11,3,0xc4b58f);box(x-3,y+7,7,2,putty)
 }else if(i===2||i===4){
  oval(x,y-7,7,5,i===2?0x2e4e72:0xe58d2f);box(x-8,y-6,17,3,i===2?0x274266:0xffb531)
  box(x-1,y-9,3,3,gold)
 }else if(i===5){box(x-7,y-4,2,4,0xc4ad99);box(x+6,y-4,2,4,0xc4ad99)}
}
