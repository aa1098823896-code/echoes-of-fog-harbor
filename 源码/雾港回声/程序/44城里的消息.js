// 城市结尾。雨鞋放在总机旁边，声光和人影全部来自本机画笔。
function shoeOn(x,y,c,h){
 oval(x+4,y+2,23,4,0x211426)
 poly(ink,x-16,y-h,x+5,y-h,x+6,y-13,x+17,y-9,x+20,y-3,x+19,y,x-15,y)
 poly(c,x-14,y-h+2,x+3,y-h+2,x+4,y-11,x+16,y-7,x+17,y-2,x-13,y-2)
 box(x-16,y-h+3,22,4,0xfca951);box(x-13,y-3,30,2,0x6f2540)
 box(x+1,y-h+8,2,h-20,0xff9b62);box(x+10,y-8,5,2,0xffc274)
 oval(x-6,y-h,11,3,0x24182b);oval(x-6,y-h,8,2,0x722e41)
}
function rollMic(x,y,t){
 oval(x,y,32,7,ink);oval(x,y-2,30,5,0x724148)
 box(x-3,y-46,7,45,ink);box(x-2,y-46,2,43,0xf9bc6c)
 chamfer(x-18,y-107,37,65,12,ink);chamfer(x-16,y-106,33,62,10,0xd28d58)
 chamfer(x-12,y-102,25,53,7,0x321c34)
 for(let i=0;i<9;i++){box(x-11,y-98+5*i,23,3,0xc78858);box(x-9,y-98+5*i,16,1,0xffd894)}
 box(x,y-103,3,52,0xc5906c);box(x+2,y-100,2,45,0xffc678)
 for(let d of [-1,1]){
  box(x+20*d-2,y-69,4,31,ink);box(x+20*d-2,y-69,2,27,0xbb7960)
  oval(x+20*d,y-68,4,4,0x78483a);p(x+20*d,y-68,cream)
 }
 box(x-21,y-40,44,6,ink);box(x-20,y-40,42,2,0xffda92)
 lampBloom(x-3,y-78,28,56,0xff9649,.29)
}
function hearingRoom(t,screen){
 const copper=0x833c37,dark=0x341a30
 for(let j=0;j<19;j++){
  let x=j*26-4
  box(x,0,26,150,dark);box(x,0,23,99,0x582036);box(x+3,0,6,109,0x732639)
 }
 for(let k=0;k<5;k++)box(0,15+k*3,480,2,k%2?0xde8751:copper)
 panel(screen?70:164,4,155,22,ink,0xffb96a,0x782338,dark)
 center(screen?70:164,9,155,'雾港复核听证会',0xffdda5,2)
 for(let k=0;k<2;k++)for(let j=0;j<14;j++){
  const u=j*36+14-k*18,v=55+k*22+R(3*sin(t*1.4+j*11)),col=k?ink:0x351b2a
  oval(u,v,11,13,col);box(u-14,v+12,30,16,col)
  if(j%2)oval(u-7,v-6,8,7,col)
  path(j%3?0xee7843:0xf5ae56,u-11,v-4,u-8,v-11,u-3,v-12)
 }
 if(screen){
  for(let j=0;j<237;j++){
   let c=mix(0x6d3347,0xf09b62,.52+.27*cos(j*.21+t*.38))
   box(243+j,0,1,140,c)
   if(j%8===0)box(243+j,0,1,133,0x742337)
  }
  oval(347,45,13,19,0x783a40);oval(357,38,10,10,0x783a40)
  poly(0x783a40,314,110,319,77,342,56,361,62,377,80,383,111)
  for(let j=0;j<3;j++)box(238+j*4,0,2,137,j?copper:gold)
 }
 endWood(103,t,false)
 rollMic(screen?145:238,132,t)
 if(screen){
  shoeOn(344,129,0xb63230,34);shoeOn(375,133,0xcd3830,34)
  lampBloom(345,97,108,75,0xffc24a,.31)
 }else{
  sheetOf(297,95,75,75,0xe7ac73);lined(304,106,61,9,6,P.coffee)
  stampMark(321,115,'公示')
  lampEye(167,124,true,C.red,6);lampBloom(167,124,27,19,0xff481a,.44)
 }
}
fadeReel.open=t=>hearingRoom(t,false)
fadeReel.testify=t=>hearingRoom(t,true)
fadeReel.press=t=>{
 skyRoad(2,t,241,48,107)
 for(let j=0;j<2;j++){
  let x=j*456
  box(x,0,24,108,0x281b2b);box(x+4,0,16,111,0x914047)
 }
 railing(0,81,480,42);endWood(100,t,true)
 for(let j=0;j<15;j++){
  let x=ri(3,442),y=ri(88,137)
  panel(x,y,18,16,0x1f1a27,0x806d6d,0x3d354a,ink);type(x+3,y+1,'雾港市民晚上都好'[j%8],0xcb9282)
 }
 for(let j=0;j<4;j++)sheetOf(110+j*5,8+j*4,246,135,0xffdb94,621+j)
 const a=125
 type(a+14,27,'雾港晚报',P.mark,4);right(a+231,27,'雾港人自己办的报',P.coffee)
 box(a+11,44,223,1,ink);box(a+11,46,223,1,ink)
 center(a+7,53,233,'十七户，十七个名字',P.ink,4)
 for(let x of [a+11,a+64,a+113])for(let i=0;i<18;i++)box(x,75+4*i,ri(24,44),2,0x874b46)
 box(a+162,74,67,48,0x915846)
 for(let i=0;i<13;i++){let x=a+ri(168,223),y=ri(81,96);oval(x,y,4,5,0x522d37);box(x-5,y+5,10,21,0x522d37)}
 lampBloom(236,104,160,83,0xff952d,.16+.1*sin(t*.8))
}
function brassOffice(t,version){
 seed=634
 for(let j=0;j<5;j++)for(let i=0;i<7;i++){
  let x=i*70,y=j*30
  panel(x,y,69,30,ink,0x91665a,0x4e3347,0x29172b)
  box(x+15,y+6,40,10,0xae7456);box(x+17,y+7,36,7,0xe39d63);box(x+22,y+10,ri(12,25),1,wood)
  box(x+19,y+19,32,6,ink);box(x+20,y+20,31,2,gold)
 }
 endWood(79,t,false)
 if(version===1){
  for(let j=0;j<17;j++){
   const x=45+(j%9)*43+(j>8?14:0),y=j>8?81:25
   sheetOf(x,y,49,64,0xffdeaa,j+7)
   box(x+4,y+7,31,1,P.coffee);micro(x+16,y+14,idFor(j),P.ink)
   for(let i=0;i<5;i++)box(x+5,y+25+5*i,ri(19,32),1,0xb17557)
   box(x+25,y+47,10,10,P.mark)
  }
  lampBloom(219,60,167,129,0xffa547,.23)
  return
 }
 if(version===2){
  sheetOf(198,54,171,96,0xffdaa0)
  center(198,66,171,'录用通知书',P.ink,2)
  lined(216,87,141,5,7,0xad735b);stampMark(291,112,'电话局')
  oval(174,65,24,27,ink);oval(174,65,22,25,gold);oval(174,65,18,21,0x6d3943)
  oval(174,65,16,19,0x322339);path(cream,153,57,159,46,171,40)
  for(let j=0;j<3;j++){
   let x=134+23*j,y=82+j*3
   oval(x,y+8,11,12,ink);oval(x,y+7,9,11,gold);oval(x,y+7,5,6,wood)
   line(x,y+2,173,72,cream)
   box(x-2,y+15,5,31,gold);box(x-2,y+42,11,5,amberRoad);box(x-2,y+36,8,3,amberRoad)
  }
  return
 }
 for(let j=0;j<3;j++)sheetOf(119+4*j,48+j*3,171,91,0xf3b174)
 type(142,65,'主任任命状',P.ink,3);lined(142,88,130,5,6,P.coffee)
 stampMark(222,106,'雾港总局')
 let x=319,y=93+R(4*cos(t*.87))
 oval(x+3,y+35,47,5,0x341b28)
 panel(x-38,y+6,77,27,ink,0xff975f,0x832531,0x601532)
 box(x-35,y+25,71,4,0xb63235);box(x-32,y+12,65,1,amberRoad)
 poly(ink,x-24,y+7,x-10,y-16,x+11,y-16,x+25,y+7)
 poly(0x722138,x-19,y+4,x-7,y-16,x+9,y-16,x+20,y+4)
 oval(x,y-27,23,25,ink);oval(x-1,y-28,21,23,0x7e2734);oval(x-6,y-33,14,15,0xa73133)
 oval(x-9,y-39,7,3,0xff9960);box(x-11,y-9,22,5,0xe6964e)
 lampBloom(x-32,78,112,91,0xff982b,.28)
}
fadeReel.chief=t=>brassOffice(t,0)
fadeReel.backpay=t=>brassOffice(t,1)
fadeReel.desk=t=>brassOffice(t,2)
fadeReel.town=t=>{
 skyRoad(1,t,322,47,108);quay(t,1,319,108,162)
 // 不同窗户同时亮起。
 for(let j=0;j<8;j++){
  let x=-22+j*66,y=ri(18,77)
  panel(x,y,58,130,ink,0x9b594d,j%2?0x4a2142:0x532337,0x2f1231)
  for(let i=0;i<9;i++){
   let a=x+6+(i%3)*16,b=y+8+floor(i/3)*24,h=sin(j*18+i*t*.3)>.06
   box(a,b,12,18,ink);box(a+1,b+1,10,15,h?0xffbc78:0x71435c)
   if(h){oval(a+6,b+9,3,3,0x9c4744);box(a+3,b+12,6,4,0x92423f);lampBloom(a+6,b+9,16,22,0xff7e25,.27)}
   box(a+1,b+6,10,1,0x732438)
  }
 }
 for(let j=0;j<4;j++)wire(0,ri(4,53),480,ri(1,52),38+j*14,ink)
 box(0,124,480,31,0x271831)
 for(let j=0;j<12;j++){let x=47+35*j;socket(x,130,false,j%3===1,0xde3c35);lampEye(x,111,true,amberRoad,3);lampBloom(x,111,17,14,0xff4834,.29)}
}
fadeReel.nineteen=t=>{
 lateBoat(t,1,true)
 beam(0,123,480,29,ink,0x6a3343,0x552436,amberRoad)
 shoeOn(351,132,0xbe2b2a,43)
 panel(210,87,95,49,ink,0xb3543f,0x401929,0x221124)
 socket(234,111,false,false)
 lampEye(268,104,true,C.red,7);lampBloom(268,104,30,24,0xff7023,.35+.14*sin(t*3))
 center(250,117,39,'19',C.white)
 patchCord(42,139,167,114,19,0xb52a24);plugAt(167,114,0xe94a23)
}
