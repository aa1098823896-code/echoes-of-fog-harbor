// 环线。窗里判读线路，窗外真有一班车。
function steelSpar(x,y,h,c=0x653944){
 box(x,y,10,h,ink);box(x+2,y,6,h,c);box(x+2,y,1,h,mix(c,putty,.45))
 for(let j=3;j<h-3;j+=13){box(x+3,y+j,4,3,ink);box(x+4,y+j,2,2,mix(c,amber,.53))}
}
function streetTram(x,y,t,stop=false){
 box(x+6,y+1,108,4,ink)
 path(ink,x+29,y+3,x+7,y-12,x+50,y-18,x+69,y-2)
 line(x+13,y-12,x+48,y-16,putty)
 box(x+2,y+3,114,4,ink);box(x+1,y+6,118,3,0xb5825a)
 panel(x,y+8,120,64,ink,0xeee3c0,0xcfb58d,0x533345)
 box(x+2,y+46,116,24,0xad3832);box(x+2,y+47,116,2,0xec692f)
 box(x+3,y+60,110,2,0xe99c41)
 box(x+2,y+63,116,3,0x752336)
 for(let i=0;i<5;i++){
  let a=x+6+22*i
  panel(a,y+12,20,32,ink,0x66434a,0x32304d,0xeee0a5)
  for(let j=0;j<25;j++)box(a+2,y+15+j,16,1,mix(0x40365a,stop?0xbe7765:0xf4a856,j/25))
  line(a+3,y+27,a+15,y+15,0x77718a);line(a+3,y+30,a+15,y+18,0x77718a)
  if(!stop&&(i+1)%3){oval(a+10,y+27,5,6,0x472737);oval(a+9,y+38,7,7,0x472737)}
  box(a+2,y+20,17,2,ink)
 }
 box(x+73,y+9,26,62,ink);box(x+75,y+10,22,59,0x62323c)
 for(let j=0;j<2;j++){
  let a=x+75+j*12
  box(a,y+12,10,55,0xbc6a3e);box(a+1,y+14,8,29,ink);box(a+1,y+46,8,18,0x883234)
  box(a+2,y+15,6,26,0x523543)
 }
 box(x+6,y+51,56,9,0xaa3a31)
 micro(x+14,y+53,'042  N',0xffda84);oval(x+59,y+55,4,4,0xefe5ae);p(x+59,y+55,0x794852)
 box(x+3,y+70,119,6,ink);box(x+1,y+71,120,2,0x504159);box(x+71,y+76,30,2,0x784449)
 for(let a of [x+19,x+48,x+105]){
  gearWheel(a,y+77,9,stop?0:t,0x635362)
  box(a-9,y+72,21,4,0x2e2135)
 }
 box(x+109,y+52,12,5,ink);box(x+113,y+52,7,4,stop?0xe38637:0xffdf78)
}
function railFloor(y,k=0){
 for(let x=-4;x<255;x+=17){box(x,y+2,8,26,0x2d1c2d);box(x,y+3,6,23,0x533744)}
 for(let a of [y+3,y+21]){
  box(0,a,250,6,ink);box(0,a,250,2,k?0x948288:0x846370)
  for(let j=0;j<23;j++)box(ri(0,249),a,ri(2,16),1,0xc68c73)
 }
}
function toolChest(x,y,w,h){
 panel(x,y,w,h,ink,0xefa06a,0x763446,0x302034)
 box(x+1,y+2,w-2,2,0xb74734);box(x+2,y+h-5,w-4,3,0x562539)
 for(let i=0;i<3;i++){
  let u=y+5+7*i
  box(x+4,u,w-8,6,0x9d4338);box(x+9,u+1,w-18,2,0xeaa763)
 }
}
makeSet(12,[0x635368,0x8f544a,0x433545,1],[119,31,0xffbe68],[127,7,119,44,6],[[134,65],[212,105],[55,97],[182,133]],
 [[94,-1,'knock'],[173,1,'repair'],[121,1,'clean'],[153,-1,'raise']],
 [[6,38,48,47,'四十二路','一半的窗玻璃没有换。仔细瞧，从里面往外划了一道小人牵手的图。'],[174,53,57,37,'考勤牌','空的那三格用纸包住，揭开还可以看见字。'],[11,120,34,32,'车轮','防锈漆只刷在看不见的地方，向外的这一面让盐蚀出一道雪线。']],
 s=>{
  railFloor(110,1)
  for(let a of [3,119,235])steelSpar(a,0,122)
  for(let x=8;x<246;x+=54){path(ink,x,5,x+27,23,x+54,4);path(0x815854,x,4,x+27,22,x+54,3)}
  box(0,3,250,3,ink);box(0,22,250,3,ink)
  streetTram(-19,28,s.t,true)
  shortCord(69,5,166,31,10,ink)
  lampRail(99,28,53,0xffcd82)
  triangleLight(123,31,129,58,0xff9a47,.13)
  panel(174,53,57,37,ink,amber,0x60394a,0x362437)
  for(let j=0;j<10;j++){
   let x=179+10*(j%5),y=58+15*floor(j/5)
   box(x,y,8,11,0x291f31)
   if(j!==3&&j!==4&&j!==9){box(x+1,y+1,6,9,putty);box(x+2,y+4,4,1,copper);p(x+3,y,0xb53538)}
  }
  tableAt(170,105,82);jars(180,105,2);gearWheel(229,98,8,s.t*.04)
  line(140,0,140,44,ink);line(144,0,144,48,amber)
  box(135,44,12,11,ink);box(134,45,14,6,0xe18530)
  path(putty,140,51,141,60,148,62,151,57)
 },s=>{
  railFloor(145,1);toolChest(184,126,46,32);toolChest(218,143,41,32)
  gearWheel(25,140,18,0,0x694355);gearWheel(51,151,14,0,0x8f5652)
  box(6,151,75,7,ink);box(7,151,74,2,copper)
  for(let a of [64,164]){line(a,140,a+18,123,0x372339);box(a+11,126,6,3,amber)}
 })
function oldClock(x,y,r,a,plain=false){
 if(!plain){
  panel(x-r-2,y-8,2*r+5,r*3+6,0x311e28,0xdc8b44,0x794034,0x532638)
  box(x-r+1,y+5,2*r-1,r*2+3,0x352338)
  let q=x+R(sin(a*2)*r*.58)
  line(x,y,q,y+2*r+1,amber);oval(q,y+2*r+1,4,4,0xdd8341);p(q-1,y+2*r,cream)
 }
 dialArt(x,y,r,a*.0025,0xffdfa6)
 let z=a*.26
 line(x,y,x+(r-3)*sin(z),y-(r-3)*cos(z),0x843643)
}
makeSet(13,[0x5c3244,0x81413b,0x734747,0],[85,35,0xffb657],null,[[46,96],[197,89],[224,134],[138,106]],
 [[104,-1,'repair'],[140,1,'dial'],[80,1,'seat'],[169,1,'raise']],
 [[154,11,62,34,'双子钟','两只时针都慢一分钟。严石说，这是替赶车的人留的。'],[8,94,45,30,'抽屉','一阵风响，里面有十七只怀表跟着一起动。'],[50,82,29,27,'放大镜','用旧电车票卷成的纸圈，让它不会卡在桌缝里。']],
 s=>{
  box(2,6,246,75,0x432939)
  for(let i=0;i<8;i++){let x=i*31+14;oldClock(x,i%3===0?26:24+i%2*10,i%3===1?10:13,s.t+35*i,i%3===0)}
  for(let x of [11,50,98,146,194]){box(x,70,28,2,ink);oldClock(x+14,59,9,s.t+5*x,true)}
  for(let x of [0,239]){box(x,0,11,138,ink);box(x+2,0,6,138,wood)}
  for(let i=0;i<20;i++){
   let x=i*13
   box(x,0,13,10,i%2?0x742739:0xca7652)
   oval(x+6,9,6,4,i%2?0x742739:0xca7652)
  }
  lowCabinet(6,92,54,40,0x8a4f32);lowCabinet(179,93,69,41,0x974e35)
  box(43,72,10,21,0x65364c);booksAt(191,92,6)
  tableAt(49,109,129,36,0xa36142,0x673b42);paperStack(87,108,43,2)
  for(let i=0;i<23;i++){let x=ri(90,155);box(x,ri(103,108),2,1,pick([putty,copper,ink]))}
  oval(62,95,10,10,ink);oval(62,95,9,9,0xcf8853);oval(62,95,8,8,0x676076);line(56,97,63,88,putty);line(59,98,62,94,0xad9892);heavy(68,101,74,107,1,wood)
  ceilingLight(81,33,0x77343b,true);triangleLight(81,36,114,39,0xffba53,.19)
  for(let x of [160,166])line(x,0,x,99,0x92604e)
  gearWheel(163,92,9,s.t*.4,0xa9834c)
 },s=>{
  tableAt(166,130,97,41)
  for(let i=0;i<3;i++){let x=183+23*i;oldClock(x,119-i%2*6,10,s.t+i*7,true);box(x-4,129,9,2,copper)}
  gearWheel(213,156,18,s.t*.7,0xc88043);gearWheel(184,154,11,-s.t*.7,0xcc8941)
  panel(-6,135,61,26,ink,0xbc714b,0x513145,wood)
  for(let i=0;i<4;i++){let x=6+i*13;dialArt(x,146,6,1+i,putty);box(x-1,138,3,2,gold)}
 })


function blackboardAt(x,y,w,h,words){
 panel(x,y,w,h,ink,0xdb985f,0x784136,0x392039)
 box(x+4,y+4,w-8,h-8,0x322d43)
 if(words)signage(x+8,y+8,words,0xffd289,1)
 for(let j=y+24;j<y+h-6;j+=6){
  box(x+6,j,w-12,1,0x735a60)
  for(let a=x+9;a<x+w-14;a+=15)box(a,j+3,ri(4,9),1,ri(0,2)?0xb29680:0xda5f47)
 }
 box(x+w-24,y+h-5,12,2,putty)
}
function stampHolder(x,y){
 box(x-10,y-5,21,6,ink);box(x-9,y-5,17,3,0x974239)
 for(let i=0;i<3;i++){let a=x+i*6-6;box(a-1,y-12,3,7,0xb0653c);oval(a,y-13,3,3,i%2?0xb53a31:0x4f3d43);p(a-1,y-14,putty)}
}
makeSet(14,[0x714844,0xa55a3e,0x603941,0],[148,20,0xffe590],[5,18,125,65,5],[[136,100],[62,65],[195,98],[212,65]],
 [[157,-1,'stamp'],[80,1,'write'],[194,1,'read'],[112,-1,'listen']],
 [[172,14,74,55,'站牌','“白沙”两个字被涂掉了。上面写着桥东，下面也写着桥东。'],[18,11,59,60,'三号站台','到站后，司机会把车朝前再挪一截，让后门也对准雨棚。'],[125,85,32,20,'印章座','一只印章刚拆了橡皮。留下来的空柄上也有红印子。']],
 s=>{
  let t=mod(s.m,33),x=t<9?R(-115+112*ease(t/9)):t<23?R(-3+7*ramp(t,12,14)):R(4+137*ease((t-23)/10))
  windowTo(8,21,119,58);streetTram(x,31,s.t)
  for(let a of [27,54,80,107])box(a,15,2,68,0x623a42)
  box(8,30,119,3,0x562937);windowTo()
  box(6,4,117,7,ink);box(9,10,112,1,0xdd893f)
  for(let i=0;i<12;i++)box(9+i*9,11,6,7,0xb13d32)
  box(52,10,22,19,ink);signage(57,13,'三',putty)
  blackboardAt(172,14,74,55,'桥东')
  box(179,36,53,25,0x342f42)
  signage(208,25,'白沙',0xd5ac9e,0,false,.47)
  for(let j=0;j<3;j++)line(206,33+2*j,234,26+3*j,0xcd603c)
  signage(180,44,'桥东',0xffd289,1)
  box(212,51,17,1,0xe5905b);path(0xe5905b,225,48,229,51,225,54)
  wallArt(136,25,32,42,0xe2b575,2)
  dialArt(153,13,11,s.m*PI/360,cream)
  lampRail(115,6,30,0xffd671)
  lowCabinet(176,98,75,34,0x693440)
  for(let i=0;i<6;i++)box(211+i*5,79+ri(-4,4),4,19,pick([0xf3d081,0xb13731,plum]))
  tableAt(46,105,111,41,0x92583a,0x743a35)
  stampHolder(137,104);paperStack(79,105,38,3)
  box(86,98,19,2,0x643743);box(94,98,6,1,0xc13739)
  box(26,87,13,19,0x973831);box(32,60,2,27,wood);poly(0xbf3129,33,63,59,66,33,76)
 },s=>{
  tableAt(-4,122,76,53)
  box(0,130,66,41,0x462436)
  for(let j=0;j<3;j++){let b=133+j*12;panel(4,b,56,12,ink,0x9a5437,0x663543,plum);box(28,b+4,9,2,amber)}
  paperStack(14,122,32,4);phial(58,121,0x5966a1)
  for(let a of [169,237]){
   box(a-2,96,6,66,0x432032);box(a-1,98,2,64,0xd58642);oval(a,96,5,5,ink);oval(a,94,4,4,gold)
   oval(a,160,8,3,ink)
  }
  for(let j=-2;j<=2;j++)shortCord(170,107+j,237,107+j,19,j===-2?0xf75539:0x982334)
  paperPlane(96,145,0xebcfa6)
 })
function railSignal(x,y,on=0){
 box(x-2,y,5,57,ink);box(x-1,y,1,54,copper);box(x-7,y-2,15,35,ink)
 for(let i=0;i<2;i++){
  oval(x,y+i*15+8,6,6,0x46323b);oval(x,y+i*15+8,4,4,i===on?(i?0xffb534:0xf13923):0x653943)
  if(i===on){p(x-1,y+i*15+7,putty);spotlight(x,y+i*15+8,11,11,0xff8129,.31)}
 }
}
function leverAt(x,y,k=0,t=0,hand=null){
 let u=x+R(sin(t)*11),v=y-30
 if(hand){const [tx,ty,f]=hand;u=R(lerp(u,tx,f));v=R(lerp(v,ty+2,f))}
 box(x-8,y-8,17,10,ink);box(x-6,y-6,13,6,0x7f5245)
 heavy(x,y-8,u,v,2,ink);line(x-1,y-8,u-1,v,0xce9470);oval(x,y-8,5,5,0xbc7446);oval(x,y-8,3,3,plum)
 box(u-4,v-6,9,8,ink);box(u-3,v-5,7,5,k?0xe39934:0xd33f30);box(u-3,v-6,7,1,cream)
 if(x===148&&k===2){
  for(let i=0;i<3;i++)line(u-3,v+i*2-5,u+3,v+i*2-3,i===1?0xcd8d67:0xffe7bc)
  shortCord(u-4,v-4,u+5,v-3,10,0xc86d43)
 }
 if(hand&&hand[2]>.84){oval(u-1,v-2,3,2,0xd47753);box(u-2,v-3,5,2,0xf1b683);p(u+1,v-4,cream)}
}
makeSet(15,[0x453e59,0x774954,0x47435a,1],[54,29,0xffa65a],[45,6,203,93,4],[[73,106],[186,118],[27,98],[129,59]],
 [[138,1,'tug'],[94,-1,'bell'],[165,-1,'look'],[75,-1,'call']],
 [[198,18,21,37,'信号灯','两只灯泡，一只亮了七年，一只刚换。原本那只被带回家当了夜灯。'],[23,62,17,58,'水线','第五格边上刻着一对挨着的脚印。水涨到这里，乘客必须下车。'],[132,90,34,39,'扳道杆','握柄缠了块没什么弹性的布，能把手腕整个兜住。']],
 s=>{
  windowTo(47,9,197,86)
  for(let j=0;j<4;j++){
   let x=25+j*65
   box(x,63,8,39,ink)
   for(let i=0;i<3;i++)path(0x5d3951,x,63+i,x+32,31+i,x+65,63+i)
   for(let u=x;u<x+65;u+=8)line(u,63,u,64-R(32*sin((u-x)*PI/65)),0x423047)
  }
  box(45,62,205,5,ink);box(45,61,205,1,copper);box(45,69,205,2,0x844d4a)
  for(let i=0;i<35;i++)box(ri(40,248),ri(75,94),ri(2,9),1,pick([0xaa7666,0x64425b,0x725472]))
  for(let x of [93,141,190]){box(x,5,4,92,0x643142);box(x,5,1,94,amber)}
  railSignal(208,20,mod(s.m,13)<7?0:1)
  windowTo();steelSpar(36,0,124,0x75483b)
  wallArt(2,15,32,43,0xe6c588,2);tableAt(0,103,96)
  box(28,61,6,62,0xffc063);for(let i=0;i<13;i++)box(28,62+5*i,i%2?3:5,2,ink)
  box(54,52,2,44,0x8d6e57);line(62,0,62,85,0xdeb879);box(60,81,5,6,copper)
  ceilingLight(53,17,0x943936,true)
  paperStack(69,103,22,2);railFloor(121)
  box(171,89,79,5,ink);box(171,89,76,1,0xde8b57)
 },s=>{
  tableAt(98,130,156,43,0x8b4a3f);box(98,138,152,39,0x342132)
  for(let i=0;i<7;i++){let x=108+i*20
   const a=s.cast[0],hand=i===2&&a?.habit&&!a.wire&&a.joints?[...a.joints.arms[1].slice(4),a.habit.k]:null
   if(!hand)leverAt(x,129,i%3,i===2&&a?.post==='tug'?a.t*1.4:sin(i*2)*.72)
   box(x-6,140,14,9,ink);micro(x-3,142,'0'+(i+1),putty)
  }
  oval(40,152,30,7,ink);box(12,128,55,23,0x423247);oval(39,128,27,7,0x8f6252);oval(39,128,24,6,0x5a7397)
  for(let j=0;j<3;j++)box(24+j*7,127+R(3*sin(j+s.t)),9,1,putty)
  path(0xb7a696,15,130,19,109,56,109,63,130)
 })

