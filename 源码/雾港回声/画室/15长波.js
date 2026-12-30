// 长波区的信号以电平、缆绳和风速表示，示波管沿用琥珀荧光。
function waveBox(x,y,w,h,t,hue=0xff9344,fraction=1){
 panel(x,y,w,h,ink,0x9c6756,0x37253c,0x171226)
 box(x+3,y+3,w-6,h-6,0x231529)
 for(let i=3;i<w-4;i+=5)box(x+i,y+3,1,h-6,0x452339)
 for(let j=5;j<h-4;j+=5)box(x+3,y+j,w-6,1,0x382339)
 let last=R(y+h*.5)
 for(let a=4;a<4+R((w-8)*fraction);a++){
  let v=R(y+h*.5+(h*.24)*sin(a*.58+t*3)*(.38+abs(cos(a*.115+t*.65))*.72))
  line(x+a-1,last,x+a,v,hue);last=v
 }
 spotlight(x+w/2,y+h/2,w*.6,h*.85,hue,.18)
}
function reelsAt(x,y,w,t){
 let r=R(w*.19)
 panel(x,y,w,3*r+12,0x211222,0xca8668,0x72616a,0x392538)
 for(let i=0;i<2;i++)gearWheel(x+R(w*(.265+.47*i)),y+r+4,r,t*(i?1:1.35),0xc4aa89,3)
 box(x+4,y+2*r+7,w-8,7,0x322336)
 for(let j=0;j<5;j++)box(x+6+5*j,y+2*r+9,4,3,j?0xf0c681:0xc84030)
}
function voiceArm(x,y,dir){
 heavy(x,y,x+dir*19,y-34,1,0x291732)
 heavy(x+2,y,x+dir*19+2,y-35,1,0xa46c58)
 heavy(x+dir*19,y-34,x+dir*42,y-27,2,0x291732)
 line(x+dir*19,y-36,x+dir*43,y-29,0xc67949)
 oval(x+dir*19,y-34,3,3,ink);p(x+dir*19,y-35,putty)
 let a=x+dir*42
 oval(a,y-26,5,9,0x271927);box(a-3,y-33,6,14,0x96756d)
 for(let i=1;i<=4;i++)box(a-3,y-34+3*i,5,1,ink)
 oval(a+dir*5,y-25,2,6,0x302138);p(a,y-29,0xe83626)
}
function mixingBoard(x,y,w,t,n){
 panel(x,y,w,38,ink,0xbd7b60,0x514052,0x2e162d)
 for(let j=0;j<n;j++){
  let a=x+4+floor((w-6)*j/n),r=R(abs(3*sin(t*2+j*.3)+2*cos(t*4+j)))
  for(let i=0;i<6;i++)box(a,y+14-2*i,5,1,i<=r?i>3?0xfe4342:0xffac3b:0x201528)
  box(a+2,y+18,1,16,0x170f1b)
  panel(a-1,y+19+mod(j*5,11),7,5,ink,0xf1b779,j%4===0?0xe7372a:0xb49a84,0x331a2d)
 }
}
makeSet(32,[0x40203d,0x814455,0x422943,0],[119,27,0xe5444d],null,[[150,118],[83,91],[214,113],[47,143]],
 [[109,1,'talk'],[95,-1,'dial'],[153,-1,'read'],[167,1,'tap']],
 [[84,13,81,30,'播音灯','玻璃里竖着两只小小的红灯泡。一只坏了，另一只晕出两层影。'],[114,74,26,30,'防喷罩','边上绣着“别笑”两个字，是上一档夜班节目的人留下的。'],[187,10,53,43,'盘式录音机','右边的轮子里面留着一张小小的白纸。每转一圈，主持人都会看一眼。']],
 s=>{
  for(let i=0;i<23;i++){
   let x=i*11
   box(x,0,10,111,i%2?0x362238:0x30203a);box(x,0,2,111,0x573044)
   for(let j=0;j<8;j++)box(x,6+j*14,10,2,0x25192e)
  }
  panel(71,7,104,99,ink,0xbf755f,0x53243b,0x332139)
  box(75,12,96,89,0x211a33)
  panel(88,16,73,24,0x683335,0xff7755,0xb71829,0x701727)
  signage(96,21,'正在播音',0xffddb5,3)
  spotlight(124,29,60,32,0xff303f,.45)
  waveBox(83,46,84,24,s.t,0xff9858)
  for(let x of [7,185]){
   panel(x,7,58,104,ink,0xba745a,0x624151,0x221829)
   reelsAt(x+4,12,49,s.t*1.19);waveBox(x+4,60,50,24,s.t+x,0xffbc52)
   for(let j=0;j<4;j++)dialArt(x+9+j*13,94,6,2+sin(s.t+j),0xd9a681)
  }
  box(64,87,20,5,0x432237);booksAt(61,87,4)
  voiceArm(171,115,-1)
 },s=>{
  box(0,128,250,48,0x442138);tableAt(0,112,250,55,0xbc5841,0x683843)
  box(166,110,11,4,ink);box(167,110,9,1,copper)
  paperStack(87,111,21,4);mailPiece(68,104,17,0xffdb9d,1)
  enamel(209,111,6,0xde3c35);steamAt(208,99,s.t,1)
  mixingBoard(60,123,136,s.t,16)
  for(let i=0;i<2;i++){
   let a=i?220:30
   discAt(a,144,21,s.t*2,0xab3343)
   heavy(a+19,128,a+9,149,1,0xb37553)
  }
  box(0,166,250,7,0x201527);box(0,166,250,1,0xc95339)
 })
function fieldMast(x,y,h,c=0xc84234){
 let w=R(h*.185)
 for(let i of [-1,1]){
  line(x+i*w,y+h,x+i*2,y,ink);line(x+i*w+1,y+h,x+i*2+1,y,c)
  line(x+i*2,y+25,x+i*19,y+25,ink)
  line(x+i*3,y+17,x+i*17,y+25,c)
 }
 let j=0
 for(let u=5;u<h-5;u+=8){
  let a=R(w*u/h)+1,b=R(w*(u+8)/h)+1,k=(j++%2?1:-1)
  line(x-a,y+u,x+a,y+u,c);line(x-a*k,y+u,x+b*k,y+u+8,c)
 }
}
function dishAt(x,y,r,dir=1){
 box(x-3,y,7,37,0x311f32);box(x-2,y,2,34,0xb34f3a)
 oval(x,y,7,6,0x5c3947)
 for(let j=0;j<r*2;j++){
  let n=j-r,v=R(12*(n*n/(r*r)))
  line(x+n*dir,y+n-v,x+(n+4)*dir,y+n-v,0x786781)
  line(x+(n+2)*dir,y+n-v,x+(n+4)*dir,y+n-v,0xe1ab86)
 }
 let a=x+dir*21,b=y-30
 for(let i of [-1,1])line(x+i*dir*r,y+i*r-13,a,b,0x413343)
 heavy(a-dir*3,b+2,a+dir*5,b-4,2,0xd2543a)
}
makeSet(33,[0x72313b,0xa64339,0x523643,4],[39,29,0xff8c4b],[0,0,250,122,1],[[107,115],[210,92],[53,87],[169,128]],
 [[95,-1,'repair'],[158,1,'raise'],[123,-1,'scope'],[174,1,'tug']],
 [[25,1,32,32,'塔灯','风停时灯罩上投下来两只鸟的影子。它们把窝搭到了灯座里面。'],[175,32,66,61,'大耳朵','专往城里听。只有一个晚上，田平让它转过身去，听了一宿海。'],[124,56,40,32,'工具袋','棕色牛皮包，外面挂着一根树枝。连树枝都配了安全绳。']],
 s=>{
  horizon(0,0,250,123,s.m,s.t,1)
  fieldMast(139,13,104,0x633f4e);fieldMast(79,55,67,0x48374a)
  shortCord(16,14,139,16,16,0x563049);shortCord(79,80,222,33,12,0x2e2134)
  for(let i=0;i<2;i++)line(2,i+2,87,i+126,0x421d32)
  for(let x of [20,56])steelSpar(x,-3,142,0xb53e30)
  for(let j=0;j<6;j++){
   let y=5+21*j
   heavy(28,y,59,y+19,1,0x98342b);box(29,y,28,3,0x622c3c)
  }
  for(let j=0;j<12;j++)box(31,9+10*j,15,2,0xcb8a64)
  oval(42,15,7,8,0x7b2530);oval(42,15,5,6,0xee402b);box(30,22,21,3,ink)
  if(ui.dim||sin(s.t*2)>-.3){spotlight(42,15,36,27,0xff3524,.6);box(40,10,2,7,0xffde83)}
  dishAt(204,76,26,1);box(186,110,50,5,ink)
  for(let i=0;i<14;i++)box(i*21,91,3,32,0x673546)
  box(0,90,250,3,0x822f35);box(0,91,250,1,0xee9f6d)
  for(let i=0;i<4;i++)doveAt(60+30*i,90,s.t+i,i)
  toolChest(44,98,41,28)
  shortCord(37,30,143,72,19,ink);parcelAt(132,65,21,17,0x985036,1)
  shortCord(170,1,232,32,12,0x482139)
 },s=>{
  for(let i=0;i<6;i++)shortCord(31,120+i,153,134+i,12,0x2d1c2b)
  box(0,153,250,20,0x34162e);box(0,152,250,4,0xb63f2a)
  for(let j=0;j<5;j++){
   let x=j*59;box(x,131,6,42,0x85273b);box(x,131,2,37,0xd4603d)
   heavy(x,171,x+60,153,1,0x943342)
  }
 })
function oldRadio(x,y,w,h,k){
 let c=[0x964336,0x6e5a72,0xa86942,0x3e4b70][k%4]
 panel(x,y,w,h,ink,mix(c,amber,.57),c,0x3c2333)
 let n=R(w*.45)
 for(let i=3;i<n;i+=3){box(x+i,y+4,2,h-8,0x362136);box(x+i+1,y+6,1,h-12,0x583341)}
 box(x+n+2,y+3,w-n-5,7,0x382335);box(x+n+4,y+4,w-n-8,4,0xffbe68)
 box(x+n+4+k*2,y+4,1,5,0x862633)
 for(let j of [x+n+5,x+w-6]){oval(j,y+h-6,3,3,ink);oval(j,y+h-7,2,2,0xc38e64);p(j,y+h-8,putty)}
}
function bentLamp(x,y,d,tint){
 let dx=x+d*16
 box(x-9,y-4,18,5,ink);box(x-7,y-6,14,3,tint)
 heavy(x,y-6,x-6*d,y-37,2,0x3f2431)
 heavy(x-6*d,y-37,dx,y-51,2,0x41223b)
 line(x-5*d,y-36,dx,y-50,tint)
 for(let j of [-6,0])oval(x+j*d,y+(j?-37:-6),3,3,copper)
 oval(dx,y-50,7,5,tint)
 poly(tint,dx-5*d,y-51,dx+6*d,y-55,dx+18*d,y-51,dx-1*d,y-40)
 heavy(dx,y-39,dx+18*d,y-51,1,ink);heavy(dx+2*d,y-39,dx+16*d,y-48,1,0xffdb86)
 triangleLight(dx+d*12,y-47,y+4,35,0xffb558,.21)
 spotlight(dx+d*10,y-43,34,25,0xff9831,.35)
}
makeSet(34,[0x524053,0x7e4c4a,0x523643,1],[119,81,0xffb34f],[85,9,83,67,3],[[121,120],[42,92],[223,117],[69,137]],
 [[144,-1,'repair'],[91,1,'lift'],[174,1,'dial'],[102,1,'tap']],
 [[58,60,48,54,'弯颈灯','吊臂上有一个褪了色的小圆圈，以前这里拴着一小团焊锡。'],[195,77,51,33,'示波管','每次播到半场，橙线就会挤到左边。右边一片空，像一块没有人的球场。'],[29,82,37,29,'木壳收音机','左边贴纸上有一排刻痕。有人算过，每听两场球，这只喇叭就要换一次纸盆。']],
 s=>{
  for(let j=0;j<2;j++){
   let u=j?176:0
   panel(u,6,74,93,ink,0xae7254,0x69444c,0x322137)
   for(let k=0;k<3;k++){
    let y=9+30*k
    box(u+3,y,68,25,0x38273a)
    for(let i=0;i<2;i++)oldRadio(u+4+33*i,y+4,32,21,(i+2*k+j)%4)
    box(u,y+25,74,2,0xbe7955)
   }
  }
  staticCord(76,1,90,60);shortCord(12,2,213,4,22,0x352337);shortCord(89,3,241,38,21,ink)
  lampRail(107,18,36,0xffbe72)
  tableAt(-2,108,79,35);tableAt(186,109,77,35)
  oldRadio(29,84,37,25,2)
  const breakTime=mod(s.m,90)
  waveBox(197,79,49,30,s.t,0xffbe33,1-.58*ramp(breakTime,44.3,45)*ramp(breakTime,51,50.3))
  for(let j=0;j<4;j++){let a=77+j*12;line(a,34,a-4,57,ink);box(a-6,53,5,9,j%2?0xd64b31:0x728295)}
  bentLamp(70,119,1,0xb32b31)
 },s=>{
  tableAt(54,119,149,53,0xcd7840,0x8b3d3c)
  box(61,116,18,4,ink);box(63,114,14,3,0xb32b31)
  paperStack(146,119,20,2)
  box(103,109,36,10,ink);box(106,111,30,6,0x875245)
  for(let j=0;j<5;j++)box(107+j*6,107,3,j%2?9:6,j%2?0xd5a353:0xce3d27)
  oldRadio(161,99,32,20,1)
  if(s.cast[0]?.post==='repair')steamAt(126,106,s.t,2,0xa4c5e8)
  for(let j=0;j<3;j++)shortCord(64,121+j,129,119,20+j*4,0x40223c)
  toolChest(2,135,51,39);toolChest(180,142,77,34)
  gearWheel(223,134,13,-.07*s.t,0x87505a)
  wholeTape(127,151,20)
 })
function staticCord(x,y,u,v){
 path(ink,x,y,x+2,y+23,x+1,v-11,u,v)
 for(let j=0;j<6;j++)oval(u-7,v-6+j*2,5,1,0x332138)
}
function windStick(x,y,t){
 box(x-1,y-8,3,45,0x322136);box(x,y-7,1,43,0xffaa59)
 for(let i=0;i<3;i++){
  const a=t*2.5+i*TAU/3,u=x+R(15*cos(a)),b=y+R(5*sin(a))
  line(x,y,u,b,0x302038);oval(u,b,4,3,0x472037);oval(u-1,b-1,3,2,i===1&&x===40?0xffb94f:0xd7472d)
 }
 let k=sin(t)*7
 path(0x402337,x-21,y+13,x+22,y+13);poly(0xe85b3c,x-21,y+13,x-11,y+9,x-11,y+18);poly(0xce3a25,x+21,y+6,x+10,y+13,x+21,y+20)
}
function glassVial(x,y,n,t,lower=0){
 y+=lower
 panel(x,y,18,45-lower,0x251d34,0xfcd393,0x656584,0x37213b)
 box(x+4,y+2,10,39-lower,0x38344b);box(x+4,y+39-lower-n,10,n,0x4a96b4)
 for(let i=0;i<7-lower/5;i++)box(x+4,y+5+i*5,i%2?3:6,1,0xeecea9)
 box(x+12,y+4,1,27,0xa4c2bd);box(x+4,y+38-lower-n,10,1,0xc6e4c8)
}
makeSet(35,[0x5f5e81,0x725060,0x41415f,3],[160,30,0xf5b084],[4,1,240,93,6],[[162,111],[53,112],[201,91],[98,149]],
 [[152,-1,'write'],[90,-1,'pour'],[185,1,'scope'],[120,-1,'call']],
 [[17,18,45,36,'风速杯','有一只杯的颜色比另外两只浅。那只杯原来是楼下热豆浆的量杯。'],[113,12,58,52,'云图','看起来像一只举着两只钳子的蟹。她用红铅笔在壳上添了两只眼睛。'],[7,65,65,49,'雨量筒','从高到低排了三只筒，真正接雨的却是桌边的那只破瓷盆。']],
 s=>{
  windStick(40,31,s.t);windStick(204,23,s.t*.72)
  for(let a of [8,63,176,232])steelSpar(a,-2,102,0x61435c)
  box(0,5,250,4,0x3b2946);box(0,5,245,1,0xb17855)
  panel(113,12,58,52,ink,0xf3c773,0xddc8a1,0x9e6a57)
  for(let j=0;j<6;j++){
   let k=j*.4+s.t*.011
   for(let i=0;i<18;i++)p(142+R((i+3)*sin(i*.18+k)),40+R((i+2)*cos(i*.18+k)),0x704a60)
  }
  for(let a of [136,145])oval(a,34,2,2,0xc23128)
  box(119,16,24,2,0x9b5245);lampRail(95,8,77,0xffd878)
  tableAt(0,112,81,34)
  for(let j=0;j<3;j++)glassVial(10+21*j,67,25-7*j,s.t,5*j)
  tableAt(161,106,97,41);paperStack(173,105,20,5)
  dialArt(221,88,17,s.t*.052,0xefbf88);box(217,102,8,5,wood)
 },s=>{
  tableAt(82,112,92,40,0xd69267,0x743644)
  mailPiece(147,98,22,0xffdda3,1)
  for(let i=0;i<2;i++)box(90+i*9,97,3,13,0xc8382d)
  if(!s.facts.some(f=>f.link!=='task'&&f.id===140))kitchenBowl(113,112,1)
  steamAt(111,104,s.t,1)
  box(0,153,250,27,0x432235);box(0,151,250,2,0xd29460)
  for(let i=0;i<3;i++)dialArt(196+i*19,160,9,s.t*.24+i,putty)
  box(9,154,53,13,0xd7a67e)
  for(let i=0;i<45;i++)p(12+i,160+R(3*cos(s.t+i*.5)),0xad3240)
  box(67,158,110,3,0x251426)
  for(let j=0;j<8;j++){let a=72+j*13;box(a,158,7,4,j<4?0xff8546:0x9b3c47)}
 })
