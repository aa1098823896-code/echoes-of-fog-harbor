// 山背
residue(36,[158,38,57,67],
 '一根细管分成两股，水珠一左一右地掉。|水位表旁钉上电话。接起来，管子里一点也不响。|剪掉的线绕成了个圈。总阀关了，墙上还有点水印。',({t},k)=>{
 if(!k){
  box(169,45,33,6,ink);box(170,46,31,3,0x897888)
  for(let i of [169,197]){
   box(i,45,6,22,plum);box(i+1,46,4,21,0x826575);box(i+2,48,1,19,0xddbd9b)
   box(i-2,64,10,6,ink);box(i-1,65,8,2,amber)
   let y=70+floor(mod(t*14+i,32));box(i+2,y,2,3,0xabc5dc);p(i+2,y,cream)
  }
 }else if(k===1){
  panel(164,48,37,38,ink,copper,wood,plum);telephoneAt(183,73,sunsetRed)
  path(ink,183,73,183,95,211,95,211,84);line(184,80,184,95,putty)
 }else{
  for(let j=0;j<3;j++){let x=177+j*2;for(let i=0;i<70;i++)p(x+13*cos(i/11),70+15*sin(i/11),j===0?plum:j===1?0xe86638:amber)}
  box(178,52,5,8,putty);line(187,80,199,98,sunsetRed)
 }
})
residue(37,[9,51,59,55],
 '号码簿摊在一把稻子上。听筒的绳绕过了书脊。|门牌上有三颗钉子。第一颗上挂了一小串红辣椒。|蜡封还没干。米斗底下的刻痕只剩短短一截。',(s,k)=>{
 if(!k){
  keepsake('书',26,101);telephoneAt(49,101,postBlue,3);handsetWire(23,92,43,95,ink)
 }else if(k===1){
  panel(11,61,55,14,plum,copper,wood,ink)
  for(let a of [20,38,56]){oval(a,67,3,3,ink);oval(a,66,2,2,0xa7b5c3);p(a,65,putty)}
  for(let i=0;i<5;i++){let a=20+R(3*cos(i*PI));line(20,68,a,71+i*3,ink);poly(sunsetRed,a-3,71+i*3,a+3,71+i*3,a-1,81+i*3);p(a,72+i*3,cream)}
 }else{
  riceTub(31,100,17);box(22,88,20,13,wood);notchesAt(23,91,8);oval(31,94,8,6,0xf4cb83);p(29,92,putty)
 }
},false)
residue(38,[[130,116,56,40],[64,18,77,60],[114,73,46,41]],
 '教室地上放着一大一小两只鞋，鞋尖都朝着讲台。|黑板最右边的屋顶上，果然多出了一根烟囱。|最后一排还没写完的练习簿摊开着。名字用纸条盖住了。',(s,k)=>{
 if(!k){footgear(151,141,0x804639);footgear(158,148,0x5b4862);box(164,146,6,1,cream)}
 else if(k===1){
  box(80,20,55,52,0x312b3c)
  path(cream,82,45,107,26,118,34,118,22,125,22,125,38,133,45,127,45,127,67,88,67,88,45,82,45)
  path(0xee875a,103,66,103,52,112,52,112,66)
  box(92,48,6,7,putty);box(117,48,6,7,putty);path(putty,120,18,117,16,122,13,119,10)
 }else{
  panel(122,85,33,22,plum,cream,letterIvory,honey)
  box(138,86,1,19,wood)
  for(let i=0;i<2;i++)for(let j=0;j<3;j++)box(125+i*15,90+j*4,11,1,postBlue)
  box(122,88,17,5,gold)
 }
},false)
residue(39,[[62,92,52,30],[20,116,103,43],[25,52,57,35]],
 '台子上多了两把牙刷。红色的那把矮一点。|床板做的长凳刚好通到窗下，花盆也有地方坐。|窗台上排了一溜小花盆，每个都拴在线上。',({t},k)=>{
 if(!k){
  kitchenBowl(76,117);panel(87,102,14,15,ink,putty,0xe4ae88,postBlue)
  for(let i=0;i<2;i++){let a=89+i*8,b=92-5*i;line(a,b,a+3-6*i,105,i?postBlue:sunsetRed);box(a-2,b-4,4,6,putty);box(a-3,b-2,4,2,i?postBlue:sunsetRed)}
 }else if(k===1){
  for(let a of [26,73,110])panel(a,132,8,20,plum,copper,wood,ink)
  beam(20,125,102,9,ink,0x784132,0xa5573c,0xff9356)
  leafPot(45,125)
 }else{
  for(let i=0;i<3;i++)leafPot(33+18*i,85,3)
  shortCord(22,69,79,67,7,0xffac67)
  for(let i=0;i<3;i++)box(33+i*18,72,2,10,0xb73831)
 }
},false)
// 中台
residue(40,[25,75,58,34],
 '侧门的门闩卸下来了。木头上有指甲掐的小月牙。|空椅子的照片绕了一圈，被人摆在最后一排。|木槌放在盖过章的稿件上。小头那边包了一块软布。',(s,k)=>{
 if(!k){
  panel(31,91,44,7,ink,copper,0x845543,plum)
  for(let a of [33,65])panel(a,87,7,15,ink,cream,0xa99b88,wood)
  for(let i=0;i<5;i++)p(48+i,92+i%2,cream)
 }else if(k===1){
  panel(37,76,32,29,ink,putty,0x5b4760,wood)
  panel(46,80,14,13,ink,putty,0xbf7955,plum);box(44,93,17,3,cream);for(let a of [46,58])box(a,95,2,6,copper)
  box(47,74,7,5,amber)
 }else{
  docketAt(41,80,34,24);heavy(38,102,61,87,2,wood);heavy(56,80,67,94,5,ink);heavy(56,80,67,94,4,0x995533);heavy(62,90,66,95,4,putty)
 }
},false)
residue(41,[148,13,70,42],
 '两页校样上的四个空格补齐了。她用红笔把这行圈出来。|晚报把四个字排到了正中，旁边连广告都没放。|工资条上只有一串零。最前面那个零弯成了一张笑脸。',(s,k)=>{
 if(!k){
  panel(151,26,63,22,wood,putty,0xf9cc8f,wood);signage(157,31,'进来旁听',plum,1)
  path(sunsetRed,155,28,209,28,209,45,155,45,155,28)
 }else if(k===1){
  box(150,15,65,39,letterIvory);micro(154,18,'04',wood);box(154,24,57,2,plum);signage(155,31,'进来旁听',ink,2);box(153,49,59,1,plum)
 }else{
  panel(155,19,56,31,wood,putty,letterIvory,honey);micro(164,33,'000000',plum);box(166,34,1,3,letterIvory)
  path(sunsetRed,162,39,166,41,169,39);box(161,24,42,3,postBlue);box(195,38,7,8,sunsetRed)
 }
})
function ferryCap(x,y,c){
 oval(x,y,16,3,ink);oval(x,y-8,14,5,c);box(x-11,y-9,23,9,c);box(x-12,y-5,24,3,plum)
 oval(x+2,y-1,13,2,0x251829);oval(x-2,y-5,3,3,gold);p(x-2,y-6,cream)
}
residue(42,[[156,58,45,52],[26,8,96,58],[180,73,46,37]],
 '登记表贴在门边，末尾那一行用了不同颜色的墨水。|借过帽子的人，把各自的相片挂成一长串。|桌上留着一顶没有姓名的帽子。帽徽底下垫了纸。',(s,k)=>{
 if(!k){docketAt(161,60,32,44,1);box(166,97,16,2,postBlue);micro(180,94,'49',postBlue)}
 else if(k===1){
  for(let j=0;j<2;j++){shortCord(23,11+j*23,126,11+j*23,6,ink);for(let i=0;i<7;i++)smallPhoto(29+i*13,13+23*j+R(5*sin(i*.5)),12,17,letterIvory,1)}
 }else{mailPiece(185,95,32,putty);ferryCap(204,99,0x58658a)}
},false)
residue(43,[[24,42,44,52],[15,52,62,60],[35,66,59,77]],
 '最后一枚访客牌挂在了窗边，背面印的是出口。|录音的话筒掉了个头，对准原来没人坐的那把椅子。|一把新挪过来的椅子，椅面底下有根极细的线。',(s,k)=>{
 if(!k){
  path(sunsetRed,30,45,46,66,62,45);panel(34,59,24,24,ink,putty,0xf8b759,wood);micro(39,69,'048',plum)
 }else if(k===1){voiceArm(70,109,-1);handsetWire(32,84,68,111,0x84464c)}
 else{
  chairAt(48,118,0xaf5734,38);box(55,122,13,5,plum);box(56,122,9,2,0xa77658);shortCord(58,126,97,110,13,ink)
 }
},false)
// 余湾
residue(44,[[59,115,58,42],[143,26,51,54],[59,109,56,49]],
 '盐堆旁有两只没干的鞋。帆布已经洗回了白色。|墙上钉满了叠在一起的路线。出门前，十七条都相同。|两顶帽子中间夹了卷盖过章的纸，露出一小截。',(s,k)=>{
 if(!k){
  oval(87,146,26,4,0x9b5b59);footgear(71,139,putty);footgear(85,145,0xdba597)
 }else if(k===1){
  box(148,26,3,72,wood);box(188,26,3,72,wood);panel(146,33,47,41,ink,putty,0xeed09e,wood)
  for(let i=0;i<17;i++)path(i%2?0xa4473b:postBlue,149,62,157,62,163,56,ri(167,176),ri(39,69),ri(179,189),ri(40,70))
  oval(152,62,3,3,sunsetRed)
 }else{
  ferryCap(85,145,0xa8593d);panel(70,130,36,8,plum,cream,putty,wood);box(91,131,5,5,sunsetRed);ferryCap(90,132,0xe19655)
 }
})
residue(45,[[88,35,61,45],[94,21,63,65],[38,74,51,38]],
 '墙上两个人影只剩下一个。小灯没有熄。|十九根蜡烛旁边，有人点亮了第二十根。|碗底是实心的。盛了一碗水也没有漏。',({t},k)=>{
 if(!k)spotlight(127,56,21,23,0xffb54c,.67)
 else if(k===1){
  for(let j=0;j<2;j++){box(90,57+j*25,68,2,wood);for(let l=0;l<10;l++)flameStick(96+l*6,57+j*25,11,0xffdec0,t,1)}
  spotlight(150,61,23,24,0xffe458,.33)
 }else{kitchenBowl(54,106);oval(54,98,7,2,0x86acc0);box(49,97,7,1,putty)}
})
residue(46,[[46,96,53,38],[79,12,74,55],[48,91,46,44]],
 '两碗面上都撒了葱，一双筷子还放在原来的位子上。|有人真的扛来了一扇窗。木头上还挂着他家的炒勺。|饭盒摞在纸袋上。打开一条小缝，热气还在往外跑。',({t},k)=>{
 if(!k){
  for(let i of [56,76]){
   dishOfRice(i,128,t);for(let j=0;j<6;j++)box(i+ri(-6,5),ri(115,120),2,2,0x70904e)
   for(let j of [0,3])line(i+1+j,120,i+7+j,104,cream)
  }
 }else if(k===1){
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)panel(82+i*26,16+j*23,27,24,0x492432,0xeab06e,0x5c6c84,wood)
  for(let i=0;i<2;i++)line(86+26*i,34,97+26*i,22,0xb6b5c2)
  line(133,20,141,53,copper);oval(142,54,6,6,0x362338);oval(143,53,5,5,0xb7a596)
 }else{
  parcelAt(50,113,39,15,0xd48852);panel(56,101,29,15,plum,putty,postBlue,0x473448);box(58,102,27,2,putty);steamAt(62,102,t,4)
 }
},false)
residue(47,[[134,29,35,49],[89,27,75,49],[177,12,56,61]],
 '电话亭顶灯终于亮了。玻璃上那两下，像有人在招手。|对面窗口也亮了一盏灯。两道光在玻璃上交到了同一处。|易姨挂出了检修牌。灯还亮着，谁也没来拆线。',({t},k)=>{
 if(k<2){
  for(let x of k?[104,151]:[151]){
   if(x===104){box(102,10,2,39,plum);box(94,40,20,6,wood)}
   box(x-6,43,13,5,0xffeb9f);box(x-4,45,8,2,0xffffcc)
   spotlight(x,46,31,32,0xffd563,ui.dim?.56:.63+.07*sin(t*1.1))
  }
  box(145,51,14,16,0xfbb359);box(146,51,10,14,0xffe294);for(let j=0;j<2;j++)line(148+4*j,60,151+4*j,57,0xe07350)
 }else{
  path(gold,185,41,206,19,228,41);ribbonFlag(184,41,46,'检修',0xd84427,cream)
 }
})
if(remnants.length!==48||remnants.includes(undefined))throw Error('回访地点缺失')
