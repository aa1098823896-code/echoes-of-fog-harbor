// 老接线员的抽屉。先跌一把钥匙，再打开那本最厚的记录。
function pianoKey(x,y,urn,t){
 let a=urn+.44*cos(t*3.2),c=R(40*cos(a)),k=R(40*sin(a)),hi=0xfaac54
 dowel(x,y,x+c,y+k,4,D);dowel(x,y-1,x+c,y+k-1,2,0xad6247);line(x,y-2,x+c,y+k-2,hi)
 for(let j=0;j<2;j++){
  let u=x+c-R(j*7*cos(a)),v=y+k-R(j*7*sin(a))
  dowel(u,v,u-3,v+6,2,0xd07742)
 }
 oval(x,y,12,11,B);oval(x,y-1,11,10,0x924b39);oval(x,y-2,10,10,hi)
 oval(x,y-2,7,7,B);oval(x,y-3,7,6,0x613348)
 box(x-7,y-10,9,1,sun)
}
function pageLedger(x,y,flip){
 const maple=0xb9653f
 for(let j=0;j<5;j++){
  box(x+15*j,y-j*6,119,102,0x232137);box(x+2+15*j,y-j*6,116,98,[Rd,indigo,S,V,bark][j])
  box(x+5+15*j,y+92-j*6,113,4,0xe3aa74)
 }
 let u=x+61,v=y-26
 box(u,v,127,110,D);box(u+2,v+2,124,104,0xa2604f)
 for(let j=0;j<5;j++)box(u+5,v+99+j,116,1,j%2?0xcc7a52:0xe5915e)
 box(u+5,v+3,116,96,0xf7d39e)
 for(let i=0;i<7;i++){
  box(u+11,v+13+12*i,103,1,0xdb9465)
  for(let j=0;j<18;j++){
   let a=u+15+j*5,b=v+9+i*12
   if(j%5!==0)path(i===4?rose:V,a,b,a+ri(-1,2),b-ri(2,6),a+4,b+ri(-2,0))
  }
 }
 box(u+37,v+5,1,89,0xdf885c);box(u+85,v+5,1,89,0xdf885c)
 if(flip>.1&&flip<.9){
  const k=R(99*sin(flip*PI)*sin(4*PI*flip))
  poly(B,u+2,v+3,u+8+k,v-5,u+14+k,v+91,u+3,v+101)
  poly(0xffe1ab,u+2,v+3,u+3+k,v-5,u+6+k,v+93,u+3,v+101)
  for(let j=0;j<6;j++)line(u+5,v+13+j*14,u+k,v+8+j*14,air)
 }
 const side=R(123*cos(flip*PI)),h=R(7*sin(flip*PI))
 if(side>0){
  box(u+2,v,side,100,Rd);box(u+4,v+1,side-3,98,0xaa4c39)
  box(u+6,v,2,100,0xe78b52)
  if(side>64){
   box(u+11,v+6,side-15,1,hot);box(u+11,v+93,side-15,1,hot)
   box(u+side-5,v+8,1,85,hot)
   let a=u+R(side*.52)
   box(a-26,v+25,57,37,bark);box(a-27,v+23,56,37,0xf8d79d)
   outline(a-24,v+26,50,30,0xc3875b)
   if(v+34>=22){
    if(langBook)center(a-22,v+34,46,'小满',B)
    else type(a-15,v+34,'小满',B,6)
   }
   if(!langBook)box(a+1,v+35,2,2,V)
   micro(a-12,v+74,'79-86',sand)
  }
 }else{
  poly(0x75334b,u+4,v,u+side,v-h,u+side,v+96+h,u+4,v+100)
  poly(0xeca371,u,v+3,u+side+3,v+2-h,u+side+3,v+90+h,u,v+96)
  for(let j=0;j<8;j++)line(u-4,v+11*j+10,u+side+9,v+11*j+8,0xb66b55)
  if(side< -85){
   type(u-91,v+24,'通话记录',V,1,81)
   type(u-96,v+47,'一九七九年',bark,0,86)
   micro(u-80,v+71,'03:40',Rd,3)
  }
 }
 box(u,v,4,100,0x67283a)
 for(let i=0;i<6;i++){box(u-2,v+8+15*i,9,3,S);box(u-2,v+8+15*i,9,1,sand)}
}
paintings[10]=t=>{
 stripe(0,0,480,172,0x382035,0x171023,K)
 for(let i=0;i<11;i++)pine(0,16*i,480,16,0x76404a,0x442439,0x241527,63)
 // 取景俯看。抽屉向上推，卡了一次，再托一下才合严。
 const move=R(24-24*ramp(t,0,.9)-109*ramp(t,19.72,20.07)+8*ramp(t,20.02,20.2)-51*ramp(t,20.21,20.51))
 const shift=R(6*(ramp(t,20.12,20.29)-ramp(t,20.31,20.53)))
 box(60,0,360,move+167,I);box(69,0,342,move+156,0x552b3b)
 for(let j=0;j<8;j++)pine(71,move+20*j,337,21,0x783941,0x52253c,0x351d32,44)
 for(let j of [64,399]){
  box(j,0,16,148+move,D);box(j+2,0,12,150+move,bark);box(j+4,0,3,152+move,0xdb8152)
  sideBolt(j+8,133+move)
 }
 for(let j=0;j<14;j++){
  let a=87+15*j,b=49+move+ri(1,14)
  box(a,b,24,86,B);box(a,b,22,80,j%2?0xbf824e:0xa3694b)
  box(a+2,b+3,10,27,0xf9d590)
  micro(a+4,b+7,zero(j+1),Rd);box(a+5,b+19,1,5,V);box(a+9,b+18,1,8,rose)
 }
 let u=ramp(t,12.66,13.62)-ramp(t,15.57,16.37)
 if(u<.25)pageLedger(134,move+59,u)
 for(let j=0;j<2;j++)spoolRoll(360,move+64+j*52,24,j?bark:dusk,j?0:ramp(t,0,2)*1.47)
 const fall=ramp(t,.56,.98)
 pianoKey(116-R(fall*19),move+56+R(fall*44+8*sin(fall*2*PI)),-.27,fall)
 if(u>=.25)pageLedger(134,move+59,u)
 const a=move+144-shift
 if(a<146){
  box(47,a+7,386,171,K)
  for(let i=0;i<5;i++)pine(50,a+i*34+7,380,34,0x844040,0x632c38,0x442237,58)
  outline(67,a+25,346,117,bark);outline(68,a+26,344,115,Rd)
  box(157,a+43,166,56,D);box(160,a+45,160,51,0xad5844)
  box(166,a+50,148,26,0xefbc78)
  if(a+56<157){
   if(langBook)center(169,a+56,142,'中台　接线记录',S)
   else type(184,a+56,'中台　接线记录',S,4)
  }
  for(let x of [166,312])sideBolt(x,a+83,air)
  box(182,a+83,116,15,D);box(179,a+82,119,8,0xaa6144);box(179,a+81,119,3,0xecad62)
  oval(239,a+119,10,10,B);oval(238,a+118,8,8,bark);oval(238,a+115,3,3,K);box(237,a+116,3,7,K)
 }
 pine(48,a,384,30,0x9e5242,0x5e2937,B,92)
 pine(52,a+1,378,4,0xd57e4a,0x8e4343,bark,46)
 for(let x of [101,381])sideBolt(x,a+11,rose)
 box(188,a+8,103,16,D);box(191,a+8,97,13,bark);box(193,a+8,93,3,corn);box(195,a+13,89,5,K)
 for(let x of [196,284])sideBolt(x,a+15)
 for(let x of [30,443]){
  box(x,0,12,172,D);box(x+2,0,8,172,0x532239);box(x+6,1,1,173,bark)
 }
 // 台面挡住已经推进去的部分
 seed=11952
 pine(35,0,414,22,0x6d333a,0x3a1b30,I,71)
 box(28,17,422,6,0x21112a);box(24,16,430,1,0x964239)
 for(let j=0;j<16;j++){
  const x=54+j*24
  box(x,2,16,10,K);box(x+2,2,12,8,0x804243)
  if(j===9&&t>6.55&&t<9){box(x+3,2,11,7,hot);halo(x+8,6,21,18,0xff7e3f,.76)}
 }
 for(let j=0;j<173;j++){
  let a=R(197-j*.78+32*sin(t*.34))
  for(let n=0;n<156;n++)glaze(a+n,j,0xffaa46,.091)
 }
 halo(207,89,159,132,0xff995a,.17)
 breeze(t,48,50,7,381,155,sun)
}
