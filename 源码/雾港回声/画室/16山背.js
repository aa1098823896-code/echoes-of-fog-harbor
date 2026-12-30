// 山背区。远山、晒谷场与水箱的三种水线。每一格都直接落在镜头原格。
function mountainView(s,x,y,w,h,sun=0){
 let L=daylight(s.m/60,s.d)
 const c=(b,n,g)=>mix(mix(n,b,L.day),g,.7*L.warm)
 seed=22148
 windowTo(x,y,w,h)
 for(let j=0;j<h;j++)box(x,y+j,w,1,mix(c(0x638bb8,0x292052,0xcc5664),c(0xffdda1,0xe77278,0xffba6b),j/h))
 if(L.day<.26)paintMoon(x+R(w*.69),y+R(h*.24),6,L,0xffedbe)
 else if(sun&&L.clouds<.69)oval(x+R(w*.74),y+R(h*.26),8,8,0xffdd9a)
 for(let j=0;j<12;j++){
  let a=mod(L.wind*s.t*.15+ri(0,w),w+45)-34+x,b=y+ri(3,R(h*.31))
  box(a,b,ri(9,39),1,c(0xc4cde0,0x65557f,0xf5be92))
 }
 for(let j=0;j<3;j++){
  let top=[c(0x8686a6,0x474369,0x9b6578),c(0x5b6883,0x353057,0x8c4f5b),c(0x435772,0x27213e,0x583349)][j]
  for(let i=0;i<w;i++){
   let layer=sin(.056*i+j*4)+sin(.098*i+j*.21)*.5+sin(.26*i+j)*.15
   let b=R(h*(.41+j*.17+layer*.125))+ri(-1,1)
   box(x+i,y+b,1,h+8,top)
   if(j===2&&i%8===2){
    let v=x+i,n=y+b,r=ri(7,17)
    poly(top,v-4,n+5,v,n-r,v+4,n+5)
    if(i%3===1)box(v,n-4,2,2,amber)
   }
  }
 }
 for(let j=0;j<3;j++){
  let a=x+R(w*(.33+j*.15)),b=y+R(h*.8)+ri(-5,5)
  box(a,b,13,8,c(0xe9bd90,0x583950,0xd78061));box(a+8,b-6,3,6,wood)
  poly(0x793044,a-2,b,a+6,b-6,a+14,b);box(a+6,b+1,3,4,0xf6a345)
  for(let i=0;i<5;i++)box(a+8+R(sin(i+s.t)*2+i*L.wind*.28),b-9-2*i,2+i,2,0x998391)
 }
 weatherPane(x,y,w,h,L,s.t)
 windowTo()
}
function pressurePipe(x,y,u,v,r,tint){
 let k=x===u
 for(let j=-r;j<=r;j++){
  let c=j===-r||j===r?ink:j===-r+2?mix(tint,putty,.55):mix(tint,ink,.05+.46*abs(j/r)+.23*j/r)
  line(x+(k?j:0),y+(!k?j:0),u+(k?j:0),v+(!k?j:0),c)
 }
 if(k)for(let a=y+8;a<v;a+=41)panel(x-r-3,a,2*r+7,6,ink,0xd38054,tint,wood)
 else for(let a=x+4;a<u;a+=39)panel(a,y-r-3,6,2*r+7,ink,0xc88c6a,tint,wood)
}
function rippleAt(x,y,t,c=0x97c7da){
 for(let j=0;j<9;j++){
  let a=R((t*19+.6*j)%17),b=y+R(3*sin(j))
  if(j%3===0){p(x-a,b,c);p(x+a,b,c)}
 }
}
makeSet(36,[0x304568,0x523956,0x374357,4],[162,23,0xffba6d],[9,6,84,58,2],[[75,110],[127,63],[178,105],[218,138]],
 [[119,-1,'wheel'],[151,1,'tap'],[77,-1,'listen'],[164,1,'call']],
 [[9,6,78,57,'高窗','有过一回山洪。玻璃最底下的窗格里一直卡着一只脱了色的雨靴。'],[105,33,34,35,'压力计','这头说话，那头的指针就往下掉。静下来看，指针还是偶尔会轻轻一跳。'],[183,113,48,30,'搪瓷盆','盆底仔细磨掉了一片漆。他说声音从这里穿过的时候，能听得特别清楚。']],
 s=>{
  mountainView(s,9,6,84,58,1);box(49,5,3,60,0x39436a);box(10,26,82,3,0x4c3047)
  pressurePipe(207,0,207,106,13,0x587798)
  pressurePipe(8,80,244,80,10,0x994542)
  pressurePipe(25,76,25,135,13,0x596e87)
  pressurePipe(121,0,121,81,11,0x45657e);pressurePipe(235,-5,235,132,6,0xa3523f)
  for(let j=0;j<3;j++)dialArt(91+j*31,50,14,2.2+.21*sin(s.t+j)+(j===1?.36*ramp(sin(s.t*2),.93,1):0),0xe6ac82)
  gearWheel(35,84,20,s.t*.6,0xab3631)
  lampRail(155,13,31,0xff9f54)
  panel(170,28,34,89,ink,0xef9043,0x675769,0x432436)
  glassVial(178,39,R(21+10*sin(s.t*.37)),s.t)
  for(let j=0;j<3;j++)oval(177+10*j,94,3,3,j===1?0xff3e24:copper)
  toolChest(4,110,64,35)
  gearWheel(95,91,14,s.cast[0]?.post==='wheel'?s.t*.6:0,0xc54935)
  shortCord(2,2,178,7,18,0x1c2237)
 },s=>{
  let d=mod(s.t*.88,1)
  box(205,88,9,6,0x452839);line(205,94,214,94,copper);oval(209,95+R(d*d*32),1,2,0xb7ddde)
  oval(209,136,23,8,0x36304a)
  poly(0x8e8890,185,123,230,123,225,137,192,137)
  oval(208,123,23,6,0xd3b8a2);oval(208,123,20,4,0x375573);rippleAt(209,122,s.t)
  for(let i=0;i<2;i++)pressurePipe(i*161,157,83+i*161,157,10,0x587596)
  box(82,148,82,25,0x252037)
  for(let j=0;j<10;j++)box(87+j*8,147,4,25,0x5b4a59)
  for(let j=0;j<4;j++)box(82,148+7*j,84,1,0x916952)
 })
function riceTub(x,y,r=16,c=0x914731){
 let h=R(r*1.2)
 panel(x-r,y-h,r*2,h,ink,0xd49150,c,0x452035)
 oval(x,y,r,3,ink);oval(x,y-2,r-1,3,c)
 for(let a=-r+4;a<r;a+=5)box(x+a,y-h,1,h,mix(c,ink,.55))
 for(let i of [-h+6,-4]){box(x-r-1,y+i,2*r+3,3,0x452435);box(x-r,y+i,2*r,1,0xd7813f)}
 oval(x,y-h,r+1,5,ink);oval(x,y-h-1,r,5,0xf2b15b)
 let a=y-h-1
 poly(0xf2b35d,x-r+1,a,x,a-r*.51,x+r-2,a)
 for(let j=0;j<r*3;j++){let k=ri(-r+2,r-2);box(x+k,a+ri(-3,3)-R((r-abs(k))*.22),2,1,pick([0xffebb0,0xffd783,0xc06d34]))}
}
function husk(x,y,r,t,c){
 for(let i=-3;i<=3;i++){
  let u=x+R(i*r*.19+sin(t+i)*2),b=y-r+abs(i)*2
  line(x,y,u,b,0x975330)
  for(let j=0;j<8;j++){
   let z=R(u+j*.8*i*.39)
   oval(z+j%2,b+j*2,1,2,j%3?c:0xe0a242)
  }
 }
 box(x-4,y-8,9,3,0xd33a27)
}
makeSet(37,[0x7b423a,0xb06137,0x79433b,0],[180,31,0xffb448],[53,7,142,80,3],[[162,122],[46,101],[204,97],[123,115]],
 [[142,1,'pour'],[115,-1,'weigh'],[79,-1,'sort'],[146,1,'shovel']],
 [[5,24,54,46,'五谷束','一把没脱壳的谷子，扎着五种不同的穗头。'],[92,47,64,30,'晒场','晒谷布上放了几块红砖。气象员打电话来的时候，屋里的人就把砖块挪到墙根。'],[156,95,31,30,'木斗','斗底写着别人家的号码。只有粮食见底才能看见。']],
 s=>{
  mountainView(s,54,7,140,81,1)
  for(let j=0;j<27;j++)box(54,61+j,141,1,mix(0xc57437,0xe9a24a,j/27))
  for(let j=0;j<8;j++)line(81+j*14,60,61+j*19,88,0xffbe65)
  box(91,70,34,11,0xe7bd8a);box(91,70,6,4,0xb04530);box(114,77,7,3,0x973c29)
  for(let a of [13,50,191,231])steelSpar(a,0,130,0x743334)
  box(2,9,247,8,0x502531);box(0,10,250,2,0xbb6942)
  for(let a of [30,65,178,214]){
   box(a,13,2,17,wood)
   for(let i=0;i<(a===30?5:3);i++)husk(a+5*i,59+i*4,30+i,s.t*.55,a===30?[0xfcd680,0xc36a2a,0xe49d4a,0xe37b2b,0xffb849][i]:0xf5bc5b)
  }
  shortCord(23,7,222,14,12,0xa86440);ceilingLight(136,18,0xb53c22,true)
  tableAt(10,101,78);counterScale(67,100,s.t)
  for(let i=0;i<3;i++)riceTub(211+i*15,120+i*6,20-i*2,0x864334)
  for(let j=0;j<3;j++)mailBag(22+j*14,135,0xcc7f40)
 },s=>{
  tableAt(94,119,95,41,0xc46b38,0x854333)
  riceTub(171,119,13);riceTub(117,119,9)
  for(let i=0;i<40;i++){let a=ri(16,230),b=ri(143,164);box(a,b,ri(1,3),1,0xcc873b)}
  for(let j=0;j<4;j++)riceTub(j*28-14,167,17+3*(j%3))
  riceTub(211,171,24);husk(239,164,42,s.t,0xe08a41)
  if(s.cast[0]?.post==='pour'&&sin(s.cast[0].t*2.8)<.24)for(let j=0;j<4;j++)box(166+R(sin(j+s.t*3)),98+mod(j*4+s.t*22,8),2,1,putty)
 })
function classroomDesk(x,y,w,k=0){
 let c=k%2?0xb45e42:0x9c5337
 tableAt(x,y,w,37,c,0x763442)
 panel(x,y+8,w,15,ink,0xc57a55,0x7d3e37,0x512530)
 box(x+4,y+11,w-8,6,0x502735)
 if(k%3)box(x+8,y+12,19,4,k%4===1?0xd15247:0xd4a77b)
 if(k%4!==2){paperStack(x+9,y-1,21,2);line(x+14,y-5,x+27,y-2,0xc83a33)}
}
makeSet(38,[0x77605b,0x854937,0x66413f,2],[67,21,0xf9b46b],[166,8,75,74,3],[[61,109],[154,63],[201,102],[130,147]],
 [[92,-1,'write'],[126,1,'raise'],[169,1,'read'],[148,-1,'talk']],
 [[11,17,85,56,'黑板','算术题旁边一行刚学会的字，回家。家字被人用袖子擦得只剩了屋顶。'],[170,36,65,41,'粉笔画','有人拿湿粉笔在窗玻璃上画了下山的路。路的尽头有一行点。'],[98,124,60,37,'第二十八座','桌板背面有人写着，明晚来。字没干就翻过来了，印在裤子上。']],
 s=>{
  mountainView(s,166,8,75,74)
  for(let a of [184,208,229])box(a,8,2,74,0x653645)
  box(166,22,75,2,0x48233c);path(putty,174,40,193,55,180,61,209,73,221,67)
  for(let j=0;j<6;j++)p(219+j*2,68+j,putty)
  panel(9,14,145,67,ink,0xcb8849,0x313045,wood)
  box(13,18,137,59,0x333249)
  signage(20,26,'三　四　五',0xf2d7bb,1)
  signage(19,46,'六　七　八',0xe99373,1)
  for(let j=0;j<6;j++)for(let i=0;i<6;i++)p(98+i*9,23+j*9,0x98908c)
  // 教室里先练排数，案结之后才把答案画到黑板上。回看与对照片看镜头时刻，不读取将来的解题结果。
  let cells=s.response>=0?caseOf(39).puzzle[1]:['10000','11000','11100','11110','11111']
  for(let j=0;j<5;j++)for(let i=0;i<5;i++)if(cells[j][i]==='1')box(100+i*9,25+j*9,6,6,(i+j)%3?0xe4c1a4:0xfa9662)
  box(11,77,145,5,0x955640);box(42,76,15,3,0xf2d3ad);box(62,74,23,6,0x994345)
  box(0,5,250,4,0x623346);lampRail(36,8,78,0xffc173)
  tableAt(0,106,83,39);floweringPot(17,105,32,0);booksAt(48,106,4)
  tableAt(184,104,71,39);paperStack(206,104,31,4);littleFan(194,83,s.t*.64)
 },s=>{
  classroomDesk(-10,128,66,2);classroomDesk(100,134,55,3);classroomDesk(190,123,66,1)
  classroomDesk(40,152,68);classroomDesk(153,154,58,5)
 })
function chairAt(x,y,c,back=35){
 for(let a of [x,x+19]){box(a,y-back,4,back+17,ink);box(a+1,y-back+2,2,back+13,c)}
 panel(x,y-back,23,9,ink,0xdc8e51,c,wood)
 for(let j=0;j<3;j++)box(x+6+j*5,y-back+9,2,back-9,c)
 panel(x-2,y-3,29,7,ink,0xdd8747,c,plum)
}
function keySlots(x,y,u,v){
 panel(x,y,u*14+7,v*14+6,ink,amber,0x653448,wood)
 for(let i=0;i<u;i++)for(let j=0;j<v;j++){
  let a=x+3+i*14,b=y+3+j*14
  panel(a,b,14,14,ink,0x97574b,0x542a3b,0x39142b)
  if((i+j+4*i*j)%3!==0){
   oval(a+6,b+4,2,2,0xf5b552);p(a+6,b+4,0x6d3439)
   box(a+6,b+5,1,6,0xe9943b);box(a+7,b+9,3,1,0xe77638);box(a+3,b+7,3,4,(i+j)%2?putty:0xda4836)
  }else box(a+5,b+4,3,1,0xfaac4e)
 }
}
makeSet(39,[0x73364a,0xa4483b,0x763f39,0],[150,37,0xffad4b],[9,11,85,82,2],[[130,114],[206,97],[54,108],[176,125]],
 [[142,-1,'write'],[79,-1,'seat'],[175,1,'sort'],[112,-1,'call']],
 [[157,9,90,62,'钥匙墙','最后一把钥匙比别的都新，红线还没系好。'],[19,93,48,46,'空椅子','木椅上拴了只园艺牌，坐在这儿的客人，星期天要浇两次水。'],[102,103,30,51,'黄铜铃','小孩子够不到柜台。铃上便拴了一根细线，末端垂在桌下，只有小孩够得着。']],
 s=>{
  mountainView(s,9,11,85,82,1)
  stageVelvet(0,3,24,91,0x863347,false,.33);stageVelvet(74,3,27,91,0x8c283a,false,.17)
  box(8,9,85,5,0xa36b41);box(48,11,3,79,wood)
  keySlots(157,10,6,4);oldClock(130,35,15,s.t,true)
  redLantern(105,38,10,s.t,2)
  wallArt(111,54,28,28,0x87506d,1)
  tableAt(152,98,101,47);floweringPot(228,98,34,1);booksAt(185,98,4)
  chairAt(34,131,0x9e6549,39);floweringPot(45,129,18,0)
  box(0,90,250,4,0x633248)
 },s=>{
  tableAt(96,115,158,69,0xcf773f)
  paperStack(156,114,26,5)
  box(93,123,164,56,0x763234)
  for(let i=0;i<5;i++)panel(95+32*i,125,29,51,0x34182b,0xb1543b,0x894334,0x542235)
  box(147,131,54,24,0x482438);box(149,132,50,21,0xf8ba68)
  signage(155,137,'有空房',0x7e2439,2)
  oval(117,113,9,3,0x321733);oval(117,111,7,4,0xf3a446);box(116,105,3,4,putty);p(113,109,putty)
  path(0xe6a365,118,109,110,117,112,137,107,149);oval(107,149,2,3,0xe94236)
  for(let j=0;j<4;j++)shortCord(210+j*2,108,249,91+j,19,ink)
  mailBag(14,153,0x714056);parcelAt(21,139,39,21,0xba5a39,1)
 })

