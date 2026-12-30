// 海岬。雨夜的窗、灯塔寄存的东西、渡口的章、压在铅字下的底片。
residue(0,[[70,66,37,23],[181,82,46,26],[60,10,53,59]],
 '窗前多了只倒扣的搪瓷杯。窗台上，半圈茶水还没干。|柜上堆着几叠信。最上面那封写着“交给听见的人”。|左边的帘子全拉上了。用来束帘的，是一根封档的纸带。',(s,k)=>{
 if(!k){
  oval(85,86,14,3,wood);oval(86,86,12,2,honey)
  oval(94,86,7,2,0x5f3640);oval(94,86,6,1,honey)
  oval(76,79,5,4,0xf7d4ac);oval(77,79,4,3,wood)
  panel(78,74,12,12,ink,letterIvory,0xffddb0,0xb47358)
  box(80,73,8,2,0xfae2bc);box(78,84,12,2,postBlue);box(80,76,1,6,0xfff6cd)
  seastarAt(84,79,0xc73734,3);spotlight(84,81,24,18,0xffcc63,.27)
 }else if(k===1){
  for(let j=0;j<3;j++)for(let i=0;i<[6,6,5][j];i++){
   const y=99-2*i
   mailPiece(179+j*14+ri(-2,2),y,17,pick([0xe6af7b,0xffedc4,0xffc67f]),(j+i)%2)
  }
 }else{
  for(let j=0;j<15;j++){
   const x=63+j*3,h=R(55+4*sin(j*.67))
   box(x,11,3,h,[0x56233c,0x9e3c3c,0x7a2b3a][j%3]);box(x,9+h,3,2,0xe18c59)
   line(x,14,x,19,0x4d2441)
  }
  box(63,42,45,8,0xe1b283);for(let i=0;i<16;i++)box(68+2*i,43,ri(1,2),6,plum)
 }
})
residue(1,[[65,15,28,40],[70,14,56,48],[73,19,37,37]],
 '旧钩上挂了把新铜钥匙，红绳还绕着一圈蜡。|每个同意念名字的人，都把旧相片夹在了地图上。|钩子割平了。墙上只钉着一根灰白的羽毛。',({t},k)=>{
 if(!k){
  box(70,17,17,6,ink);box(71,18,15,3,wood);oval(78,19,2,2,gold)
  let p=78+R(2*sin(t*.64));path(sunsetRed,78,20,p-3,29,p,34,p+3,29,78,20);littleKey(p,34)
 }else if(k===1){
  for(let i=0;i<6;i++)smallPhoto(79+(i%3)*13,19+floor(i/3)*17+ri(-2,2),12,15,i===2?gold:letterIvory,i)
 }else{
  box(76,24,23,5,wood);box(78,26,2,2,ink);box(94,26,2,2,ink)
  for(let i=0;i<13;i++){let x=80+i,y=31+i;line(x,y,x+5,y-2,i%2?0xede0c6:0xb6b5c6);line(x,y,x-3,y+3,0xb6b7cb)}
  line(79,29,96,47,putty);box(79,27,4,4,sunsetRed)
 }
})
residue(2,[[176,19,52,52],[198,95,42,56],[16,36,39,43]],
 '备用灯开了。新贴的时刻表用红笔圈了末班。|绳栏后面又多了道查票的栅栏。这次只留了一个口。|旧告示还挂着。铜章原来放的地方压了一张领条。',({t},k)=>{
 if(!k){
  swayingLamp(217,51,t,true);docketAt(180,30,25,36,1)
  oval(194,58,7,4,sunsetRed);oval(194,58,6,3,letterIvory);micro(189,56,'710',plum)
 }else if(k===1){
  for(let a of [201,233]){panel(a,105,6,40,ink,0xfee293,0x916147,wood);oval(a+3,105,4,4,gold)}
  panel(199,111,42,20,ink,putty,0xb33c2b,0x66223a);signage(207,115,'验票',cream,1)
  for(let i=0;i<4;i++)box(209+6*i,131,3,10,postBlue)
 }else {docketAt(16,39,34,32);box(30,48,20,18,0xc37150);signage(34,51,'停',cream)}
})
residue(3,[130,44,64,38],
 '最右边那格底片没洗完。两边都留了齿孔。|钟下的回信上，收件人只有一串拟声字。|一袋底片，缠了两圈绳。封条上压着电话局的戳。',({t},k)=>{
 if(!k){
  shortCord(120,40,205,39,7,ink)
  for(let i=0;i<4;i++){
   const x=133+i*15
   box(x,46,15,21,ink);box(x+2,49,11,14,i<3?0xc87a5a:0x403049)
   if(i<3){oval(x+8,55,3,3,plum);box(x+4,59,8,4,wood)}
   for(let j=0;j<5;j++)for(let y of [47,65])p(x+j*3,y,cream)
  }
  for(let u of [139,187])box(u,42,3,8,copper)
 }else if(k===1){
  shortCord(127,40,203,37,14,ink)
  for(let i=0;i<3;i++){const x=134+i*17,y=49+[0,4,2][i];mailPiece(x,y,24,i===1?gold:putty,i);box(x+8,y-4,3,7,copper)}
 }else{parcelAt(141,59,37,24,0xc78d4b);box(146,63,28,9,letterIvory);enamel(168,67,5,sunsetRed)}
})
// 银幕街
residue(4,[125,28,41,34],
 '晾片绳上，制服袖口又多了一排明线。|一张放大的相片上，两只手正好交叠。|相纸四边都被剪了，空出来的地方透着暗红的光。',(s,k)=>{
 if(!k){
  box(134,36,22,20,ink);box(135,37,20,18,0x5379a1);box(135,49,20,5,0x274066)
  for(let i=0;i<8;i++)box(135+i*2.5,51,2,1,cream)
  box(139,33,3,6,gold);box(151,32,3,6,gold);oval(151,45,2,2,gold)
 }else if(k===1){
  box(128,34,32,26,letterIvory);box(130,36,28,21,plum)
  handAt(142,49,0xffbd80);handAt(148,50,0xc86b53,-1);box(140,32,3,5,gold)
 }else {
  box(132,34,25,26,0x552238);box(132,34,25,2,plum)
  smallPhoto(138,35,12,15,letterIvory)
  path(0xf4825d,133,55,153,55,153,40)
 }
})
residue(5,[62,118,52,38],
 '原先漏光的片箱补好了，补丁是从戏票上剪的。|一卷片子垂到脚边。空出来的三格只有一道白线。|秤盘里只剩八克东西。纸签上有一只指头印。',({t},k)=>{
 if(!k){parcelAt(67,124,40,28,0x874e50,2);box(68,142,23,7,0x86b5d3);micro(71,143,'0346',plum)}
 else if(k===1){
  for(let i=0;i<6;i++){let x=64+i*8,y=129+R(13*sin(i*.68));panel(x,y,9,11,ink,gold,i>1&&i<5?0x402036:0xc7724f,wood);box(x+2,y+5,5,1,cream)}
 }else{counterScale(85,151,t);box(88,124,18,11,letterIvory);micro(93,127,'8G',plum)}
},false)
residue(6,[112,49,49,33],
 '唱机旁摊着半条短围巾。第三排的封条被揉成了团。|有人把手小心地描在纸上。小拇指旁有两条线。|座次表重新钉好了。第三排第六格被涂黑了。',(s,k)=>{
 if(!k){
  knitted(116,53,29,22,0xc83430);oval(152,76,5,4,putty);line(149,73,154,78,honey)
 }else if(k===1){
  panel(120,51,30,28,ink,putty,0xe9c68d,wood)
  handAt(134,67,postBlue);handAt(135,68,letterIvory);line(142,57,142,63,postBlue)
 }else{
  panel(112,52,48,26,ink,putty,0xe6c597,wood)
  for(let j=0;j<4;j++)for(let i=0;i<7;i++)box(116+i*6,55+j*5,4,4,i===5&&j===2?ink:0xb38465)
 }
})
residue(7,[4,99,54,35],
 '唱片套露出一只小小的袖口，袖口还缀着扣子。|花围巾按花样叠成了好几摞。边角都翻到了外面。|量衣服的木尺边上，别了一张新的登记表。末行空着。',({t},k)=>{
 if(!k){discAt(31,110,13,t,0xf28c53);box(14,109,34,19,0xfbca84);keepsake('衣',29,127)}
 else if(k===1){
  for(let i=0;i<17;i++){
   let x=6+i%3*16,y=124-floor(i/3)*4
   box(x,y,15,5,plum);box(x+1,y,13,3,[0xc44747,0xf5a455,0x5987aa,0xad4260][i%4]);box(x+9,y,2,4,cream)
  }
 }else{docketAt(20,100,29,29,1);box(23,122,23,4,cream);box(16,105,3,24,gold);for(let i=0;i<10;i++)p(17,107+i*2,ink)}
},false)
// 南市
residue(8,[153,23,44,47],
 '账上的十三两被划掉了。白布旁边添了个小小的碗。|白布摊到了玻璃上，一角还带着桌布的针脚。|水产站的扣款单钉在原处，十三两被圈了两遍。',(s,k)=>{
 if(!k){docketAt(156,32,31,29,2);line(158,51,184,44,sunsetRed);kitchenBowl(179,63)}
 else if(k===1){box(155,27,37,38,0xe8d9c3);for(let j=0;j<6;j++)box(158+5*j,27,2,37,0xc6b3b2);for(let i=0;i<14;i++)p(188,30+2*i,postBlue);box(163,25,4,7,honey);box(184,25,4,7,honey)}
 else{docketAt(157,29,32,37);oval(173,47,12,9,sunsetRed);oval(173,47,11,8,cream);micro(169,45,'13',plum)}
})
residue(9,[91,79,43,35],
 '账本里夹着一枚旧钱。风吹不翻那一页了。|摊子上摆了张小报，有个字被人拿筷子蘸汤改了。|收钱的把账本带走了。只剩一只空碟和一圈油印。',(s,k)=>{
 if(!k){keepsake('书',106,102);oval(114,94,8,5,wood);oval(114,93,7,5,gold);box(112,91,4,4,plum);box(110,90,5,1,cream)}
 else if(k===1){docketAt(94,81,34,21);line(107,84,112,91,sunsetRed);line(113,84,107,91,sunsetRed);line(114,91,128,78,cream)}
 else {oval(112,101,17,5,ink);oval(112,100,17,4,putty);oval(112,100,12,3,0xbd916f);oval(112,100,10,2,0xeed5ae)}
},false)
residue(10,[74,21,52,37],
 '笼外又拴了一根木棍。常来的那只鸟，落在了外面。|笼边挂满了陌生人寄来的带子。红色那卷没写名字。|鸟笼前挂了块牌子，鸟站在背面，照样张嘴。',({t},k)=>{
 if(!k){box(77,51,45,3,wood);box(78,51,43,1,gold);smallBird(105,49,t,1)}
 else if(k===1){for(let i=0;i<3;i++){line(85+i*13,14,85+i*13,31+i*5,ink);keepsake('卷',85+i*13,41+i*6)}}
 else{path(ink,76,35,98,16,120,35);ribbonFlag(77,35,43,'肃静')}
})
residue(11,[81,87,74,29],
 '药瓶底下压了两张纸。纸上有一块擦出来的白印子。|四张纸分开来晾，每张都用一块冰糖压着。|柜台最里头多了十七道刻痕。旁边是发下来的那笔钱。',(s,k)=>{
 if(!k){mailPiece(93,101,23);mailPiece(111,98,26,putty,1);box(115,104,10,5,0xffefcf);phial(101,112,postBlue,18)}
 else if(k===1){for(let i=0;i<4;i++){let x=83+i*17;mailPiece(x,99-i%2*3,16,putty,i%2);panel(x+6,100,5,6,0xb88871,0xfffadc,0xcfd8ce,0x9687a1)}}
 else{panel(85,90,51,18,ink,copper,wood,plum);notchesAt(89,96,17);coinsAt(112,112,5)}
},false)
