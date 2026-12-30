// 三点四十。亮起一盏又灭去一盏，两秒钟里线板上只剩一个空孔。
function jackRing(x,y,light,hotLine=false){
 oval(x,y,15,15,0x211221);oval(x-1,y-1,13,13,0xb2674c)
 oval(x-1,y-2,12,12,0xeca85f);oval(x,y,10,11,0x733b36);oval(x,y,8,9,I)
 box(x-5,y+10,5,1,0xe3944d);box(x-8,y-11,7,2,sun)
 oval(x,y-23,6,5,B);oval(x,y-24,4,4,light?hotLine?hot:0xfdb450:0x623445)
 if(light){
  box(x-2,y-26,4,3,hotLine?sand:L)
  halo(x,y-24,24,25,hotLine?0xff2921:0xff993e,.6)
 }
}
function cordTube(x,y,v,w,c,hi){
 for(let j=0;j<2;j++){
  for(let a=0;a<126;a++){
   const k=a/125,h=1-k,b=R(y+(w-y)*k),px=R(x*h**3+3*x*h*h*k+3*v*h*k*k+v*k**3)
   oval(px-j*2,b,j?1:5,j?1:5,j?hi:c)
  }
 }
}
function wired(x,y,color,hi,amt=0){
 // 插头拔开，先露出银色触点，再往下垂。
 if(amt>0){
  dowel(x,y-34,x,y-11,3,dusk);dowel(x-1,y-34,x-1,y-11,1,ice);oval(x,y-34,4,4,sun)
  box(x-3,y-30,7,2,K);box(x-4,y-19,9,2,K)
 }
 oval(x,y-1,10,10,K);box(x-9,y-1,19,24,D)
 oval(x,y-1,9,9,color);box(x-9,y,19,17,color);box(x-7,y,4,18,hi)
 oval(x,y+17,9,5,color)
 for(let j=0;j<4;j++){box(x-8,y+j*4,17,2,B);box(x-6,y-1+j*4,6,1,hi)}
 box(x-7,y+19,15,6,0x92604f);box(x-7,y+19,15,2,sand);box(x-5,y+21,3,4,sun)
}
paintings[8]=t=>{
 const car=R(180-340*ramp(t,5.7,9.3))
 skyfade(t,109,109,0,4)
 for(let j=0;j<5;j++){
  let x=j*31,y=27+j%3*15
  box(x,y,29,92,deep);box(x-2,y,34,5,V)
  for(let i=0;i<3;i++)for(let k=0;k<4;k++)box(x+3+i*9,y+8+k*13,5,8,(k+j+i)%7===1?0xe68153:0x4b466c)
 }
 stripe(0,109,180,63,0x41446d,V,0x262644)
 for(let n=0;n<84;n++)box(ri(0,139),ri(109,171),ri(3,11),1,0x5c5680)
 for(let i=0;i<3;i++)strung(0,i*4,175,i*7+24,29,K)
 // 路口的急救车
 if(t>5.7&&t<9.3){
  const x=car,e=sin(t*11)>.1
  for(let a of [x+19,x+72]){
   oval(a,119,10,11,I);oval(a,119,5,6,dusk);oval(a,119,2,3,plum)
  }
  poly(0xc7b4a6,x,116,x,101,x+17,92,x+28,78,x+84,78,x+90,116)
  poly(0x47527a,x+19,95,x+29,82,x+37,82,x+37,95)
  box(x+43,82,36,13,0x726b8a)
  box(x+1,102,85,4,0xa13f40)
  box(x+2,107,9,6,L)
  box(x+37,72,22,6,e?0x847de8:0xfe5650)
  for(let j=0;j<15;j++)box(x+35+R(8*sin(j+3*t)),126+j*3,20+9*sin(t*3+j),2,e?0x746cb6:0xd75659)
  halo(x+45,76,94,102,e?0x503fff:0xff3929,.63)
  halo(x,112,47,30,0xffdd8a,.63)
 }
 for(let j=0;j<122;j++){
  let x=mod(149-j*61-t*27,150),y=mod(j*17+t*(39+j%16),196)-17
  line(x,y,x-3,y+11,j%4?0x5f6691:0x8d97b9)
 }
 if(t>.7&&t<1.36){
  path(ice,70,0,53,18,57,18,31,40,47,37,28,63)
  halo(58,20,121,172,0x9ba2e8,.41*(1-ramp(t,.76,1.2)))
 }
 box(0,134,139,5,D);box(0,139,139,34,0x352442)
 for(let j=0;j<5;j++)box(12+j*21,134,4,38,K)
 // 两排开着不同指示灯的接线孔
 pine(126,0,354,172,0x99594c,0x5d3545,B,144)
 box(137,0,344,172,0x351d32);box(134,0,2,172,0xeb965c)
 for(let y of [0,72,144]){
  stripe(142,y,338,68,0x704451,0x4e2e3d,0x372338)
  box(142,y,338,2,0x9c5c4d)
  for(let x of [151,467])sideBolt(x,y+13,air)
 }
 windowBar(11,6)
 for(let i=0;i<8;i++){
  let x=170+40*i
  for(let j=0;j<2;j++){
   let a=i+j*14,k=j===1&&i===3,lit=k?t<12.17||t>=14.35:a%3===0
   jackRing(x,45+j*72,lit,k)
   if(!k&&!(j?[1,6]:[0,4,7]).includes(i)){
    const y=45+j*72
    oval(x,y,8,8,0x482336);oval(x,y-1,6,6,plum);box(x-5,y-3,11,3,K)
   }
   box(x-11,3+j*72,23,10,k?0xe1aa6c:0x964f45)
   micro(x-5,5+j*72,k?'18':zero(a+1),k?D:sand)
  }
 }
 for(let i of [0,1,4,6,7]){
  let x=170+i*40,y=i===1||i===6?117:45
  cordTube(x,y+18,x+(i<4?-35:32),194,deep,dusk);wired(x,y,i===0?0x6d475c:indigo,i===0?0x984749:0x847391)
 }
 let a=ramp(t,12.13,12.8),b=1-ramp(t,13.71,14.35)
 if(a<1){
  const x=290-R(a*36),y=117+R(a*102)
  cordTube(x,y+18,214,201,0x85344b,0xec4747);wired(x,y,0xb6283f,hot,a>.07)
 }
 if(b<1){
  const x=290+R(b*24),y=117+R(b*105)
  cordTube(x,y+17,347,204,0x414585,0x799bf5);wired(x,y,0x405cb1,ice,b>.07)
 }
 if(t>17.5){
  let h=ramp(t,18.77,18.94)
  oval(348,158,11,8,K);dowel(348,158,348,145+R(20*h),4,air)
  oval(348,145+R(20*h),6,5,dusk);box(345,143+R(20*h),5,2,L)
 }
 // 台面挂钟。分针停在三点四十。
 line(64,17,36,51,K);line(64,17,92,51,K);oval(64,17,3,3,plum)
 oval(64,72,39,39,I);oval(64,71,36,36,bark);oval(64,70,34,34,air);oval(64,70,30,30,0xf8d5ac)
 for(let j=0;j<60;j++){
  let a=j*TAU/60
  if(j%5===0)dowel(64+R(24*sin(a)),70-R(24*cos(a)),64+R(28*sin(a)),70-R(28*cos(a)),1,B)
  else p(64+R(28*sin(a)),70-R(28*cos(a)),V)
 }
 dowel(64,70,82,76,2,B);dowel(64,70,41,83,1,K)
 let sec=TAU*(21+floor(t))/60
 line(64,70,64+R(25*sin(sec)),70-R(25*cos(sec)),rose)
 oval(64,70,4,4,B);oval(64,70,2,2,hot)
 halo(290,102,60,70,t<12.17?hot:ice,t>=12.17&&t<14.35?0:.23)
}
