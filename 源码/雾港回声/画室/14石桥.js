// 石桥街。两种信物，一种会自己越过画面，一种被一针一针编回来。
function mailPiece(x,y,w=22,c=0xffdda1,k=0){
 const h=R(w*.61)
 panel(x,y,w,h,ink,0xffe5b4,c,0xa36147)
 if(k===0||k===2){
  path(0x9c5151,x+1,y+1,x+R(w/2),y+R(h*.6),x+w-2,y+2)
  box(x+R(w/2)-1,y+R(h*.56),3,3,0xd53728)
 }else{
  box(x+w-7,y+2,5,6,0xc03729)
  for(let j=0;j<3;j++)box(x+3,y+4+3*j,R(w*.36),1,0x67415c)
 }
 if(k===2)for(let a=x+1;a<x+w-2;a+=3)p(a,y+h-2,0x46478c)
}
function parcelAt(x,y,w,h,c=0xb37146,k=0){
 panel(x,y,w,h,ink,mix(c,0xffdeb3,.51),c,mix(c,ink,.37))
 let i=x+R(w*.43),j=y+R(h*.4)
 box(x+1,j,w-2,2,0x61334a);box(x+1,j,w-2,1,putty)
 box(i,y+1,2,h-2,0x794055);box(i,y+1,1,h-2,putty)
 if(k){box(i+4,j+3,7,5,0xffcd82);box(i+5,j+4,4,1,0x5b4750)}
 else{line(i-3,j-3,i+5,j+3,0x904332);box(i-1,j-1,4,3,0xf6b065)}
}
function mailboxWall(x,y,u,v,c=0x6a4251){
 panel(x-2,y-3,19*u+6,15*v+6,ink,copper,c,wood)
 for(let j=0;j<v;j++)for(let i=0;i<u;i++){
  let a=x+i*19,b=y+j*15,z=i+3*j
  panel(a,b,19,15,plum,mix(c,putty,.48),mix(c,wood,(z%4)*.12),ink)
  box(a+3,b+4,13,3,ink);box(a+7,b+9,5,2,0xe4a468)
  if(z%4===1){box(a+4,b+6,11,5,putty);box(a+12,b+6,2,3,0xb63a3f)}
  else if(z%9===0){box(a+3,b+3,14,10,0x301f35);p(a+7,b+9,amber)}
 }
}
function mailBag(x,y,c){
 oval(x,y-6,14,6,ink)
 poly(c,x-12,y-7,x-10,y-18,x-6,y-22,x-7,y-28,x+4,y-27,x+3,y-23,x+11,y-17,x+13,y-4,x+8,y-2,x-10,y-2)
 box(x-7,y-24,12,2,0xc84d2f);path(0x814344,x-3,y-22,x-6,y-11,x-4,y-5)
 box(x+2,y-17,6,11,putty);box(x+3,y-15,4,2,0x803545)
}
makeSet(28,[0x6a474b,0x8f4b3e,0x72504c,3],[96,22,0xffb351],[67,11,103,70,3],[[118,119],[202,100],[54,114],[157,111]],
 [[116,-1,'stamp'],[158,1,'sort'],[73,-1,'write'],[135,1,'lift']],
 [[4,14,49,27,'明信片','街上只要有人买了蓝邮票，柜台里就会多出一张写着海的明信片。角落被人揭开过。'],[181,38,62,25,'无主信箱','第三行中间的那一格没有锁眼。原来是专收匿名举报的。'],[45,103,40,18,'印泥','三个盒子，红给急件，蓝给挂号，白的那只没有颜色。']],
 s=>{
  mailboxWall(176,15,4,5,0x8b4d3c);mailboxWall(-2,7,3,3,0x685266)
  lampRail(78,12,79,0xffc27a)
  panel(83,23,67,22,ink,0xf78c5c,0xb03930,0x5d2131)
  signage(89,28,'石桥邮局',0xffdb8d,2)
  line(1,18,64,27,ink)
  mailPiece(5,20,25,0xf2c086,1);mailPiece(27,24,23,0xa7c7e7,2)
  box(11,18,3,5,amber);box(45,22,2,5,amber);oldClock(150,60,12,s.t,true)
  tableAt(0,97,76);counterScale(21,95,s.t);stampHolder(44,96)
  lowCabinet(174,96,78,44,0x704051);paperStack(179,95,18,3)
  littleFan(231,72,s.t)
  for(let x of [62,166]){box(x,0,5,119,0x432337);box(x,0,2,116,0xb26842)}
  for(let x of [70,158]){box(x,91,2,20,copper);oval(x,89,2,2,amber)}
 },s=>{
  box(0,113,250,60,0x582738)
  tableAt(-2,113,254,61,0xa75839,0x723843)
  for(let i=0;i<4;i++){
   let x=64*i;panel(x,125,62,51,ink,0xc47741,0x8b443b,0x4f2033)
   panel(x+4,129,54,38,wood,0x5a2936,0x6f3436,0xae5036)
   box(x+9,134,43,7,ink);box(x+10,140,41,1,copper)
   signage(x+18,146,['寄递','挂号','汇兑','退件'][i],0xf3be7d,2)
  }
  box(22,139,24,7,putty);line(22,140,32,144,0x994556)
  for(let i=0;i<3;i++){let x=53+12*i;oval(x,112,6,3,ink);oval(x,111,5,2,[0xb63234,0x4b618e,putty][i])}
  paperStack(178,112,21,5);mailPiece(201,103,17,putty,2)
  box(0,0,250,5,0x482235);box(0,4,250,1,amber)
 })
makeSet(29,[0x5b4055,0x65384c,0x433553,1],[158,28,0xed9553],[173,11,66,48,3],[[126,115],[41,66],[194,99],[213,149]],
 [[137,-1,'weigh'],[154,-1,'fold'],[77,-1,'lift'],[183,1,'sort']],
 [[83,76,55,42,'邮秤','刻度旁边贴着一粒米。打包工说，这一粒算他自己的邮费。'],[10,49,73,24,'纸包','大小不一，外面的纸却印着同一家茶铺。凑齐了能拼成一幅山水。'],[4,119,56,37,'袋子','麻袋角上缝着你们学校的校徽。用的是从校服膝盖上剪下来的布。']],
 s=>{
  steelSpar(86,0,143);rack(6,6,83,104,3,0x774647)
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   let x=9+j*25,y=37+i*33,h=ri(14,25)
   parcelAt(x,y-h,23,h,pick([0x9c6a4c,0x854156,0x875e54]),(i+j)%2)
  }
  wholeTape(102,25,29)
  shortCord(91,7,184,1,19,0x271326);ceilingLight(145,25,0xc45333,true)
  wallArt(106,52,27,28,putty,2)
  tableAt(184,99,76,38);paperStack(192,98,22,5)
  parcelAt(214,71,31,29,0xd37637,1);mailBag(224,136,0xce7a46)
  box(1,3,248,5,0x40243b);box(1,4,247,1,0xb5654e)
  pipe(172,0,172,104,0x92504a)
  counterScale(111,116,s.t)
 },s=>{
  tableAt(88,117,86,55,0xcb6b39,0x6d303a);box(103,114,17,3,copper)
  let a=mod(s.t*.12,1)
  box(0,146,250,27,0x372339);box(0,145,250,4,0xb8723f)
  for(let j=-1;j<15;j++)gearWheel(j*19+R(19*a),159,7,s.t*.8,0x70414a,4)
  for(let i=0;i<3;i++){
   let u=mod(85*i+s.t*2.28,279)-25;parcelAt(u,129-5*(i%2),24,16+5*(i%2),[0x9f4f34,0xc18b57,0x78687b][i],i%2)
  }
  mailBag(20,147,0xb56c49);mailBag(45,151,0xaa5351);mailBag(4,157,0xd2955e)
 })
function wholeTape(x,y,w){
 for(let j=0;j<3;j++){let a=x+j*8;oval(a,y,10,11,ink);oval(a,y,9,10,0xbc6b3d);oval(a,y,7,8,0xffd88c);oval(a,y,5,6,0x402944)}
 box(x+7,y+11,6,24,0x9a5b49);box(x+10,y+11,2,21,0xe6a555)
}
function yarnAt(x,y,r,c){
 oval(x,y,r+1,r,ink);oval(x,y-1,r,r,c)
 for(let j=-r;j<=r;j+=3){
  let u=R(Math.sqrt(r*r-j*j)*.72)
  line(x+j*.63-u,y-1-j*.63-u,x+j*.63+u,y-1-j*.63+u,mix(c,putty,.39))
 }
 line(x-r*.74,y+r*.52,x+r*.4,y-r*.81,mix(c,ink,.35))
}
function knitted(x,y,w,h,c,k=0){
 box(x,y,w,h,0x501f36)
 box(x+1,y,w-2,h-1,c)
 for(let j=3;j<h;j+=4)for(let i=3;i<w-3;i+=5){
  let tone=j%20<5?0xffbc75:mix(c,j%20>14?ink:putty,.31)
  line(x+i,y+j-2,x+i+1,y+j,tone);line(x+i+2,y+j-2,x+i+1,y+j,tone)
 }
 for(let i=1;i<w-1;i+=3)box(x+i,y+h-1,1,3+mod(i+k,4),c)
}
makeSet(30,[0x76485a,0x8e4d54,0x51314a,0],[168,17,0xffad7b],[17,10,94,76,3],[[156,114],[43,105],[224,87],[81,121]],
 [[137,1,'stitch'],[81,-1,'sew'],[119,1,'fold'],[98,1,'drink']],
 [[19,18,89,56,'蓝玻璃','边上磕破一角，用手去探只摸到柔软的线头。'],[151,85,71,65,'织机','挑高一根针，两边的同伴跟着动。最底下的织片上有一个补丁。'],[13,117,73,34,'线篮','一团毛线缠着半张纸条，上面写着，晚饭在锅里。']],
 s=>{
  for(let y=15;y<82;y++)for(let i=20;i<108;i++)glaze(i,y,0x3864c4,.4)
  for(let i=0;i<5;i++)knitted(-9+23*i,6,23,12,0xb45f53,i)
  knitted(5,7,15,73,0xbb5450)
  shortCord(110,16,247,1,14,copper)
  for(let i=0;i<5;i++){
   let x=129+i*24,y=R(15-i*4+13*sin((x-110)/136*PI))
   knitted(x,y,20,28+(i%3)*9,[0x744c85,0xb72a3a,0x365986,0xbc783a,0x9d3358][i])
   box(x+8,y-2,3,5,putty)
  }
  ceilingLight(121,23,0xa74543,true)
  tableAt(0,102,96,42);floweringPot(26,102,32,1)
  rack(199,64,55,67,3,0x8a4542)
  for(let i=0;i<9;i++)yarnAt(209+15*(i%3),77+20*floor(i/3),7,pick([0xc2444c,putty,0x6178aa,0xbb73ad]))
  linenPile(57,101,3)
 },s=>{
  tableAt(150,116,85,42,0xa45338)
  let a=s.cast[0],p=a?.post==='stitch'?R(3*sin(a.t*2.8)):0
  for(let i=0;i<6;i++){
   let x=159+11*i,b=91+(i%2?-p:p)
   box(x,b,2,24,0xc39986);oval(x,b,2,3,amber);box(x,b,1,1,ink)
   line(x,b+2,x-2,114,0xf95335)
  }
  box(152,111,83,4,copper);knitted(158,113,62,33,0xc9333a)
  oval(54,149,37,7,0x26182a)
  for(let i=0;i<6;i++)yarnAt(34+16*(i%3),129+floor(i/3)*6,9,pick([0xad3554,0xd79d58,0x9067a2,0x60809c]))
  poly(wood,13,133,85,133,77,149,24,149)
  for(let i=0;i<5;i++)box(13+i*2,133+i*3,72-4*i,1,0xc0713e)
  shortCord(85,139,139,149,8,0xe14132);shortCord(139,149,163,139,6,0xe04132)
  yarnAt(132,150,9,0xc23e39)
 })
function nightMailView(s,x,y,w,h){
 windowTo(x,y,w,h)
 let a=mod(s.m,45),f=clamp(0,(a-5)/5,1)*clamp(0,(43-a)/4,1)
 let dx=R(a<5?0:a<10?(a-5)**2*6:a<39?150+(a-10)*60:1890+240*(1-(43-min(a,43))**2/16))
 for(let i=0;i<10;i++){
  let u=mod(i*51-dx*.42,w+68)-54,v=y+15+(i%3)*5
  box(u,v,37,50,0x51435d);box(u+8,v-4,11,5,0x674359)
  for(let j=0;j<4;j++)for(let k=0;k<3;k++)box(u+3+8*j,v+4+9*k,5,6,mod(i+2*j+k,5)===0?amber:0x373454)
 }
 for(let i=0;i<6;i++){
  let q=mod(i*54-dx,324)-52
  box(q,y,5,h,0x593442);line(q,y,q+52,y+h,0x4f2f44);line(q+1,y,q+53,y+h,0x4f2f44)
 }
 box(0,y+h-8,250,5,0x4a2636);box(0,y+h-8,250,1,0xa46a53)
 windowTo()
 return f
}
makeSet(31,[0x414662,0x773949,0x553748,2],[58,19,0xffb87b],[39,14,165,58,4],[[50,105],[163,96],[225,80],[95,114]],
 [[116,-1,'sort'],[151,1,'fold'],[78,-1,'read'],[176,1,'wheel']],
 [[43,13,143,56,'车窗','两根栏杆过去，三扇亮着的窗，两根栏杆，又是那三扇窗。车绕着石桥兜圈子。'],[15,91,72,33,'卧铺','棉布枕套里装着他想去的地方。地图的折角压在他耳朵下面。'],[214,63,29,24,'铅封','原来夹过一根头发。头发掉了，只剩一个细小的孔。']],
 s=>{
  let f=nightMailView(s,42,16,159,52)
  for(let x of [36,89,147,199])steelSpar(x,12,63,0x764042)
  box(0,0,250,10,0x352538);lampRail(78,5,88,0xf8c476)
  pipe(6,78,245,78,0x8e4650)
  box(8,81,63,12,0x2c2037)
  wallArt(3,17,28,55,0x795772,2);panel(212,14,35,91,ink,0xc77749,0x814355,plum)
  blueMap(216,25,27,33);box(218,70,24,4,0x43223b);box(225,72,6,9,copper);box(226,74,4,4,wood)
  box(15,95,73,32,0x70353b)
  box(15,100,73,5,0xd58348);oval(34,99,18,5,0xe0c290)
  knitted(48,98,41,21,0x6b5a94)
  tableAt(150,97,63,49);paperStack(154,96,24,4)
  for(let j=0;j<3;j++){
   let u=56+58*j,v=R(3*f*sin(s.t*.7+j))
   line(u,9,u+v,24,0x382333);oval(u+v,25,3,4,0xa15443);oval(u+v,25,2,2,ink)
  }
 },s=>{
  tableAt(85,119,80,46);mailPiece(91,109,16,putty,1);stampHolder(150,118)
  for(let i=0;i<3;i++)mailBag(19+25*i,148+(i%2)*7,[0x9d6d54,0xa05344,0xcb8d52][i])
  box(0,159,250,14,0x2c2236);box(0,159,250,3,0xd28057)
  for(let i=0;i<3;i++){parcelAt(171+i*26,135,25,22,0xb0744d,1)}
  parcelAt(194,110,36,25,0x945443)
 })
