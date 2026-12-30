// 转接之后，左边切到电话另一头。第一次接回家时保留海面，让这段通话始终只属于两个人。
const switchViews={}
function destinationShot(k,t,age){
 if(!switchViews[k])return
 const w=205
 windowTo(0,0,w,151)
 seed=1687
 switchViews[k](t,age)
 box(202,0,4,151,0x110d1c);box(201,0,1,151,0x743349)
 shadeBox(0,0,w,151,0x100c20,.91*(1-ramp(age,0,.47)))
 windowTo()
}
const boothDark=0x120c1c,boothRed=0xd4382d,boothGold=0xffae5b,boothDawn=0xffdf82
function controlDesk(bg){
 const n=boothDark
 for(let y=0;y<=150;y++)box(0,y,205,1,mix(bg,n,y*.004))
 box(0,13,201,4,n);box(0,13,201,1,0x8c4b54)
 for(let j=0;j<8;j++){
  let x=j*29-4
  box(x,19,1,58,n);box(x+3,21,21,4,0x24162a)
  for(let i=0;i<3;i++){
   oval(x+12,32+16*i,7,7,n)
   oval(x+12,32+16*i,5,5,0x703441)
   oval(x+12,33+16*i,4,4,0x241727);box(x+10,27+16*i,5,1,boothGold)
  }
 }
 box(0,74,205,5,n)
 for(let j=0;j<5;j++)beam(0,79+j*16,205,16,n,0x502532,0x602d32,0xa54c3b)
}
function quickRevision(x,y,w,col){
 for(let j=0;j<w;j+=ri(2,5)){
  const a=ri(0,2)
  line(x+j,y+a,x+j+2,y-2,col)
  if(j+4<w)line(x+j+2,y-2,x+j+4,y,col)
 }
}
switchViews.hall=(t,age)=>{
 box(0,0,205,151,0x2f1529)
 for(let i=-1;i<7;i++){
  let x=i*32+R(sin(t+i*.17)*1.8)
  poly(0x5a1a2a,x,0,x+27,0,x+21,82,x-8,82)
  poly(0x8c222d,x+5,0,x+19,0,x+8,85,x-2,85)
  line(x+7,0,x,80,0xc83a29)
  box(x,86,12,12,0x241326)
 }
 box(0,82,204,7,boothDark);box(0,84,205,2,0xdf6b37)
 for(let u=0;u<2;u++)for(let i=0;i<9;i++){
  let x=6+i*26+u*9,y=80+u*18
  oval(x,y,11,6,0x4b1c30);box(x-11,y,23,9,0x3c1c32)
  line(x-8,y-5,x+7,y-5,0xc95d32)
 }
 for(let i=0;i<4;i++)beam(0,105+13*i,205,13,boothDark,0x592733,0x662635,0xae5538)
 poly(0x160e21,0,135,21,115,75,115,65,138)
 poly(0xe39962,0,134,25,116,73,116,60,134)
 for(let j=0;j<3;j++)quickRevision(25-j*6,119+j*5,35,0x663341)
 for(let j=0;j<3;j++)for(let i=0;i<2;i++){
  let x=21+j*22+i*11,y=103+i*8
  oval(x,y,8,3,0x1c1126)
  box(x-6,y-26,13,26,0x281d36);oval(x,y-26,6,5,0x281d36)
  box(x-3,y-38,6,14,0x251a35)
  box(x-4,y-39,9,3,0x462744);box(x-3,y-38,3,1,0xfbca63)
  line(x-3,y-36,x-3,y-30,0xfe8240)
  path(0xc76950,x-5,y-1,x-5,y-25,x-3,y-29)
  path(0x8c4851,x+4,y-2,x+4,y-25,x+2,y-29)
  box(x-4,y-18,9,11,0xbb694a);box(x-3,y-15,4,1,0xffb76d)
  box(x-3,y-4,6,1,0x7d3551);p(x-4,y-23,boothDawn)
 }
 panel(121,11,71,22,boothDark,0xd27750,0x632039,0x3c1832)
 type(141,16,'听证席',boothDawn,2)
 const c=age>.4?0xff5e29:0x471829
 oval(131,22,5,5,0x1c1323);oval(131,22,3,3,c)
 lampBloom(131,22,21,17,c,.45)
 wire(116,132,206,104,9,boothDark,3)
 for(let i=0;i<3;i++)wire(110,128+i,196,105+i,11,i?0x1c101f:0xae4545)
 rollMic(104,132,t)
 panel(143,115,50,19,boothDark,0xf59749,0x42172a,0x762433)
 for(let i=0;i<11;i++){
  let h=2+R(sin(t*7+i*1.25)**2*(age>.6&&age<3.5?11:2))
  box(147+4*i,131-h,2,h,i>7?0xff6631:boothDawn)
 }
 lampBloom(101,42,83,74,0xff9552,.2)
}
switchViews.town=(t,age)=>{
 // 三排街灯自左向右交错亮起，有人拾起电话。
 const n=boothDark
 for(let i=0;i<4;i++){
  let x=5+49*i
  box(x,32,44,125,0x382035);box(x+2,31,40,2,0xc65946)
  box(x+4,28,18,4,n);line(x+12,27,x+10,23,n)
  for(let j=0;j<3;j++){
   const a=x+5,b=40+33*j,k=i+j*4,
    open=age>=.27+.18*((k*7)%12),col=open?0xffac54:0x5b394e
   panel(a,b,34,28,n,0x54233a,0x210f20,0x54233a)
   box(a+3,b+4,28,20,col)
   if(open){
    box(a+3,b+4,28,6,0xf98642)
    box(a+4,b+11,8,11,0xffca66)
    lampBloom(a+15,b+15,25,23,0xf67842,.26)
   }
   const y=b+14+R(.76*sin(t+i+j)),u=a+10+(k%3)*6
   if(open){
    oval(u,y,4,5,0x511f30);box(u+2,y+1,4,1,n)
    poly(0x48182c,u-7,b+23,u-5,y+6,u-2,y+4,u+3,y+4,u+7,b+23)
    path(n,u+3,y+7,u+9,y+7,u+6,y+2,u+4,y-1)
    if(k%4===1)oval(u-3,y-4,2,2,0x38142d)
    if(k%4===2)box(u-5,y-4,11,2,n)
   }
   box(a+16,b+3,2,21,n)
   box(a+2,b+9,30,1,n);box(a-1,b+24,36,4,n);box(a,b+24,34,1,0xa35545)
  }
 }
 for(let a of [-44,5,151]){
  const x=a+43,h=a===5?16:26
  for(let i=0;i<3;i++)wire(a-47,h+8*i,x,h+8*i,13+i*2,i?0x160e24:0x64304d,1)
  box(x,h-9,5,169,n);box(x+4,h-9,1,136,0xb05340)
  box(x-8,h,21,3,n);box(x-8,h+9,21,3,n)
  for(let k of [-6,6])box(x+k,h-4,4,5,n)
 }
 for(let i=0;i<4;i++)wire(50,16+8*i,195,24+8*i,13+i*4,i===1?0xa9574a:n,1)
}
switchViews.company=(t,age)=>{
 controlDesk(0x692139)
 const wine=0x9d3430,n=boothDark
 box(21,32,126,120,n);panel(25,28,123,130,n,0xffbf76,0x743732,0x341323)
 box(30,33,113,119,0xb26545)
 panel(30,30,109,120,0x351329,0xffeb99,0xffc475,0xbc6547)
 chamfer(53,22,65,16,4,n);chamfer(55,23,62,13,3,0x684047)
 box(61,26,49,5,n);box(55,33,58,2,0xcb8150)
 type(44,42,'余湾安置名册',0x672433)
 for(let j of [55,57,74,95,112,129])box(37,j,95,1,wine)
 for(let i of [37,71,131])box(i,57,1,74,wine)
 type(42,60,'户号',wine);type(42,79,'合计',wine);type(42,98,'经手',wine)
 micro(76,63,'1979-0001',0x672433)
 type(115,79,'户',wine);type(80,99,'小满',0x57223a,2)
 for(let j=0;j<2;j++)quickRevision(42,118+6*j,24,wine)
 box(82,89,26,1,0xc77749)
 for(let x=82;x<110;x+=3)box(x,121,2,1,0xa45942)
 // 悬在空格上方的蘸水笔
 const x=101+R(1.7*sin(t*.75)+3*ramp(age,.47,1.8)),y=88+R(1.2*sin(t*1.4))
 poly(0xd48b52,x,y,x+25,y-16,x+32,y-15,x+7,y)
 poly(n,x,y,x+6,y-15,x+16,y-20,x+21,y-14,x+15,y-6)
 poly(0xcb6a42,x+1,y-1,x+8,y-14,x+14,y-18,x+19,y-13,x+14,y-8)
 line(x,y,x+12,y-13,0x502032);line(x+2,y-4,x+8,y-15,boothDawn)
 oval(x+11,y-12,2,2,n)
 for(let k=-9;k<=9;k++){
  for(let d=0;d<2;d++)line(x+18+k+d,y-18+k,x+91+k+d,y-91+k,abs(k)>7?n:k===-6?boothGold:k<-2?0x7e3341:k<3?0x3d1d33:0x1b1128)
 }
 for(let i of [17,20,46,50,52]){
  line(x+i-9,y-i-9,x+i+9,y-i+9,n)
  line(x+i-8,y-i-10,x+i+9,y-i+7,boothGold)
 }
 panel(153,94,37,44,n,0xdc7742,0x492036,0x381530)
 for(let [r,c] of [[17,n],[15,0x993447],[13,0x3a132a],[11,n]])oval(171,107,r,r,c)
 path(0xf48c52,158,104,161,99,169,93)
 path(0x784063,164,104,166,101,170,99)
 lampBloom(55,66,116,115,0xff8f43,.14)
}
// 一面是她当年拔掉的插头，一面是女儿至今还记得的牙印。
switchViews.leave=(t,age)=>{
 const n=boothDark
 controlDesk(0x69313d)
 for(let [x,y,k] of [[10,32,25],[69,64,58],[155,48,151]]){
  for(let j=-3;j<=3;j++){
   let c=abs(j)>2?n:j===-2?0xef7e41:0x571f32
   path(c,x+j,y,x+j,y+12,k+j,115,k+j-25,153)
  }
  oval(x,y,9,9,n);oval(x,y,7,7,0x952732);oval(x,y,5,5,0x33152a)
  line(x-6,y-3,x-1,y-6,0xfbae56)
 }
 for(let j=-3;j<=3;j++)wire(99,127+j,218,80+j,29,j===-2?0x8c383d:n,2)
 shadeBox(0,0,205,151,0x181227,.4)
 let u=R(sin(t*.87)*2),v=10+R(1.3*cos(t*.87))
 const M=a=>a.map((z,i)=>z+(i%2?v:u)),F=(c,...a)=>poly(c,...M(a)),L=(c,...a)=>path(c,...M(a)),O=(a,b,w,h,c)=>oval(a+u,b+v,w,h,c)
 for(let j=0;j<3;j++){
  let a=113+j*12,b=73+j*15
  O(a,b,23,12,n);O(a,b-1,21,10,0xc4563e)
  L(0xf18b4c,a-4,b-11,a+7,b-11,a+15,b-8)
 }
 F(n,37,153,44,130,55,121,69,89,78,78,90,74,131,82,159,103,169,119,139,129,124,156)
 F(0xcf5440,40,154,48,130,59,121,71,90,87,78,127,84,157,107,163,118,130,133,118,155)
 // 指间的橡胶护套和黄铜接头
 for(let j=0;j<92;j++){
  let x=47+j,y=27+.835*j
  const r=j<4?j+2:j<11?6:j<17?4:j<30?6:j<34?8:j<82?13:8
  for(let a=-r;a<=r;a++){
   let c=abs(a)>=r-1?n:j===12||j===27||j===29?0x47172c:j<34?(a< -1?boothDawn:a<2?0xe39647:0x913a31):a< -8?0xe77e4c:a< -5?0x773341:a<1?0x39213e:0x1d1123
   if(j>33&&j<40||j>73&&j%4<2)c=mix(n,c,.4)
   box(x-.84*a+u,y+a+v,2,2,c)
  }
 }
 L(0xf88d4d,92,54,95,55,95,58,98,58,101,61,104,60)
 L(0x1b1225,94,57,94,60,97,59,98,63,102,62)
 // 拇指压在印子下方
 F(0xdb6440,46,145,56,121,71,92,103,102,139,115,140,131,133,146,104,163)
 F(n,49,142,58,103,62,97,65,85,78,73,85,72,93,75,97,82,95,93,86,105,86,117,80,129)
 F(0xec8147,48,141,60,102,67,86,78,75,85,74,93,79,95,86,84,103,83,117,74,131)
 F(0xffaa55,56,119,64,96,71,83,78,78,84,75,89,78,77,88,68,110)
 F(0xffba70,74,88,77,80,84,76,91,79,92,85,87,94,81,93)
 L(0xffdc82,69,85,79,76,85,74,91,79)
 L(0xc2583c,74,89,81,94,88,95);L(0x9e3c3c,64,99,72,105,79,106)
 L(0x9e3c3c,89,114,106,119,124,116);L(0xf79653,87,121,100,128,115,128)
 F(n,21,151,52,120,80,136,90,151)
 F(0xf59e48,34,147,53,122,74,134,82,150)
 F(0x492443,20,151,42,127,60,135,74,151)
 L(0xcc5960,24,148,42,126,58,133,72,147)
 lampBloom(75,62,77,71,0xff652d,.16)
}
switchViews.kiosk=(t,age)=>{
 const n=boothDark
 panel(-3,-6,211,169,n,0xdc693d,0x7b2830,0x42162a)
 for(let i=0;i<22;i++)box(0,i*7,205,1,0x621b2c)
 panel(16,23,63,120,n,0xff874a,0x371128,0x451627)
 panel(22,31,51,72,n,0xbd6751,0x6b2637,0x461427)
 panel(37,36,21,62,n,0xc25c3b,0x25102a,0x8d4951)
 box(44,40,7,54,n);box(45,42,2,48,0x8c4546)
 panel(22,108,51,22,n,0xf78640,0x7a2635,0x451328)
 type(33,113,'投币',boothDawn,3)
 panel(115,8,81,30,n,0xe78244,0x923833,0x30152a)
 type(121,17,'两分钱一通',0xffcd70,2)
 panel(100,47,90,92,n,0xd05d47,0x391427,0x692634)
 for(let i=0;i<9;i++){
  let x=106+i%3*28,y=53+floor(i/3)*28
  panel(x,y,24,24,n,0xd6724b,0x78333c,0x531831)
  micro(x+10,y+6,i+1,boothDawn)
 }
 shadeBox(0,0,205,150,0x120f23,.22)
 let x=92+R(1.9*sin(t*1.79)+15*(1-ramp(age,.16,.9))),y=74+R(sin(t*1.55))
 const M=a=>a.map((z,i)=>z+(i%2?y:x)),F=(c,...a)=>poly(c,...M(a)),L=(c,...a)=>path(c,...M(a))
 F(n,4,-20,16,-31,38,-30,84,-11,117,12,117,86,54,82,19,54,-2,40,-3,19,21,12,22,-2,13,-4)
 F(0xb0483d,6,-18,17,-29,37,-28,83,-9,119,18,114,87,59,82,17,51,-1,31,1,22,31,13,26,-2,14,-6)
 for(let j=0;j<3;j++){
  let b=-4+j*15,a=13+j*5
  F(n,a,b,a+6,b-8,a+30,b-3,a+53,b+7,a+58,b+19,a+26,b+11,a+8,b+12)
  F(0xd26945,a+1,b,a+7,b-5,a+30,b-2,a+52,b+8,a+56,b+16,a+26,b+10,a+9,b+10)
  L(0xffac58,a+5,b-4,a+18,b-4,a+36,b+1)
 }
 F(0xfc9851,-6,-21,11,-31,35,-29,68,-16,83,-8,71,0,26,-13,7,-12)
 L(n,-7,-20,7,-31,13,-33,34,-31,53,-24,80,-12)
 L(0xffc565,-5,-21,10,-30,36,-28,51,-22)
 for(let [r,c] of [[24,n],[22,0x8f3030],[20,0xff9a45],[18,0xb54831],[16,0xffbb58]])oval(x,y,r,r,c)
 for(let j=0;j<34;j++){
  let a=TAU*j/34;p(x+sin(a)*19,y+cos(a)*19,boothDawn)
 }
 for(let i=-2;i<3;i++)box(x-9,y-2+i,19,1,i===2?0xb3512e:i===-2?0xffdc76:0xc66431)
 // 硬币的面额是原件铸字。工单里的分钟单位另行本地化。
 typeZH(x-6,y+1,'分',0x943d2a)
 path(boothDawn,x-18,y-12,x-11,y-18,x-4,y-21,x+4,y-21)
 F(n,-3,21,-3,14,2,8,12,7,53,21,91,42,116,61,115,79,62,78,29,50,4,34)
 F(0xf58549,-1,21,-1,14,4,10,13,9,53,23,90,43,116,64,118,88,63,77,31,49,8,35)
 F(0xc05342,2,24,16,33,46,43,104,80,71,83,28,47,9,34)
 F(0xffb86b,1,21,2,13,9,11,26,16,23,28,14,29,5,25)
 L(0xffda86,0,19,2,13,8,10,16,11,28,15)
 L(0xa9463a,5,26,18,30,24,28,27,18)
 L(0xbd4c3e,34,19,40,27,39,35,37,38)
 L(0xffb355,39,19,50,23,73,35,93,47)
 lampBloom(x,64,57,69,0xffb655,.24)
}
switchViews.photo=(t,age)=>{
 const n=boothDark
 for(let y=0;y<151;y++)box(0,y,205,1,mix(0x2c1834,0x954545,y/150))
 // 第二块玻璃上的工作灯，灯罩照着底片，闪光泡不亮。
 for(let j=0;j<4;j++){
  let x=j*51+5
  box(x,1,45,103,0x26132a);box(x+1,7,42,91,0x693244)
  box(x,29,45,5,n)
 }
 box(0,96,205,7,n)
 wire(-9,25,220,19,16,n,2)
 for(let i=-1;i<6;i++){
  let x=20+i*37,y=27+R(10*sin(x*PI/214)),a=R(2*sin(t*.73+i))
  poly(0x35102c,x,y,x+31,y+2,x+31+a,y+37,x+a,y+35)
  poly(0xac5561,x+2,y+1,x+30,y+3,x+30+a,y+34,x+1+a,y+34)
  oval(x+15,y+14,8,8,0x57203b);oval(x+14,y+26,12,7,0x57203b)
  box(x+3,y+22,24,2,0x703147)
  panel(x+11,y-3,7,9,n,boothGold,0xa0493d,0x231230)
 }
 for(let j=0;j<4;j++)beam(0,111+j*11,205,11,n,0x593034,0x713431,0x954643)
 panel(27,73,10,50,n,0xffb350,0xb44732,0x331026)
 oval(32,66,26,26,n);oval(32,66,24,24,0x904145)
 oval(32,67,21,21,0xe27946);oval(32,67,20,20,0x9e5340)
 for(let j=0;j<12;j++)line(32,66,32+19*cos(TAU*j/12),66+19*sin(TAU*j/12),0xd98e51)
 oval(32,67,10,12,n);oval(32,65,8,10,0x53243c);oval(29,60,3,3,boothGold);p(30,62,boothDawn)
 box(24,94,35,2,n);wire(31,94,68,80,25,n,2)
 bellowsCamera(99,41,t)
 shadeBox(0,0,204,151,0xee3325,.107)
 for(let a=0;a<2;a++){
  let u=165+a*16,y=87+a*12
  panel(u,y,14,32,n,0xd85b41,0x67223b,0x461427)
  panel(u+2,y-4,11,7,n,0xb4493e,0x441633,n)
  box(u+1,y+9,11,15,boothGold);micro(u+3,y+13,36,0x642439)
 }
 for(let y of [51,88]){let j=R(5*sin(t*.84));box(91+j,y-4,5,2,0xe89473);p(96+j,y-2,0xffd996)}
 lampBloom(85,67,86,87,0xff722e,.15)
}
switchViews.word=(t,age)=>{
 const n=boothDark
 controlDesk(0x61273a)
 // 十二个字按调谐的顺序逐个点亮。不锁输入，直接点选也不会多等。
 panel(0,29,200,107,n,0xc05134,0x582239,0x2c1125)
 panel(4,35,192,26,n,0xae6e4d,0x270f28,0x31172c)
 const step=1+floor((age-.22)/.27)
 if(isSourceLang())for(let i=0;i<12;i++){
  const x=7+i*15.6
  let lit=i<step
  type(R(x)+1,42,offshore[i][3],lit?0xffd372:0x754052)
  if(lit)lampBloom(R(x)+7,47,16,16,0xff7d35,.25)
 }
 else radioStrip(7,42,186,0xffd372,null,step)
 panel(4,63,104,68,n,0xf18b4e,0x672235,0x1c1020)
 for(let i=0;i<17;i++){
  for(let j=0;j<10;j++)box(9+i*5.7,68+j*6+(i%2)*3,3,3,n)
 }
 panel(109,63,87,38,n,boothGold,0x6b3634,0x261227)
 box(114,67,77,29,0xf0a84e)
 for(let j=0;j<25;j++)line(116+3*j,69,116+3*j,72+(j%6===0?6:0),0x48142b)
 micro(117,83,'89',0x44152b);micro(152,83,'98',0x44152b);micro(178,83,'106',0x44152b)
 const at=step<1?offshore[0][2]:offshore[min(11,step-1)][2]
 let x=R(116+.401*(at-890))
 box(x,67,2,27,boothRed);box(x+1,67,1,26,0xff6326)
 for(let i=0;i<2;i++){
  let u=125+i*56
  oval(u,115,12,13,n);oval(u,114,10,10,0x96524c);oval(u,114,7,7,0x511c33)
  line(u,113,u+4-i*6,105,boothGold)
 }
 for(let j=0;j<6;j++){
  const h=mod(j+1,3)===0?6:0
  box(139+j*5,109,5,13+h,n);box(140+j*5,110,4,10+h,h?0xfa432d:0xda8650)
 }
 lampBloom(156,79,60,58,0xff7d44,.26)
}
