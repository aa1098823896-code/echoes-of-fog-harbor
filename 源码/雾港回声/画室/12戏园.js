// 戏园里。灯、镜中人、旗、悬丝都在现场的同一格子上作画。
function stageVelvet(x,y,w,h,c=0x8a2036,pulled=false,wind=0){
 for(let j=0;j<h;j++){
  let t=j/h,u=pulled?.71+.2*cos(t*4.65)+.025*sin(t*6+wind*.5):.99,k=R(abs(w)*u)
  for(let i=0;i<k;i++){
   let l=sin(i*16*PI/k+sin(t*2.8)*.8)*.76+sin(i*7*PI/k)*.43
   let b=l<-.42?0x391934:l<.09?mix(c,ink,.3):l>.8?mix(c,0xf65839,.55):c
   p(x+i*Math.sign(w),y+j,t>.975?amber:b)
  }
 }
}
function porcelainFace(x,y,k,dir=1){
 oval(x,y,10,12,ink);oval(x,y-1,9,11,k?0xe3b789:0xf7d7b5);oval(x,y-5,10,6,ink)
 for(let d of [-1,1]){
  let u=x+4*d
  line(u-d,y-1,u+3*d,y-3,k===1?ink:0xac2337)
  box(u-1,y,3,1,0x2b172d)
  box(u-1,y+2,3,2,k===1?0xd94b33:0xdd7758)
 }
 box(x-2,y+6,5,1,0x9e283f)
 oval(x-8,y-8,3,4,k?0xc2343b:0x5277a0);oval(x+8,y-8,3,4,0xd04444);p(x,y+1,wood)
}
function vanity(x,y,t,a){
 panel(x,y,81,80,ink,0xefad6e,0x954134,0x4b2736)
 panel(x+8,y+8,65,64,0x311630,0x5d2c3d,0x60405a,0xeba66f)
 box(x+11,y+11,59,58,0x43334c)
 box(x+13,y+15,15,41,0x853346);box(x+14,y+16,8,32,0x89434d)
 shortCord(x+24,y+16,x+67,y+19,10,0xd78867)
 for(let i=0;i<5;i++){let u=x+31+7*i;box(u,y+18+R(8*sin(i*.5)),3,9,i%2?0xf59959:0xd34544)}
 if(a&&a.x<147){
  let u=x+42+R((a.x-103)*.37)
  poly(0x933147,u-12,y+68,u-8,y+58,u-1,y+53,u+13,y+57,u+16,y+68)
  oval(u-2,y+46,10,12,0x25182c);oval(u,y+46,8,10,0xebae86);oval(u+5,y+39,7,6,ink)
  oval(u-5,y+38,5,6,ink);oval(u-9,y+40,4,3,0xb5363f)
  box(u-5,y+46,4,1,ink);box(u+3,y+46,3,1,ink)
  box(u-7,y+48,5,2,0xd96545);box(u-2,y+52,3,1,0xad3938)
  if(a.post==='paint')line(u+16,y+62,u+3,y+51+sin(t*2),amber)
 }
 line(x+12,y+44,x+42,y+12,0x9a6b78);line(x+12,y+49,x+47,y+12,0x956679)
 for(let i=0;i<8;i++){
  let u=x+5+10*i
  for(let v of [y+5,y+75]){oval(u,v,3,3,0x82384a);oval(u,v,2,2,0xffd286);p(u,v,0xffe8b1)}
  for(let z of [x+5,x+75])if(i>0&&i<7){oval(z,y+5+10*i,2,2,0xffc955)}
 }
}
makeSet(20,[0x623047,0x9d3244,0x482540,0],[75,37,0xff9976],null,[[88,101],[177,76],[213,114],[60,143]],
 [[115,-1,'paint'],[166,1,'fan'],[146,-1,'fold'],[81,1,'stitch']],
 [[38,20,65,64,'台镜','玻璃上只留了一小块没搽过的地方。手指印正好落在嘴角旁边。'],[183,12,46,55,'旧剧照','演员的脸让虫子啃了半边，俞桃替他补了一整面的红妆。'],[32,124,52,37,'鞋镜','鞋尖沾了粉，镜子旁边也有粉。她刷鞋只刷左脚。']],
 s=>{
  for(let x=7;x<250;x+=12){box(x,0,1,94,0x894356);for(let y=8;y<80;y+=24){oval(x,y,2,2,0x8a4450);p(x,y,0xd4836e)}}
  stageVelvet(0,0,51,130,0x85314e,true,s.t);stageVelvet(249,0,-30,129,0x963149,true,s.t)
  vanity(30,13,s.t,s.cast[0]);wallArt(183,12,46,55,0xad6451,1)
  porcelainFace(205,32,1)
  for(let i=0;i<4;i++){let u=119+15*i;line(u,0,u,30+8*(i%2),ink);oval(u,28+i%2*8,6,6,i%2?0x995d7d:0xc13744);box(u-1,32+i%2*8,3,15,0xd63c30)}
  tableAt(13,104,101,43,0xb3543b);jars(23,104,5);phial(105,103,0xd54742,13)
  lowCabinet(182,112,75,32,0x823c47)
  rack(172,66,71,23,1,0xa24541,2);floweringPot(205,112,23)
 },s=>{
  oval(66,151,32,6,ink);panel(34,125,45,31,ink,gold,0x79586a,wood)
  line(38,145,53,128,0xc18a79);line(42,147,58,128,0xcd9977)
  oval(63,149,10,3,0xb53c38);box(58,144,9,5,0x852633)
  tableAt(192,134,61,40);porcelainFace(213,119,0);jars(233,133,2)
  oval(117,154,14,4,0x240f22);box(106,143,24,10,0x803341);oval(118,143,12,4,0xde6951);oval(119,141,7,2,0xfbc393)
 })
function theaterSky(x,y,w,h,t,calm=false){
 for(let j=0;j<h;j++)box(x,y+j,w,1,mix(0x251939,0xcd6743,j/h))
 oval(x+w*.68,y+h*.45,18,18,0xffdda1)
 for(let k=0;k<8;k++){
  let a=x+ri(21,w-42),b=y+ri(8,42)
  box(a,b,ri(18,43),2,0xc67672);box(a+5,b-2,16,3,0xb86465)
 }
 for(let j=0;j<2;j++)for(let i=0;i<w;i++){
  let n=R(10+18*j+11*sin(i*.035+j*5)+3*cos(i*.15))
  box(x+i,y+h-31-n,1,42+n,j?0x563666:0x8c4660)
 }
 box(x,y+h-17,w,30,0x432846)
 for(let k=0;k<90;k++){
  let a=x+ri(0,w),b=y+h-17+ri(1,26)
  box(a,b,ri(4,14),1,abs(a-(x+w*.68))<23?0xfe995e:0x7a4257)
 }
 if(calm){
  for(let j=0;j<53;j++)box(x,y+76+j,w,1,mix(0x7e547a,0x262046,j/50))
  box(x,y+76,w,2,0xf18c6c)
  for(let i=0;i<137;i++){let u=ri(4,w-16),v=ri(79,125);box(x+u+R(3*sin(t+u)),y+v,ri(3,11),1,abs(u-165)<21?0xf89e6b:pick([0x7d698c,0xbc808c,0x98677c]))}
  return
 }
 poly(ink,x+54,y+h-15,x+99,y+h-15,x+91,y+h-8,x+60,y+h-8)
 box(x+76,y+h-43,1,28,ink);poly(0xe07860,x+75,y+h-41,x+75,y+h-19,x+56,y+h-19)
}
function stageDrum(x,y){
 for(let a of [-1,1])line(x+a*8,y+14,x+12*a,y+34,wood)
 oval(x,y,17,18,ink);oval(x+3,y,16,17,0xaa2d38)
 oval(x-2,y,14,15,0xe9a65c);oval(x-2,y,12,13,0xfed796)
 for(let j=0;j<18;j++)p(x-2+R(13*sin(j*TAU/18)),y+R(14*cos(j*TAU/18)),wood)
 line(x+11,y-29,x+7,y+5,0xd59752);oval(x+7,y+5,3,3,0x932531)
}
makeSet(21,[0x4f233b,0xa14445,0x8e443b,0],[136,26,0xffc25c],null,[[54,126],[204,122],[78,77],[138,148]],
 [[114,1,'dance'],[185,1,'knock'],[82,-1,'fan'],[153,-1,'raise']],
 [[39,30,27,40,'戏灯','油灯的火光晃动，红纸上开了一条窄缝。缝的另一边也有一只眼睛。'],[191,84,42,43,'花鼓','正面是牛皮，背后是厚纸。两种声音一长一短，台下却只听得清一声。'],[88,5,73,26,'旧戏名','牌匾的边框换过很多回。字从来没人敢改，是唱戏的孩子一笔一笔写上去的。']],
 s=>{
  theaterSky(0,0,250,119,s.t,s.response===0)
  stageVelvet(0,0,61,142,0xb32932,true,s.t);stageVelvet(249,0,-61,142,0xb12b37,true,s.t)
  for(let j=0;j<5;j++){let a=24+51*j;oval(a,-3,34,21,0xe18638);oval(a,-5,34,21,0x9c1b33);oval(a,-9,35,21,0xb93434)}
  panel(89,6,72,24,ink,0xf9ab41,0x442340,copper);signage(96,12,'沧海一声',0xffd889,3)
  redLantern(52,46,9,s.t);redLantern(201,45,9,s.t,1)
  triangleLight(112,11,150,63,0xfed581,.22);triangleLight(171,12,150,59,0xad79db,.17)
  for(let i=0;i<5;i++){let x=72+i*25;box(x,116,15,2,0xce7b59)}
  oval(123,141,74,13,0xac3c33);oval(123,141,68,11,0xe6a047);oval(123,141,66,10,0xb33531)
  for(let i=0;i<15;i++)box(64+i*8,140+R(6*sin(i*.5)),3,1,0xffd687)
  stageDrum(211,103)
 },s=>{
  box(0,155,250,18,0x1b1126)
  for(let i=0;i<14;i++){let x=i*19;oval(x,168,9,7,0x7a2a3c);box(x-9,169,18,8,0x512235)}
  for(let x of [29,68,175,217]){box(x-8,151,17,5,ink);oval(x,151,6,3,0xffc279);spotlight(x,150,25,20,0xff9344,.38)}
  // 羽袖的尾端随手放下，脚跟着落到地毯的边上。
  let a=s.cast[0]
  if(a?.post==='dance'&&a.blend>.9){
   for(let d of [-1,1]){let u=a.x+d*15+R(6*cos(a.t*1.4)),y=85-R(d*8*cos(a.t*1.4))
    for(let j=0;j<24;j++){let x=u+R(j*d*.63+5*sin(j*.29+a.t));box(x,y+j,6,1,j%6?putty:0xff955e)}
   }
  }
 })
function dollAt(x,y,pull,t,c=0xad302e,strings=true){
 let dy=R(sin(t*.45)*pull),v=y+dy
 if(strings){line(x,0,x,v,0xb98c66);line(x-10,1,x-9,v+10,0xc18461);line(x+10,1,x+10,v+10,0xd58a56)}
 for(let d of [-1,1]){
  let b=v+10+R(d*pull*cos(t))
  line(x+d*3,v+7,x+10*d,b,copper);box(x+8*d,b,3,3,putty)
  heavy(x+d*3,v+13,x+4*d,v+20-R(dy*d*.65),1,0xb78967)
 }
 poly(ink,x-5,v+4,x+5,v+4,x+9,v+17,x-8,v+17);poly(c,x-3,v+4,x+3,v+4,x+7,v+15,x-6,v+15)
 box(x-4,v+9,10,2,amber);oval(x,v,6,6,ink);oval(x,v+1,5,4,0xf0c58f)
 box(x-6,v-3,13,2,c);box(x-3,v,2,1,ink);p(x+2,v,ink);box(x-1,v+3,3,1,0xb03935)
}
makeSet(22,[0x3a2441,0x7c4a49,0x52313e,0],[138,38,0xff9d37],[107,23,68,48,2],[[191,105],[77,87],[38,66],[112,138]],
 [[156,-1,'pluck'],[99,-1,'sew'],[119,1,'repair'],[184,1,'raise']],
 [[47,20,28,44,'旧替身','头顶秃的地方补了三层漆。它的声音完全要靠人从背后帮忙。'],[137,36,31,36,'木头手掌','手指头贴着窗玻璃，路过的人天天朝它挥手。'],[153,91,38,19,'发条','每一枚都用小小的信纸包好，里面写着负责的那句台词。']],
 s=>{
  for(let i=0;i<4;i++){let a=14+23*i;box(a-11,0,20,104,0x412439);dollAt(a,35+12*(i%2),2,s.t*.8+i,i%2?0xc37333:0x484588)}
  rack(189,9,65,93,3,0x7e3637)
  for(let i=0;i<4;i++)dollAt(202+i%2*31,20+floor(i/2)*31,0,s.t,i%3?0xdb8837:0x9a2c40,false)
  box(0,65,92,6,ink);box(1,65,90,2,copper);box(1,69,90,2,0x6c3744)
  panel(10,73,70,25,ink,copper,0x51243c,wood)
  for(let i=0;i<9;i++)box(15+7*i,76,3,ri(9,21),i%2?0xeba164:0xa8563b)
  tableAt(49,106,158,37,0x9c5c39);gearWheel(179,100,6,0,amber)
  littleFan(114,49,.11)
  for(let j=0;j<4;j++)shortCord(24,0+j*2,202,11-j*3,11+j*3,0x462237)
  ceilingLight(145,25,0xbd5734,true);triangleLight(143,26,104,55,0xff933b,.22)
  dollAt(133,80,4,s.t,0xc83632,s.cast[0]?.post!=='pluck')
  box(57,92,23,14,0x754058);box(57,92,23,2,amber);jars(86,105,2,9)
 },s=>{
  toolChest(-4,125,57,37);toolChest(193,123,62,36)
  for(let i=0;i<3;i++)dollAt(i===2?201:10+17*i,104+4*(i%2),2,s.t+i,0xb84d39,false)
  porcelainFace(220,112,1)
  for(let j=0;j<49;j++){let a=ri(51,181),b=ri(145,169);box(a,b,ri(1,5),1,pick([0x88453b,0xc48344,0x583149]))}
 })
makeSet(23,[0x574058,0x8e4c3b,0x754544,1],[144,23,0xffb64e],null,[[52,104],[179,118],[210,71],[129,52]],
 [[145,-1,'paint'],[107,-1,'raise'],[167,1,'clean'],[119,1,'look']],
 [[33,17,119,81,'未干的海','肉眼能看到一块小山尖，往下全是等了很久的浪。'],[184,53,46,20,'门把手','铜把手用七颗钉子钉在一块薄木片上。一开门，门就会散。'],[2,100,48,61,'一摞景片','从第三张开始，每一张背后都粘着画工的手印。']],
 s=>{
  steelSpar(2,0,144);steelSpar(237,0,140)
  panel(24,8,137,104,ink,copper,0xb37553,wood)
  windowTo(29,13,127,90);theaterSky(29,13,128,93,s.t);windowTo()
  for(let j=0;j<29;j++){let x=ri(31,145),y=ri(71,99);box(x,y,ri(3,11),1,pick([0x5d728d,0x896686,0xe39367]))}
  for(let x of [19,154]){box(x,9,7,121,ink);box(x+1,11,4,115,wood);line(x,68,x+13,123,copper)}
  panel(177,13,52,110,ink,0xc9966d,0x623550,0x3b1b33)
  for(let x of [183,204])for(let y of [22,68])panel(x,y,18,43,0x351932,0xb27152,0x7d4650,0x4e223b)
  box(176,61,52,4,0xc7874b);oval(211,64,5,5,ink);oval(212,63,4,4,amber);p(213,61,cream)
  lampRail(121,4,49,0xffbd66)
  for(let i=0;i<5;i++){let x=ri(33,60);line(x,55,x+9,114,0x34152a);box(x-3,52,7,14,0xd68247)}
  box(24,99,51,24,0x682935);box(23,99,53,5,0xb14735)
 },s=>{
  for(let i=0;i<4;i++){
   let x=-20+i*5,y=98+11*i
   panel(x,y,60,56,ink,copper,0x653044,plum);box(x+4,y+4,52,46,[0xdb925b,0x462347,0x8c424c,0x964133][i])
  }
  tableAt(168,136,84,37)
  for(let i=0;i<3;i++){
   let x=185+i*22,y=135,c=[0x347bb1,0xe05223,0xe6c155][i]
   panel(x-10,119,21,16,ink,copper,0x654857,plum);oval(x,119,10,3,cream);oval(x,119,9,2,c);box(x+4,119,3,11,c);line(x,119,x+5,98,wood)
  }
  for(let j=0;j<29;j++){let a=ri(45,165),b=ri(142,168);box(a,b,ri(1,4),1,pick([0xcd794d,0x51738e,amber]))}
 })

