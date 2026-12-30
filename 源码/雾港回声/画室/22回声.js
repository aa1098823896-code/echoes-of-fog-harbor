// 炉港
residue(24,[[143,50,60,51],[126,85,80,33],[145,57,55,42]],
 '北墙第二块砖被撬开，洞里还有一排没出炉的钱。|钱匣空了，旁边留着一枚不同颜色的钱。|新出的厂牌被划了一道黑线，怎么擦也擦不掉。',(s,k)=>{
 if(!k){
  panel(153,57,44,31,0x311926,0x5c3431,0x1d1622,0xb25530)
  coinsAt(160,84,11,7);box(145,86,26,10,0x301426);box(146,87,25,8,0x7e3e34);box(147,87,22,2,0xbb6141)
 }else if(k===1){
  panel(132,93,39,18,ink,copper,0x4d2c39,gold);panel(134,89,35,17,ink,wood,0x251b29,0xb76542)
  for(let i=1;i<4;i++)box(135+8*i,91,2,12,wood)
  coinsAt(177,107,7,4)
 }else{ribbonFlag(145,69,53,'炉港',0xb66537,0xffcf77);line(149,79,195,81,ink)}
},false)
residue(25,[[120,100,49,39],[115,124,65,32],[110,31,45,42]],
 '水盆里慢慢浮起六片纸。一半的印泥已经泡开了。|秤旁边多了双沾满铁屑的皮鞋。|黑手印盖在了签字栏里。五个指头都是朝上的。',({t},k)=>{
 if(!k){
  oval(146,126,21,10,ink);oval(146,123,20,9,0xa07565);oval(146,122,19,7,0x5f7294)
  for(let i=0;i<6;i++){let a=146+R(12*cos(i)),b=122+R(4*sin(i)+sin(t*.38+i));box(a-3,b-2,7,5,i%2?gold:letterIvory);box(a-2,b-1,3,1,sunsetRed)}
  line(140,127,155,127,putty)
 }else if(k===1){
  footgear(135,142,wood);footgear(153,148,plum);for(let j=0;j<31;j++)p(ri(127,162),ri(137,150),0xc6c4cb)
 }else{
  docketAt(119,34,29,34,1);handAt(133,57,ink)
 }
},false)
residue(26,[[11,85,56,51],[98,113,53,45],[196,0,51,65]],
 '撬杠倚着操作台，尖端还沾着一层新漆。|白漆写的两组数隔了一个空格，孩子往中间扔了块石头。|吊钩升到了窗户上沿。有人在吊索上打了个红结。',({t},k)=>{
 if(!k){
  heavy(22,133,49,88,2,ink);heavy(22,133,49,88,1,0xb7ad9e)
  path(0xf7cb99,48,89,51,86,56,87,57,90);box(20,130,5,3,0xec4a30)
 }else if(k===1){
  for(let j=0;j<3;j++){
   let a=120-3*j,b=116+j*10
   path(putty,a,b,a+14+6*j,b,a+17+6*j,b+10,a-3,b+10,a,b)
  }
  micro(124,118,'17',putty);micro(124,139,'47',putty)
  oval(125,131,3,2,ink);p(125,130,copper)
 }else{
  chainLine(224,0,23,0x96484d)
  panel(214,18,21,14,ink,copper,gold,wood);for(let i=0;i<3;i++)heavy(221+6*i,20,217+6*i,29,1,ink)
  for(let i=0;i<2;i++){let c=i?gold:ink;heavy(224,32,224,43,3-i,c);heavy(224,43,214,46,3-i,c);heavy(214,46,208,38,3-i,c)}
  poly(sunsetRed,224,12,234,9,230,15,241,17,232,20,224,15)
 }
},false)
residue(27,[24,58,68,49],
 '窗口那碗饭里终于多了一片肉。旁边的碗也有。|专门给老领班留了只空碗。饭票倒扣在下面。|收款单上粘着一大勺米饭，红章只剩下半圈。',({t},k)=>{
 if(!k){
  for(let a of [42,68]){dishOfRice(a,98,t);oval(a,87,6,2,0x9f342c);box(a-2,86,5,1,gold)}
 }else if(k===1){mailPiece(44,87,27);kitchenBowl(60,98);box(49,92,23,1,wood)}
 else{docketAt(38,70,33,29);dishOfRice(62,97,t);oval(60,89,8,4,letterIvory);for(let j=0;j<9;j++)p(ri(43,66),ri(87,97),cream)}
},false)
// 石桥
residue(28,[75,43,91,40],
 '十七个人都在玻璃上写了“小满”。有两个字没擦干净。|一支笔吊在窗中间。绳子够长，能拉到窗口另一头。|一排信封被剜去了姓名，剪下的纸条压在玻璃下面。',(s,k)=>{
 if(!k){
  for(let j=0;j<2;j++)for(let i=0;i<5;i++){
   const x=84+j*32+i,y=49+j*8+i,c=i===4?0x84353b:0xdb825a
   signage(x,y,'小满',c,0,false,i===4?1:.27)
  }
  box(87,71,23,1,cream);box(117,77,26,1,cream)
 }else if(k===1){
  shortCord(82,46,150,46,16,plum);line(150,46,134,67,ink);oval(150,46,2,2,sunsetRed)
  heavy(134,67,124,80,2,ink);heavy(134,67,124,80,1,sunsetRed);line(125,80,123,82,plum)
 }else{
  for(let j=0;j<3;j++){let a=77+j*28;mailPiece(a,52,26,putty,1);box(a+3,55,10,5,0x573347);box(a+8,74,13,4,putty);box(a+11,75,6,1,plum)}
 }
})
residue(29,[[7,20,65,60],[8,38,63,43],[94,119,73,42]],
 '货架上摆了十七个小瓶，只有一只瓶口用着红塞子。|纸上横着一条铁锈色的水线。晾干了也看得见。|寄走一斤的海，还剩一点水。地上留下两串湿脚印。',({t},k)=>{
 if(!k){
  for(let j=0;j<3;j++)box(8,42+17*j,65,3,wood)
  for(let i=0;i<17;i++){let a=13+i%6*10,b=41+floor(i/6)*17;phial(a,b,postBlue,13);if(i===10)box(a-3,b-13,6,3,sunsetRed)}
 }else if(k===1){
  box(11,46,58,27,letterIvory);for(let j=0;j<6;j++)box(14,50+j*4,51,1,0xd9a978)
  for(let j=0;j<57;j++)box(12+j,58+R(3*sin(j*.1)),1,2,sunsetRed)
  for(let x of [16,61])box(x,43,3,6,copper)
 }else{
  oval(133,142,25,4,0x36334e);oval(133,142,20,3,0x504765)
  for(let j=0;j<4;j++){let x=153-16*j,y=135+5*j;oval(x,y,6,2,0x2d2137);oval(x+6,y+2,2,1,0x282435);box(x-5,y,5,1,0x806977)}
 }
},false)
residue(30,[10,32,69,42],
 '两张卡缝得背靠背，风一吹，字就一齐转了过去。|第一张卡上画出话筒。轮到谁念，就把话筒往哪边挪。|断开的围巾挂回了窗前。左边那段短了一大截。',({t},k)=>{
 if(!k){
  box(44,10,1,36,ink);let w=22+R(6*sin(t*.22)),x=44-R(w/2)
  line(x,45,44,33,wood);line(x+w,45,44,33,wood)
  mailPiece(x+2,46,w,postBlue);mailPiece(x,44,w,letterIvory,1)
  for(let i=0;i<6;i++)box(x+1+i*3,47,1,4,0x894744)
 }else if(k===1){
  for(let i=0;i<2;i++){let a=15+i*30;mailPiece(a,43,27,i?letterIvory:0xf5bc84,1);if(!i){oval(a+11,51,3,4,ink);box(a+10,54,3,4,wood);box(a+8,56,7,1,plum)}}
 }else{
  line(14,31,73,31,plum);knitted(20,32,20,21,0x993252);knitted(48,32,20,35,0x993252)
  for(let u of [26,54])box(u,28,4,8,amber)
 }
})
residue(31,[93,42,78,44],
 '旧信被重新拆开，一封压一封，摆得像一排房顶。|窗上贴出一串号码。下面是一只空邮袋。|整张回程票都压在拉直的钥匙底下。票根完好。',(s,k)=>{
 if(!k){
  for(let j=0;j<5;j++){let x=94+j*14,y=66-j%2*5;poly(putty,x+1,y,x+9,y-10,x+18,y);mailPiece(x,y,19,letterIvory,1)}
 }else if(k===1){
  ribbonFlag(97,47,40,'19',0xfbc874,plum);mailBag(153,84,0xb96b48)
 }else{box(112,59,40,19,0x99bce0);box(114,61,35,3,postBlue);for(let i=0;i<6;i++)p(143,60+i*3,plum);keepsake('钥',130,76)}
})
// 长波
residue(32,[149,71,62,43],
 '耳机放在桌角，话筒那边还留着一张小抄。|电话响过四次，四枚红钮全按了下去。|点歌单折成的纸船停在混音台边。歌名露在船舷上。',(s,k)=>{
 if(!k){
  docketAt(167,83,24,24,1)
  oval(175,90,14,13,ink);oval(175,91,12,11,0xb46d58);oval(175,92,10,10,0x573748)
  box(166,94,18,10,0x573748);for(let x of [159,184])panel(x,89,8,14,ink,putty,0x424b62,ink)
 }else if(k===1){
  telephoneAt(164,100,sunsetRed,2);panel(177,93,29,14,ink,honey,0x643849,plum)
  for(let i=0;i<4;i++){let x=182+6*i;oval(x,100,2,2,0xee3a22);p(x,99,cream);spotlight(x,100,6,6,0xff5423,.3)}
 }else{paperBoatAt(177,108,0xffda99);micro(170,102,'019',wood)}
},false)
residue(33,[[52,83,65,50],[68,23,58,57],[166,6,61,70]],
 '检修箱打开了。电线牵到了北边的天线上。|海图上多了一块门牌。靠近岸边的水深被擦掉了。|风向标后面加了一整块挡板。板上没有留通风口。',({t},k)=>{
 if(!k){
  panel(59,91,42,23,ink,copper,0x603444,plum);panel(58,108,45,17,ink,gold,0xc13c28,wood)
  for(let j=0;j<4;j++)box(64+j*9,93,4,15,j%2?postBlue:putty)
  handsetWire(84,102,119,73,sunsetRed)
 }else if(k===1){
  panel(68,25,56,48,ink,putty,0x7e99bb,plum)
  poly(0xeebd7e,70,28,118,28,99,47,103,55,80,69,70,69)
  box(86,41,22,13,postBlue);micro(91,45,'019',cream)
  path(sunsetRed,95,57,118,60,120,36)
 }else{
  panel(169,12,53,58,ink,putty,0x64566b,0x33233b)
  for(let j=0;j<5;j++)box(173,16+j*10,45,8,0x846473)
  for(let y of [17,64])for(let x of [174,217])oval(x,y,2,2,gold)
 }
})
residue(34,[[177,81,58,48],[97,20,59,46],[172,65,61,56]],
 '一只旧皮球卡在两台收音机中间，胶皮上有处补丁。|两张剪报贴到了一起。两边守门员穿的都是一号球衣。|修好的机器换了四颗新螺丝，缺了一角的面板也补上了。',({t},k)=>{
 if(!k){littleBall(210,101,13);box(202,101,6,5,0xac693f);box(203,102,4,1,gold)}
 else if(k===1){
  for(let i=0;i<2;i++){
   const a=99+25*i
   docketAt(a,26,24,34,1);box(a+4,33,16,18,i?postBlue:sunsetRed);micro(a+10,39,'1',cream)
  }
 }else{
  panel(180,71,48,40,ink,0xd2b28e,0x6c4c58,plum)
  for(let x of [184,223])for(let y of [75,106]){oval(x,y,2,2,amber);line(x-1,y,x+1,y,ink)}
  waveBox(187,79,35,21,t,0xff9451)
 }
},false)
residue(35,[35,70,72,42],
 '念到你家的时候，她用铅笔在地名表上划了五格。|收听席只摆了一只空碗。前面的红线正好有两格长。|天气表上以前画着雨滴的地方，重新盖上了一张白纸。',(s,k)=>{
 if(!k){
  docketAt(53,72,32,34,1)
  for(let j=0;j<5;j++)box(57+5*j,91,4,6,postBlue)
 }else if(k===1){
  kitchenBowl(68,105);box(43,107,56,3,ink);box(58,107,20,2,sunsetRed);box(68,105,1,6,putty)
 }else{
  docketAt(52,73,37,33,2)
  for(let i=0;i<4;i++)line(59+i*6,83,56+i*6,89,postBlue)
  box(51,86,40,16,cream);box(50,85,40,15,letterIvory);box(68,84,3,4,wood)
 }
},false)
