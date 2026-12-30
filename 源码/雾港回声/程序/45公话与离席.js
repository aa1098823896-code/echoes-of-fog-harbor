// 有缘擦肩的四种公话结尾。
function platform(t,dawn=true){
 skyRoad(dawn?4:8,t,170,58,98,26)
 for(let j=0;j<4;j++){
  const x=40+j*120
  box(x,2,5,99,ink);box(x+3,3,1,101,0xa86255)
  box(x-11,13,28,4,ink)
  wire(x,14,x+121,14,10,ink)
 }
 for(let k=0;k<3;k++)box(0,95+5*k,480,3,k===0?amberRoad:0x26182b)
 streetCar(510-mod(30*t+333,913),52,dawn?.8:.33)
 paving(3,105,230)
 for(let j=0;j<8;j++){let a=j*57+mod(t*12,57);box(a,119,19,1,0xf1a269)}
}
fadeReel.returncoin=t=>{
 platform(t,true)
 serviceLamp(23,23,99)
 // 编号小柜和领用的柜台，满手混着钥匙和零钱。
 for(let i=0;i<7;i++)for(let j=0;j<4;j++){
  let x=259+i*32,y=13+26*j
  panel(x,y,32,27,0x36182c,0xe08658,(i+j)%4?0x87333b:0x78382e,plum)
  box(x+6,y+4,21,8,0xffd898);micro(x+12,y+5,idFor(7*j+i),ink)
  oval(x+10,y+17,3,3,ink);box(x+19,y+15,8,2,amberRoad)
 }
 mechanic(222,110,t,-1,true)
 beam(119,97,361,16,ink,honey,wood,gold)
 box(119,112,361,46,0x472739)
 for(let i=0;i<16;i++)box(122+i*24,113,3,41,0x362033)
 roadSign(296,106,103,'寄存处')
 brassCoin(209,114,0xffd489,12);brassCoin(233,122,0xe19042,12)
 loftKey(152,116,true)
}
function benchRoad(x,y,w=126){
 for(let j of [x+12,x+w-14]){
  box(j,y-34,7,43,ink);box(j+4,y-30,2,37,wood)
 }
 beam(x,y-35,w,9,ink,0xa85e41,wood,gold)
 beam(x,y-24,w,9,ink,0xae6640,wood,honey)
 beam(x-5,y-8,w+10,10,ink,0xbc7140,wood,amberRoad)
}
fadeReel.townphone=t=>{
 skyRoad(0,t,279,48,78,20);quay(t,0,281,78,138)
 railing(0,87,480,31);paving(2,113,200)
 serviceLamp(436,44,83)
 booth(48,4,t,true);benchRoad(172,119,220)
 mechanic(155,130,t,1,true)
 catAt(197,110,t,ink,gold)
 for(let i=0;i<3;i++){
  let x=245+i*54,c=[0x88394a,0x465281,0xc25e28][i]
  oval(x,128,22,4,ink)
  for(let s of [-1,1]){
   let u=x+s*5,b=R(126+2*sin(t*4+i))
   box(u-3,106,6,b-106,0x2d2337);box(u-4,b-4,9,4,ink);box(u-4,b-1,8,1,0xee974a)
  }
  oval(x,99,13,13,ink);box(x-10,90,21,18,c)
  oval(x,80,12,12,ink);oval(x,81,9,10,0xec9966)
  box(x-4,86,8,3,0xce6843);box(x-1,86,4,1,0x53253a);box(x-9,83,4,2,0xe77453)
  oval(x-1,74,10,5,0x372238);box(x-9,77,7,4,0x352236)
  for(let b of [x-4,x+4])box(b,82,2,3,ink)
  if(i===1)for(let d of [-1,1])oval(x+d*10,77,5,6,0x27172a)
  poly(0xe6a166,x-12,92,x,95,x+12,92,x+10,105,x,107,x-12,104)
  box(x,95,1,12,wood);box(x-9,97,6,1,P.mark);box(x+3,98,6,1,P.mark)
  for(let d of [-1,1]){oval(x+11*d,97,4,6,ink);oval(x+11*d,97,3,5,c);oval(x+9*d,100,2,3,0xffbd85)}
 }
 lampBloom(235,72,125,90,0xffac47,.2)
}
fadeReel.mountains=t=>{
 skyRoad(9,t,381,37,114,24);summit(t,63);paving(9,127,361)
 for(let x of [13,46,153,412,447,471])pineRoad(x,126,ri(56,127),0x241c37,0x4c3853)
 for(let j=0;j<4;j++){let x=133+93*j;box(x,13+6*j,5,125,ink);wire(x,14+6*j,x+95,20+6*j,18,plum);lampEye(x+2,14+6*j,true,amberRoad)}
 booth(199,2,t,true,false)
 for(let j=0;j<3;j++)beam(184,25+j*5,85,6,ink,0x4d5d91,0x2e335c,0x8b8eba)
 roadSign(182,10,95,'山线试通',0x314673)
 mechanic(313,136,t,-1,true);serviceCase(351,134,true)
}
fadeReel.change=t=>{
 skyRoad(11,t,319,72,88,34);quay(t,11,327,88,145)
 railing(0,105,480,38)
 wire(0,13,480,1,24,ink);wire(0,8,480,6,20,ink)
 for(let j=0;j<12;j++){
  let x=45+35*j,y=14+R(sin((j+.78)/12*PI)*19)
  box(x,y-5,1,16,ink);const c=0xffbe68
  lampEye(x,y+11,true,c,5);lampBloom(x,y+11,26,22,c,.35+.14*sin(j*.18+t))
 }
 booth(52,-24,t,true)
 endWood(112,t,false)
 panel(181,65,119,74,ink,0xff9858,0x9b3b38,0x702238)
 sheetOf(187,70,52,62,0xffd184);sheetOf(241,70,53,62,0xffdea6)
 for(let j=0;j<7;j++)box(233,74+j*8,13,2,0x904631)
 type(191,77,'下一位',P.mark);lined(191,97,38,4,6,P.coffee)
 brassCoin(249,119,0xf6bf63,12);brassCoin(268,115,0xfad182,12)
 quayUmbrella(354,134,t,true);catAt(383,126,t,ink,0xff9d40)
 lampBloom(261,103,102,67,0xffaf57,.26)
 endRain(t,101)
}
fadeReel.farewell=t=>{
 platform(t,true)
 serviceLamp(204,28,98,false)
 benchRoad(50,130,125)
 box(397,8,7,135,ink);roadSign(344,12,115,'终点　余湾',0x472336)
 for(let i=0;i<5;i++)portWalk(t+i*4,mod(63*i+t*(8+i*2),391),126-i%2*6,i%2?0xd54533:0xe89755)
 catAt(89,121,t,ink,amberRoad)
}
fadeReel.leave=t=>{
 oldSpeaker(t,0,false)
 sheetOf(286,52,151,73,0xffdbaa,8);box(355,58,1,60,0xc88154)
 for(let j=0;j<4;j++)box(365,89+j*6,58,1,P.coffee)
 panel(403,58,23,26,P.mark,cream,0xea8759,cream)
 box(300,106,33,12,0xffdbaa)
 // 断开的红线
 patchCord(37,38,57,112,7,0xc3312a);plugAt(57,112,0xb62929);box(56,101,3,11,gold)
 for(let j=0;j<12;j++){
  let a=j/12*TAU,r=mod(t*11+ri(1,16),19)
  line(56+cos(a)*r,99+sin(a)*r,56+cos(a)*(r+3),99+sin(a)*(r+3),r<9?0xffe5a0:0xfe7636)
 }
 lampBloom(56,99,31,39,0xff9240,.32+.05*sin(3*t))
}
fadeReel.rent=t=>{
 doorScene(t,0)
 streetCrate(82,76,127,64);streetCrate(196,68,142,76,0x8a4235)
 sheetOf(211,75,75,38,0xffdca7);box(218,95,54,1,P.coffee);type(221,80,'转租启事',P.mark,1)
 tapeOn(226,69,36)
 catAt(135,76,t,ink,gold)
}
fadeReel.ill=t=>{
 skyRoad(4,t,151,43,95,28);endCurtains(t,true);endWood(100,t)
 redThermos(415,129,t);patientFlower(370,115,t,7)
 box(10,6,7,141,ink);box(25,95,289,7,0x5c607d)
 oval(99,112,89,31,0x998ca4);oval(102,106,84,29,0xffd8bb)
 for(let i=0;i<5;i++)line(52,101+i*6,101,109+i*3,0xdb9da1)
 poly(0xabbcd6,111,92,151,87,311,98,326,164,100,159)
 for(let i=0;i<7;i++)line(151+21*i,99,131+21*i,151,0xc8d4de)
 let a=257,b=76
 box(a-2,b,4,46,0x9b4630)
 for(let i=0;i<4;i++){
  let q=t*1.8+i*PI/2,r=q+1.13
  poly([0xee623b,0xdbaf53,0x8b5771,0xcf323c][i],a,b,a+cos(q)*28,b+sin(q)*28,a+cos(r)*21,b+sin(r)*21)
 }
 oval(a,b,4,4,0xffea99)
 lampBloom(114,38,161,107,0xffc68c,.33)
}
fadeReel.watch=t=>{
 platform(t,false)
 endRain(t,290)
 endWood(101,t,false)
 for(let j=0;j<9;j++){
  let x=129+j*6,y=20+j*4
  sheetOf(x,y,175,79,0xf1c187,j)
  micro(x+12,y+13,'208',ink)
  for(let i=0;i<13;i++)box(x+154+ri(-3,3),y+12+4*i,2,2,0x743348)
 }
 type(216,63,'雾港电车　单程',P.mark,1);box(199,82,131,1,P.mark)
 type(204,93,'环线　→　余湾',P.ink)
 stampMark(265,109,'未剪')
}

