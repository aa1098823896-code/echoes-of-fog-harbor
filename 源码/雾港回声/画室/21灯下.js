residue(12,[[114,117,61,43],[116,14,78,45],[149,46,45,44]],
 '沟边多了一辆玩具车。两只前轮的大小不一样。|有人用蓝铅笔画出一条岔道，原本空白的地方也有轨道。|信封口垂着浸过水的工牌。右边那一行字没有了。',(s,k)=>{
 if(!k){
  panel(126,134,32,16,ink,cream,0xd84c27,0x952f38)
  box(129,135,26,7,postBlue);for(let i=0;i<4;i++)box(130+i*6,136,4,4,putty)
  box(121,141,5,7,0xb74835);box(122,141,3,3,cream)
  for(let [u,r] of [[126,3],[132,4],[153,5]]){oval(u,151,r,r,ink);oval(u,151,r-2,r-2,gold)}
  shortCord(159,145,174,153,2,putty)
 }else if(k===1){
  panel(119,18,71,39,ink,putty,0xdebf90,wood)
  for(let j=0;j<6;j++)box(123+9*j,20,1,34,0xb79672)
  for(let j=0;j<4;j++)box(121,23+10*j,65,1,0xe5cca6)
  path(postBlue,124,27,131,27,148,42,164,42,175,31,182,31)
  path(sunsetRed,148,43,159,29,177,26);oval(176,25,3,3,sunsetRed);p(176,25,cream)
  for(let u of [126,184])oval(u,20,2,2,wood)
 }else{mailPiece(153,49,35);path(ink,161,64,165,74,182,62);panel(164,72,24,14,ink,cream,0x91a4b8,postBlue);box(167,75,6,8,plum);box(176,76,9,2,putty)}
},false)
residue(13,[119,51,49,52],
 '木柜里露出一角褪色的学费单。红印朝外。|三只闹钟一起归了零，小锤还在来回摇。|有人把没写收信人的道歉信，塞到了摆锤后面。',({t},k)=>{
 if(!k){docketAt(132,61,31,34);box(129,60,8,8,0xe2b378);line(129,67,136,61,wood);micro(139,80,'1979',postBlue)}
 else if(k===1){
  for(let i=0;i<3;i++){let x=128+15*i,y=80-10*(i%2);oldClock(x,y,7,0,true);box(x-5+R(1.8*cos(16*t)),y-10,10,3,copper);for(let d of [-1,1])line(x,y+4,x+4*d,y+9,wood)}
 }else{mailPiece(129,72,29);line(146,59,149,97,gold);oval(149,95,5,5,copper);p(148,94,cream)}
})
residue(14,[65,37,63,40],
 '玻璃上贴了一张签收单，最后两个字重写了好几回。|一摞空白考勤卡晾在窗前，指印有黑的也有红的。|有人带着扳手拆了桥东那扇窗。窗框上缠着布。',(s,k)=>{
 if(!k){
  docketAt(77,39,33,33,2)
  for(let j=0;j<3;j++)path(0x4d4463,83+6*j,65,88+6*j,62,85+6*j,68,92+6*j,67)
 }else if(k===1){
  shortCord(65,36,126,34,4,ink)
  for(let i=0;i<5;i++){let x=66+12*i,y=37+R(3*sin(i*.9));box(x,y,11,22,putty);box(x+4,y-2,2,6,wood);for(let j=0;j<4;j++)box(x+2,y+4+j*3,6,1,0xc88465);oval(x+6,y+17,2,3,i%2?plum:sunsetRed)}
 }else{
  panel(70,39,53,32,ink,putty,0x364056,wood)
  for(let i of [71,107]){box(i,41,7,27,0xa69c98);for(let j=0;j<6;j++)box(i,41+4*j,7,1,putty)}
  line(75,69,110,44,cream);line(78,69,113,44,cream)
  oval(109,45,6,5,0xb3b7c6);box(110,40,6,5,0x33354b)
 }
})
residue(15,[54,52,63,49],
 '窗边挂着用表链做的钥匙。松手就会缩回去。|捷报贴上了玻璃。照片中间被剪开，透过缺口能看见海。|信鸽没飞远。歇在窗框上的时候，脚边亮了一下。',({t},k)=>{
 if(!k){
  oval(83,59,9,9,ink);oval(83,59,8,8,copper);oval(83,59,5,5,wood);p(83,59,cream)
  let n=6+R(3*sin(.83*t));for(let i=0;i<n;i++)oval(83,67+i*2,1,1,i%2?gold:cream)
  littleKey(83,69+2*n)
 }else if(k===1){
  const patch=[];for(let j=0;j<13;j++)for(let i=0;i<11;i++)patch.push(frame[(68+j)*250+77+i])
  docketAt(69,58,35,37,1);box(75,66,15,19,plum);for(let i=0;i<patch.length;i++)p(77+i%11,68+floor(i/11),patch[i])
 }else{doveAt(78,94,t);keepsake('钥',97,94)}
})
// 白沙，纸、病服、鸽舍、手印。
residue(16,[178,91,60,37],
 '两只瓶子之间，夹着一张蓝色洗衣票。|护士把第二部听筒搁到了第一部旁边。两根线打了结。|折坏的风车没丢。翅膀压在开水瓶底下。',({t},k)=>{
 if(!k){for(let j=0;j<2;j++)phial(189+31*j,116,j?0xba473c:0x5d81a3,23);keepsake('票',205,116)}
 else if(k===1){handsetWire(191,111,226,111,0xd75038);telephoneAt(193,114,sunsetRed,3);telephoneAt(220,114,postBlue,4)}
 else{
  line(191,103,222,116,honey)
  for(let i=0;i<3;i++){let a=i*PI/1.5;poly([0xe94732,cream,postBlue][i],191,104,191+11*cos(a),104+11*sin(a),191+7*cos(a+.94),104+7*sin(a+.94))}
  oval(191,104,2,2,gold);phial(213,116,postBlue,21)
 }
},false)
residue(17,[5,109,54,39],
 '出院条摊在藤筐上，四角拿夹子压平。|两位来认领的老人，一人折了一个角。|平时晾袜子的地方，挂着一双白手套。',(s,k)=>{
 if(!k){docketAt(16,111,34,28,2);for(let u of [16,47])for(let y of [112,135])box(u,y,3,5,0x664453)}
 else if(k===1){
  box(9,124,43,16,0xf4c790);line(9,126,50,126,sunsetRed);poly(0xa5594c,9,124,9,136,23,124);poly(0x8c8c9c,52,124,39,124,52,137)
 }else{
  line(3,116,58,120,plum)
  for(let i=0;i<2;i++){let x=22+18*i;handAt(x,131,putty,i?-1:1);box(x-5,134,11,7,0xd9c0bc);box(x-3,116,4,7,copper)}
 }
},false)
residue(18,[184,38,57,53],
 '鸽舍栏杆上挂出一条洗过的毛巾，还在滴水。|孩子背下来的半句话，被人抄在鸽舍外面。|铁丝断了三根，缺口刚好让翅膀穿过去。',({t},k)=>{
 if(!k){
  box(192,51,29,33,0xffddc0);for(let i of [55,58,77,80])box(192,i,29,1,postBlue)
  box(196,52,3,30,0xe1af92);box(212,51,2,33,0xdfb99c);box(218,84+mod(floor(t*8),9),1,2,0xc2ddeb)
 }else if(k===1){
  ribbonFlag(184,52,55,'别替我',0xfbc073,0x542938)
 }else{
  box(191,54,32,28,0x5a3244);for(let i=0;i<3;i++){let a=195+i*10;path(ink,a,49,a,57,a+4,62);path(copper,a,84,a,78,a-3,74)}
  doveAt(211,76,t,0,true)
 }
})
residue(19,[1,24,62,62],
 '两只大小不同的手在玻璃上叠了一会儿。小的那只先离开。|窗前的纸条没有姓，只有一个大大的“穗”。|名单上的红字长出了一行，最底下的空格有一个问号。',(s,k)=>{
 if(!k){
  handAt(35,54,0xaf5350);handAt(34,54,0xffdfc3)
  handAt(30,60,0xb64639,-1);handAt(29,60,0xe99563,-1)
  for(let i=0;i<24;i++)p(ri(19,45),ri(39,67),cream)
 }else if(k===1){
  path(wood,14,39,28,27,45,39);panel(13,38,35,29,ink,putty,0xffd095,wood);signage(25,46,'穗',0x973236);seastarAt(18,42,sunsetRed,3)
 }else{docketAt(16,31,34,48,1);for(let j=0;j<4;j++)box(21,59+3*j,19,1,sunsetRed);micro(41,69,'?',plum)}
})
// 戏园
residue(20,[16,94,66,30],
 '梳妆台上有八枚发条。右下角压着一张戏票。|那张报纸被剪得只剩一圈边。镜子从纸里露出来。|银纸铺在妆盒上，凹下去的地方正好是一双鞋印。',(s,k)=>{
 if(!k){keepsake('票',66,118);paperGears(26,114,8)}
 else if(k===1){
  for(let y of [95,115]){box(20,y,49,5,putty);for(let i=0;i<5;i++)box(23+9*i,y+2,6,1,wood)}
  for(let j=0;j<5;j++)box(20+11*j,100,5,15,letterIvory)
 }else{box(25,100,43,16,0x99a6bd);for(let i=0;i<10;i++)line(26+i*3,114,36+i*3,101,putty);for(let a of [41,51]){oval(a,108,3,6,0x6a5673);box(a-2,109,5,2,0xa1adbe)}}
},false)
residue(21,[[40,74,168,52],[32,113,64,35],[129,90,72,26]],
 '有人把舞台的末景换成海，天和水一直连到幕边。|舞台前堆了一沓加印的戏票。过了点也没散。|一只小船还拴在岸边。海面上的白光已经扫了好几遍。',({t},k)=>{
 if(!k){
  spotlight(164,89,29,22,0xff8954,.25)
 }else if(k===1){
  for(let i=0;i<4;i++){box(36+10*i,126-i*2,21,13,ink);box(37+10*i,126-i*2,19,12,i===1?0x83abca:cream);box(38+10*i,128-i*2,8,3,sunsetRed)}
 }else{spotlight(155+R(23*sin(t)),91,21,20,putty,.65);paperBoatAt(175,106,letterIvory);shortCord(183,104,210,96,4,cream)}
})
residue(22,[67,63,42,49],
 '木偶放下了右手。一枚螺丝靠在它脚边。|木匠把徒弟从前那套凿子又排了出来。|登记册上五个名字被划掉了。第六个名字的前面画着一朵花。',({t},k)=>{
 if(!k){dollAt(90,77,.7,t,0x517192,false);oval(102,101,3,2,0xb3b3b2);line(100,101,106,98,ink)}
 else if(k===1){panel(67,82,36,22,ink,amber,wood,plum);for(let i=0;i<4;i++){let a=74+i*7;box(a-1,71+i%3*3,3,23,0xc1bec2);box(a-2,84,5,14,0xd89549);box(a-2,87,5,2,plum)}}
 else{docketAt(74,68,28,33,2);for(let i=0;i<5;i++)line(78,77+i*3,98,75+i*3,sunsetRed);seastarAt(79,94,sunsetRed,4)}
})
residue(23,[[60,118,49,30],[46,31,95,60],[170,46,56,46]],
 '门前摆了双旧靴。右脚的鞋底上补了一块帆布。|布景上的帆船后面，用粉笔勾出了一排厂房。|小锁的外面，又有人用白漆画了一把锁。',(s,k)=>{
 if(!k){footgear(66,137,0xa65139);footgear(84,141,0x774860);box(89,138,7,3,0xdfac75)}
 else if(k===1){
  path(cream,46,77,46,58,64,48,64,58,78,49,78,58,100,56,101,37,107,37,108,57,127,57,127,78,46,78)
  for(let j=0;j<7;j++)box(51+j*10,64,5,5,0xf7b673)
 }else{
  const x=191
  for(let j=0;j<2;j++){path(cream,x-12+j,65,x-12+j,58,x-6,52+j,x+7,52+j,x+12-j,58,x+12-j,65,x+21-j,65,x+21-j,85-j,x-17+j,85-j,x-17+j,65,x-12,65)}
  oval(x+1,73,3,3,cream);box(x,73,3,8,cream)
 }
})
