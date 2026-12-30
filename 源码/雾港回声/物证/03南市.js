// 09—12。袋口的分量、碗底的欠费、纸花的颜色和借给别人的名字。
function sole(x,y,c=BLUE){
 oval(x,y,5,7,c);oval(x+1,y+12,4,3,c)
 for(let j=0;j<4;j++)oval(x-4+j*3,y-12+R(j*.55),j===0?2:1,j===0?2:1,c)
}
function slipN(x,y,a,b,c){
 blank(x,y,39,69,c)
 circle(x+19,y+7,3,BR,I);line(x+19,y+7,x+16,y-14,0xc8aa8c)
 if(a)ct(x+19,y+20,a,CH)
 if(b)ct(x+19,y+42,b,BR)
}
function shards(x,y){
 poly(I,x,y-17,x+11,y-15,x+6,y-5,x+13,y+2,x+7,y+7,x+3,y+14,x,y+8,x-2,y-3)
 path(BR,x+7,y+7,x+8,y+13,x+6,y+17,x+11,y+27)
}
function signedBowl(name,design=BLUE,crack=false){
 porcelain(89,50,61,0xd8bf9f,design)
 oval(89,51,50,9,0xeeb54f)
 for(let j=0;j<9;j++)oval(ri(55,122),ri(47,54),ri(1,3),ri(1,2),pick([BR,J,0xffe3ad]))
 if(name){oval(89,72,15,12,L);ct(89,66,name,design)}
 if(crack)shards(41,54)
}
function blossom(x,y,c=0xe35337,s=7){
 for(let i=0;i<6;i++){
  const a=x+cos(i*PI/3)*s,b=y+sin(i*PI/3)*s
  circle(a,b,R(s*.77),mix(c,K,.6),c);path(mix(c,L,.36),a,b+2,x,y)
 }
 circle(x,y,R(.52*s),BR,G);p(x-1,y-1,L)
}
function tagWire(x,y,col){
 line(x,y-17,x+2,y+12,J);line(x+2,y+12,x-6,y+24,col);line(x+2,y+12,x+6,y+23,col)
 box(x-2,y+14,6,8,col);box(x-3,y+22,8,3,col)
}
piece(32,[32,37,113,49],'十三两，末笔像脚印',()=>{
 chamfer(23,29,129,64,9,Z);chamfer(22,25,129,64,9,I)
 chamfer(24,27,125,60,8,0xb4abb0)
 outline(31,33,111,48,BLUE);circle(38,42,5,I,K)
 path(G,38,42,20,17,43,10,50,23,38,42)
 micro(77,37,'# K-17',V)
 for(let i=0;i<12;i++){
  let u=41+i*7
  line(u,52,u-2,71,L);line(u+1,52,u-1,71,K)
 }
 sole(131,60)
})
piece(33,[39,46,99,41],'砝码要凑到十三两',()=>{
 stationery('面钱',4,0xebc797,3);scrawl(40,44,64,1)
 for(let i=0;i<4;i++){
  const u=48+i*23
  ringMark(u,65,10,BR);ct(u,59,[2,3,5,8][i],K)
 }
 ct(90,82,'十三两没下锅',BLUE)
})
piece(34,[47,45,87,44],'蓝纸背面印着新生',()=>{
 blank(29,16,127,90,BLUE);stationery('领物条',3,0xe3cec4,0)
 box(57,48,70,32,0xbdc4b5);ct(90,58,'新　生',0x65728b,1)
 path(0xffedc7,137,15,147,15,146,84,137,95);scrawl(39,89,57,1)
})
piece(35,[65,53,47,39],'缺了口的碗上是欠',()=>signedBowl('欠',BLUE,true))
piece(36,[70,61,52,35],'第二字盖着电',()=>{
 capBox(19,29,127,57,RUST)
 for(let i=0;i<9;i++){
  const u=30+13*i
  box(u,35,2,43,K)
  for(let j=0;j<4;j++)oval(u+1,40+j*9+(j>i%3?6:0),5,4,CH)
  oval(u,40,4,3,0x80322b);box(u-2,39,3,1,G)
 }
 blank(40,60,83,38,L);dotted(45,83,70,BR)
 badge(76,66,'电')
 stripe(125,44,21,38,[0x7b372a,0xe67b47,0x9b4233,0x521d22],false)
 chamfer(118,74,37,15,2,BR);box(119,86,35,4,CH)
})
piece(37,[109,35,44,62],'笼底第三签是费',()=>{
 for(let i=0;i<9;i++)stripe(34+i*13,15,4,78,brass,false)
 stripe(22,29,129,7,brass);stripe(22,75,129,10,brass)
 for(let j=0;j<3;j++){
  const x=24+44*j
  slipN(x,31,j===2?'费':'','',0xe8be86)
  if(j<2){scrawl(x+8,56,23,2);box(x+4,51,30,17,BLUE)}
  micro(x+8,84,j===2?'A728':'678',BR)
 }
})
piece(38,[37,36,100,63],'前三朵红、白、红',()=>{
 ringMark(86,66,36,G,2)
 for(let i=0;i<9;i++)blossom(86+36*sin(.3+.7*i),66+34*cos(.3+.7*i),0xce7940,4)
 for(let i=0;i<3;i++){
  let x=53+34*i,y=i===1?34:45,col=i===1?L:0xed4636
  tagWire(x,y+10,col);blossom(x,y,col,10)
 }
 path(G,83,20,85,12,97,12,98,15)
})
piece(39,[83,26,58,48],'黄签一段单独标了穗',()=>{
 capBox(28,27,113,66,0x7b4136);box(34,33,102,53,I)
 tapeBody(37,32,.12,0xeca341)
 box(91,34,36,19,0xf9c22d);ct(109,37,'穗',K)
 for(let x of [42,62,82])box(x,89,15,8,SIL)
})
piece(40,[24,27,129,65],'红一白二黄三蓝四',()=>{
 panel(20,24,136,67,K,SIL,L,BR)
 for(let i=0;i<4;i++){
  const x=24+i*33
  panel(x,28,30,59,V,L,0xccbbac,0x94675e)
  blossom(x+15,45,sigColors[i],7);ct(x+15,68,i+1,K)
 }
 path(BR,58,25,63,32,60,38,64,47);screwAt(24,24);screwAt(151,85)
})
piece(41,[43,46,84,42],'四名一格，第三字带点',()=>{
 stationery('幼名账',4,0xf1d7ad,0)
 for(let i of [42,137])box(i,39,1,57,BR)
 markText(49,56,'枣 禾 穗 莲',BLUE,2);oval(103,56,2,2,RD)
 scrawl(47,44,79);scrawl(47,78,66,2);clipper(26,8)
})
piece(42,[32,32,66,58],'刻着脚印的钥匙',()=>{
 torn(80,28,69,60,0xf5dfac);markText(87,36,'登记',BR);scrawl(89,57,38,3)
 cutKey(54,58,69);circle(54,58,11,BR,G);box(47,50,14,17,G);oval(54,60,4,6,K);for(let i=0;i<4;i++)p(50+2*i,51,K);box(50,60,9,7,G)
})
piece(43,[30,38,117,51],'四栏只留小名',()=>{
 blank(17,24,143,71,0xe8ceb4)
 ct(88,30,'寻名启事',K,3)
 box(25,46,126,1,K);box(25,48,126,1,K)
 for(let i=0;i<4;i++){
  const x=28+31*i
  outline(x,53,29,28,BR);if(i===2)ct(x+14,61,'小名',BR)
  else scrawl(x+4,60,20,3,V)
 }
 for(let i of [29,122]){line(i,53,i+26,81,RD);line(i+26,53,i,81,RD)}
})
piece(44,[51,39,76,28],'水干了，剩下粗盐',()=>{
 porcelain(86,57,60,PALE,V)
 for(let j=0;j<24;j++)box(ri(58,115),ri(52,60),ri(1,3),ri(1,2),L)
})
piece(45,[25,28,56,59],'缺口朝左',()=>{
 porcelain(88,49,60,0xd5b49a,BR);shards(45,45)
 path(BR,51,63,58,72,70,69,68,75,72,82)
})
piece(46,[91,44,58,44],'朱砂落在封口边',()=>{
 blank(22,41,127,56,0xdea66d)
 poly(L,22,40,85,9,149,40);blank(38,30,91,41,0xf7d496);markText(54,37,'给账房',K)
 poly(0xbe724d,22,41,86,79,149,41,149,97,22,97);line(22,97,70,70,CH);line(147,97,106,67,CH)
 for(let k=0;k<45;k++)oval(117+ri(-12,12),58+ri(-11,12),ri(0,2),ri(0,2),pick([RD,RUST,BR]))
})
piece(47,[59,44,59,51],'宁的横笔往下斜',()=>{
 for(let x of [57,114])box(x,11,3,29,G)
 capBox(29,34,109,62,0x6c3827)
 outline(36,41,94,47,G)
 for(let k=-1;k<=1;k++){
  line(79,44+k,84,49+k,J);path(J,64+k,57,65+k,51,103+k,51,101+k,57)
  line(67,59+k,100,65+k,J);path(J,86+k,63,86+k,79,82+k,81,80+k,79)
 }
})
