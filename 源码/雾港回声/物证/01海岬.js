// 01—04。票面与机芯各七格。齿痕、印泥、调谐纸在另一个人的房间有对照物。
function ship(x,y,c){
 poly(c,x-23,y,x+23,y,x+15,y+7,x-17,y+7)
 box(x-11,y-10,25,10,c);box(x-6,y-17,6,7,c)
 box(x+7,y-17,1,10,c);box(x+7,y-17,6,4,c)
 for(let i=0;i<4;i++)box(x-7+5*i,y-7,3,3,PALE)
 for(let k=0;k<3;k++)box(x-28+ri(0,12),y+9+2*k,ri(29,42),1,c)
}
function fare(holes,s,col=0x94bad8,num=18){
 box(17,23,149,78,Z)
 blank(13,19,148,77,col)
 for(let u of [13,161])for(let j=0;j<9;j++)oval(u,22+j*9,2,2,0x32253a)
 outline(20,24,134,63,BLUE);outline(22,26,130,59,BLUE)
 ship(52,55,BLUE)
 markText(84,34,s,BLUE,1);box(84,49,60,1,BLUE)
 micro(85,54,'NO.',BLUE);markText(102,51,String(num).padStart(5,'0'),CH,1)
 dotted(23,72,125,BLUE,false,2)
 for(let j=0;j<7;j++){
  const x=30+j*19
  ct(x,73,j+1,BLUE)
  if(j)box(x-10,72,1,24,BLUE)
  if(holes.includes(j+1)){
   oval(x,93,6,6,BLUE);oval(x,94,6,6,I);box(x-5,93,11,7,I)
  }
 }
}
piece(0,[20,70,132,29],'蓝票下沿有四个缺口',()=>{
 fare([1,3,4,7],'七号泊位')
 line(72,20,68,69,0x789ab2);line(73,20,69,69,0xa1c9df)
 official(65,38,'验','07',0x993e43)
})
piece(1,[26,59,127,42],'机上的四盏红灯',()=>{
 capBox(20,28,127,70,0x9a4c34)
 panel(25,33,116,60,I,0xffbe6a,0x87452e,CH);tacks(32,39,103,48)
 stripe(29,53,108,7,brass)
 markText(41,37,'验票',L);panel(76,35,45,16,Z,G,I,K);ct(98,37,'018',L,3)
 for(let i=0;i<7;i++){
  let x=40+14*i,t=[0,2,3,6].includes(i)
  box(x-5,64,10,25,K);lampEye(x,69,t,0xff6734,4)
  stripe(x-3,79,6,t?21:13,brass,false);micro(x-1,83,i+1,I)
 }
 stripe(150,15,6,60,brass,false);chamfer(142,10,21,14,5,I);chamfer(143,11,19,8,4,0xdd6235);box(148,12,8,2,J)
})
piece(2,[46,14,90,38],'值房那卷招领带',()=>{
 blank(28,12,128,86,0xbf7762)
 box(37,16,108,21,L);ct(87,20,'失 物 招 领',RD,2)
 tapeBody(39,40,.94,BR);micro(76,46,'18-A',K)
 box(133,49,3,37,G);box(137,50,3,37,CH);clipper(123,8)
})
piece(3,[27,44,82,47],'戴黄帽的人提过鱼箱',()=>{
 capBox(19,36,120,60,0x88a7bd)
 stripe(22,38,115,13,[L,PALE,BLUE]);box(22,52,115,4,BLUE)
 for(let x of [25,120]){stripe(x,37,13,57,chrome,false);panel(x-1,53,14,15,I,SIL,BLUE,K)}
 fishTag(49,61)
 poly(CH,95,52,122,51,120,83,109,79,96,88)
 poly(0xf25335,95,52,120,52,116,81,102,74,96,83);path(RD,101,55,110,68,104,64,106,81)
 micro(57,41,'08:21',K);box(62,28,35,3,BLUE)
})
piece(4,[41,30,94,57],'齿痕按进封蜡',()=>{
 capBox(17,31,132,64,0x6483a1)
 stripe(19,33,128,23,[L,PALE,BLUE]);box(19,55,128,4,I)
 stripe(25,30,11,62,chrome,false);stripe(129,30,11,62,chrome,false)
 wax(73,56,27);wax(103,56,21)
 cutKey(61,54,44,0,0x691d28)
 box(42,75,70,1,0xf47839);micro(86,83,'09:25',I)
})
piece(5,[33,51,112,39],'完整取下的钥匙模',()=>{
 blank(25,13,119,88,0xc98760,8);box(28,19,113,1,0xefaa77)
 wax(65,69,27,true);wax(99,68,22,true);cutKey(54,67,49,0,0x7e342a)
 cutKey(67,32,49)
 stripe(121,54,27,33,[0x943426,L,0x864232],false)
 box(128,48,12,6,I);poly(G,132,48,148,30,138,48);ct(135,67,'油',K)
 micro(33,26,'11:10',K)
})
function typeBox(a,lit=1){
 capBox(16,31,134,62,0x93432a)
 panel(21,36,124,52,Z,I,0x43303f,G)
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){
  let x=24+i*15,y=39+j*15,z=j===lit&&a[i]&&a[i]!==' '
  panel(x,y,15,15,Z,z?L:0xb69b8b,z?0xe3b276:0x645360,0x30202b)
  if(z)markText(x+2,y+2,a[i],a[i]==='三'?RD:I)
  else scrawl(x+3,y+5,8,1,SIL)
 }
}
piece(6,[24,49,120,23],'校样写着原定时刻',()=>{typeBox('开闸二十三点四十');micro(27,25,'A7   23 : 40',L)})
piece(7,[42,11,90,91],'晚潮副钟',()=>{
 dial(88,57,45,21,40);ct(89,72,'晚潮',BR);micro(76,36,'05 MIN',BR)
})
piece(8,[38,35,97,57],'提前两小时的水工章',()=>{
 stationery('闸门改期',4,0xefd790,1)
 ct(90,44,'提前两小时',RD,2);scrawl(40,66,47,3);official(113,79,'水工','07')
 stripe(16,57,20,38,brass,false);oval(26,54,13,13,CH);oval(26,51,12,12,BR);oval(22,47,4,3,RUST);stripe(9,88,35,10,brass)
})
piece(9,[20,43,130,48],'从九十兆赫起数',()=>{
 typeBox(' 港务试播  ',0)
 box(24,55,118,29,L);markText(29,57,'90.0',BLUE)
 for(let j=0;j<=40;j++)box(28+j*2.75,81-(j%10===0?10:4),1,j%10===0?10:4,BLUE)
 micro(99,61,'+ 0.1',BR);box(110,67,2,14,RD)
})
piece(10,[40,41,93,47],'九十三右边六格',()=>{
 stationery('试播单',3,0xe3ca98,6);markText(52,58,'93',BLUE,2)
 for(let i=0;i<6;i++)line(79+i*8,69,83+i*8,54,BLUE)
 path(BR,68,72,103,70,126,72);scrawl(41,86,66,1)
})
piece(11,[40,34,104,49],'十七人报完名后',()=>{
 blank(17,24,116,64,0xb98359)
 for(let i=0;i<4;i++)box(18,38+9*i,20,6,RD)
 box(33,38,11,43,Z);tapeBody(43,32,2.38,0x5d82a0)
 micro(74,38,'01-17',I);micro(110,68,'B',I)
 path(K,103,87,132,97,158,92,159,60,149,60,140,86,116,92)
})
piece(12,[75,33,69,60],'信上没有收信人的名',()=>{
 capBox(24,24,102,66,0x52709a);box(31,36,87,9,I);box(32,46,86,2,PALE)
 blank(43,42,112,54);path(0xbe8a5b,44,43,96,76,154,43)
 badge(52,49,'退',RD);official(131,65,'石桥','09')
 markText(72,81,'旧住户',BLUE);scrawl(52,77,27,1)
})
piece(13,[56,46,58,27],'瓷座两头断开',()=>{
 capBox(23,35,118,51,0xdab886)
 oval(84,61,34,22,0x775052);oval(84,61,29,18,K)
 for(let x of [44,122]){circle(x,61,14,V,G);circle(x,61,10,I,SIL);line(x-6,65,x+6,57,I)}
 for(let i=0;i<2;i++){
  path(i?L:SIL,49,61+i,67,61+i,76,56+i,81,59+i)
  path(i?L:SIL,118,61+i,103,61+i,96,67+i,89,65+i)
 }
})
piece(14,[53,19,69,39],'冰块压在饭盒上',()=>{
 capBox(27,46,112,49,SIL);stripe(30,47,109,19,chrome)
 stripe(42,48,14,46,[V,I,V],false);stripe(112,48,14,46,[V,I,V],false)
 capBox(60,29,39,22,0xafcadd);path(L,95,42,95,32,79,32)
 path(0xcadddf,92,52,92,69,94,76);oval(94,84,2,3,PALE);p(93,83,L)
})
piece(15,[108,32,39,47],'右边的人遮住了眼睛',()=>{
 cardPhoto(22,13,131,88,'79  07')
 smallBust(52,62,K,BR);smallBust(88,58,K,BLUE,0xd79264,2);smallBust(123,63,K,0xc58758,0xe1a879,3)
 poly(BLUE,108,77,107,60,112,51,116,56,117,75)
 chamfer(110,49,17,7,2,0xf8bd84);box(124,48,4,3,0xf8bd84)
})
