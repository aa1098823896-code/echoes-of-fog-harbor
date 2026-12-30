// 机壳右下角，四分之一秒拍三张。人物与听筒在 244 × 162 格里直接落笔。
const da=0x190f24,dk=0x2d1933,mn=0x3c2240,sh=0x533048,rose=0x803746,rim=0xe47848,lemon=0xffdc8c
const skin=0xfa9d67,s2=0xd26449,pink=0xe58259,shadow=0xa14543,nose=0xffc782,white=0xffe8b2
const hair=0x21132b,h2=0x331c37,h3=0x50223a,h4=0x833345,fly=0xcf563d
const navy=0x24213e,blue=0x353b65,lit=0x536497,glint=0x869dd0,flash=0xdee3f1
const cloth=0xce332c,blood=0x94203a,red=0xfd6240
const read=(x,y)=>board[R(x)+R(y)*W]
function glaze(x,y,c,a){p(x,y,mix(read(x,y),c,a))}
function glow(x,y,w,h,c,a){
 for(let j=max(0,y-h);j<=min(H-1,y+h);j++)for(let i=max(0,x-w);i<=min(W-1,x+w);i++){
  let q=1-((i-x)/w)**2-((j-y)/h)**2
  if(q>0)glaze(i,j,c,a*q*q)
 }
}
function dormer(q,k){
 seed=6025;board=frame;windowTo()
 const l=daylight(q.m/60,q.d),night=sat((q.m-1060)/145),fall=l.clouds||0
 // 身后的一弯小窗，铅笔线标着床头的身高。
 for(let i=0;i<H;i++)box(0,i,W,1,mix(0x623542,0x1d122b,i/116))
 panel(-8,-5,108,104,da,0x281930,0x3b2138,0x7f3b3e)
 windowTo(0,0,93,86)
 const a=mix(mix(0x8a88a9,0xe76e4f,ramp(q.m,844,1090)),0x231c43,night)
 const b=mix(mix(0xffc991,0xffcd6b,ramp(q.m,844,1090)),0x784258,night)
 for(let j=0;j<86;j++)box(0,j,93,1,mix(mix(a,b,j/53),0xa08c9b,fall*.32))
 if(night<.85){
  const x=R(24+35*ramp(q.m,630,1150)),y=R(5+46*sat((q.m-994)/133))
  oval(x,y,13,13,0xffe3a0);glow(x,y,32,33,0xffbd65,.49)
 }
 for(let j=0;j<13;j++){
  let x=ri(-19,82),y=ri(6,44)
  box(x,y,ri(7,29),1,mix(b,0xfab29b,.15))
 }
 for(let j=0;j<15;j++){
  let x=ri(-16,90),y=ri(40,70),w=ri(8,21),c=pick([0x733143,0x903747,0x683148,0x492342])
  box(x,y,w,52,c);box(x+2,y-3,4,3,c);box(x,y,w,1,rim)
  for(let u=2;u<w-1;u+=4)for(let h=4;h<28;h+=6)box(x+u,y+h,2,3,pick([0x2a1a33,0x311a2b,0xffb85d]))
 }
 // 电线、屋顶、窗格
 line(0,28,94,41,mn);line(0,29,94,44,mn);line(28,23,28,58,mn)
 box(22,29,12,2,sh);box(24,27,1,2,da);box(31,28,1,2,da)
 box(10,13,3,14,mn);line(1,13,22,13,mn);line(13,10,21,15,mn);line(7,10,14,14,mn)
 if(l.rain>.05)for(let i=0;i<70;i++){
  const x=ri(0,95),y=ri(0,81)
  for(let j=0;j<ri(1,6);j++)glaze(x,y+j,white,.26)
 }
 windowTo()
 for(let x of [34,89]){
  box(x,-1,7,87,dk);box(x+4,0,2,85,sh);box(x,0,1,85,rim)
 }
 box(0,22,94,5,mn);box(0,21,93,1,rim);box(0,25,93,1,hair)
 box(0,85,93,8,da);box(0,85,91,1,rim);box(0,87,92,3,sh)
 // 彩色玻璃杯，点名册，黄铜床头灯的反光
 for(let i=0;i<5;i++){
  let x=ri(14,35),y=ri(54,78)
  line(20+i,75,x,y,0x663243);oval(x,y,5,3,dk);line(x-2,y-2,x,y-3,rim)
 }
 box(15,72,15,13,h2);box(15,72,14,2,0xb44939)
 box(18,74,2,8,h4);box(27,74,1,5,rim)
 for(let i=0;i<8;i++){
  let x=166+i*11,y=ri(20,33),c=pick([0xaa5448,0x684153,0x785059,0x2c233b,0x9f3a30])
  box(x,y,10,56-y,dk);box(x+1,y,9,55-y,c)
  box(x+2,y,7,1,mix(c,rim,.35));box(x+2,43,6,2,0xca7d52)
  box(x+3,y+2,1,52-y,mix(c,h2,.42))
 }
 beam(155,54,106,8,da,0x59323a,0x602c39,rim)
 box(160,62,84,17,da)
 for(let j=0;j<13;j++)box(239,j*4,5,2,da)
 // 挂着旧雨披的铜钩。不因随机灯光改变位置。
 poly(dk,212,65,229,69,247,75,245,157,193,153,196,88)
 poly(0x462339,215,68,221,70,214,113,217,144,204,125,207,90)
 path(rose,199,91,213,68,219,68,236,76)
 box(214,60,3,13,0xd67f4e);oval(215,70,3,3,lemon)
 for(let j=0;j<3;j++){
  const y=j*17+7
  box(154,y,29,12,0x702b39);box(158,y+2,20,3,0x9b5946)
 }
 for(let i=0;i<N;i++)frame[i]=mix(frame[i],0x170f28,night*.21+.04)
 glow(73,64,64,58,0xe6583a,.27)
}
function printPatina(q,k){
 seed=25437+k+q.id*9
 glow(29,64,82,89,0xeb624a,.14)
 glow(240,116,76,120,0xff6b2a,.16)
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const f=max(0,((i-126)/142)**2+((j-70)/120)**2-.43)
  const off=i+j*W
  frame[off]=mix(frame[off],0x150b26,.34*f)
 }
 for(let i=0;i<482;i++)glaze(ri(0,W-1),ri(0,H-1),pick([white,0xc35d42,hair]),.08)
 for(let j=0;j<22;j++)glaze(ri(0,W-1),ri(0,H-1),white,.48)
 for(let i=1;i<8;i++){
  let y=ri(8,H-13),x=ri(7,239)
  if(x>62&&x<203)continue
  for(let k=0;k<4;k++)glaze(x+k%2,y+k,lemon,.24)
 }
}
