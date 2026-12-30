// 05—08。早期硝片的齿孔、试刻痕和梭里的小样。
function negative(x,y,w,h,a){
 box(x+2,y+4,w,h,Z);box(x,y,w,h,I)
 for(let i=0;i<w-5;i+=8)for(let j of [3,h-7])box(x+2+i,y+j,5,4,0xa06445)
 const q=floor((w-4)/a)
 for(let i=0;i<a;i++){
  const u=x+3+i*q
  box(u,y+10,q-2,h-20,0x78414a)
  stripe(u+2,y+12,q-6,h-24,[0x5d364b,0xc47145,0x492a37])
 }
}
function recordDisk(x,y,r,no='78'){
 circle(x+2,y+3,r,Z,I)
 for(let j=0;j<r;j++){
  const z=[K,0x493249,0x36243a,0x513745][j%4]
  oval(x,y,r-j,r-j,z)
 }
 for(let i=0;i<r;i++){
  for(let s of [-1,1])path(mix(SIL,K,(i%4)*.24),x+s*i*.22,y+s*i*.86,x+s*i*.52,y+s*i*.79,x+s*i*.67,y+s*i*.56)
 }
 circle(x,y,15,I,0xc65332);ringMark(x,y,12,J);circle(x,y,4,BR,Z)
 micro(x-4,y-10,no,L)
}
function cloth(x,y,w,h,red){
 box(x,y,w,h,red?0xffce8e:0xe7ceae)
 if(red){
  for(let i=x+5;i+3<x+w;i+=9)for(let j=y+5;j+3<y+h;j+=8)oval(i,j,2,2,RD)
 }else{
  for(let i=x+3;i<x+w;i+=5)box(i,y,1,h,BLUE)
  for(let i=y+3;i<y+h;i+=5)box(x,i,w,1,BLUE)
 }
 for(let u of [x,x+w-1])for(let j=0;j<h;j+=4)box(u-1,y+j,3,2,I)
}
function mailFace(name,seal,line1,line2){
 blank(16,20,146,77,0xe9b87f)
 for(let j=0;j<2;j++)for(let i=0;i<13;i++)poly(i%2?RD:BLUE,17+i*11,21+70*j,22+i*11,21+70*j,26+i*11,25+70*j,21+i*11,25+70*j)
 for(let i=0;i<6;i++)outline(23+i*10,31,9,10,RD)
 box(129,29,24,28,L);box(131,31,20,23,BLUE);tidemark(132,44,true,J)
 if(seal)official(119,43,seal,'86')
 if(name)ct(90,51,name,CH,2)
 if(line1)markText(34,72,line1,BLUE)
 if(line2)micro(109,82,line2,K)
}
piece(16,[38,55,110,42],'槽下的三组拍数',()=>{
 capBox(23,39,126,58,0x6a3940)
 for(let i=0;i<3;i++){
  const a=32+i*37
  panel(a,43,34,45,Z,RUST,0x35202f,CH)
  box(a+4,49,26,14,[0xf7b858,0xc3784f,0xef8251][i])
  ct(a+17,50,['显影','停显','定影'][i],CH)
  for(let j=0;j<[3,1,5][i];j++)box(a+5+5*j,70,3,12,J)
 }
 negative(48,10,85,34,3);for(let i=0;i<7;i++)ringMark(ri(34,119),ri(20,41),ri(2,6),0xdeb48d)
})
piece(17,[49,43,59,48],'雨衣下藏着一顶小帽',()=>{
 cardPhoto(22,10,130,95,'07 / 1979')
 box(84,16,3,71,0xb5866d);box(29,27,116,3,0x683b44)
 smallBust(55,66,K,0xbb7843,0xe59768,1)
 smallBust(83,58,K,BLUE,0xdd855b,3)
 oval(73,78,13,10,BR);oval(73,71,8,8,0xf2a977);oval(73,65,10,6,0xd75937)
 box(62,64,21,5,J);oval(75,57,3,4,J)
 smallBust(122,64,K,K,V,1)
 box(112,49,20,13,I);circle(122,55,5,SIL,BLUE);p(120,53,L)
 path(PALE,89,41,101,26,94,38,109,19)
})
piece(18,[65,55,75,34],'两个扣眼没有对齐',()=>{
 poly(I,26,36,99,19,147,70,71,99)
 poly(0x44567c,26,31,95,15,143,66,71,95)
 for(let i=0;i<4;i++)line(29+i*20,33-i*4,72+i*20,84-i*5,0x7383a0)
 poly(0x283752,56,72,127,48,146,68,73,98)
 path(G,56,72,125,49,145,67,72,97)
 for(let [u,v] of [[82,77],[119,69]]){line(u-7,v+3,u+5,v-3,L);line(u-6,v+4,u+5,v-2,I)}
 for(let i=0;i<11;i++)box(44+i*4,33-i/5,2,1,PALE)
 path(SIL,51,27,53,22,51,25,61,18,77,17);box(19,26,12,66,G)
 for(let i=0;i<14;i++)box(19,28+i*4,i%5?4:9,1,K)
})
piece(19,[27,61,125,29],'开机的三次响声',()=>{
 capBox(19,32,131,61,0x803133)
 panel(26,39,117,43,I,RUST,K,RD)
 lampEye(40,48,true,J);markText(52,43,'开机',L);micro(111,45,'02',L)
 box(32,69,103,1,0x94605c)
 for(let u of [44,79,114])path(J,u-4,69,u,59,u+1,76,u+4,69)
 tacks(23,36,124,52)
})
piece(20,[18,41,139,56],'出门、脚印、轮子的边号',()=>{
 negative(12,21,152,76,3)
 outline(26,36,25,36,I);box(29,39,15,32,Z)
 oval(42,48,4,5,G);poly(BR,39,53,45,53,49,65,36,65);box(39,66,2,7,G);box(45,66,2,6,G)
 for(let u of [81,96]){
  let j=u===81?52:60
  oval(u,j,5,8,K);oval(u,j+12,4,3,K)
 }
 ringMark(136,54,14,L,2);circle(136,54,3,K,J)
 for(let j=0;j<8;j++)line(136,54,136+17*sin(j*PI/4),54+17*cos(j*PI/4),G)
 for(let j=0;j<3;j++){box(18+49*j,73,31,14,I);ct(34+49*j,74,[2,6,4][j],L)}
})
piece(21,[36,40,74,57],'场记写下的先后',()=>{
 stationery('场记',4,0xe7c594,4)
 ;['出门','脚印','转轮'].forEach((s,j)=>markText(40,42+15*j,(j+1)+'. '+s,BLUE,2))
 circle(117,68,17,V,J);for(let i=0;i<5;i++)circle(117+10*sin(i*TAU/5),68+10*cos(i*TAU/5),4,K,BR)
 circle(117,68,3,BLUE,SIL)
})
piece(22,[29,31,98,48],'一短一长两声',()=>{
 capBox(25,33,121,53,0x6f392e)
 for(let j=0;j<2;j++){
  let a=57+58*j
  box(a-12,45,25,28,I);stripe(a-10,46,21,24,brass,false)
  circle(a,52,15,CH,G);circle(a,52,12,J,BLUE);circle(a,52,7,0x6181a9,0x3d4268)
  if(j)box(a-6,50,13,4,J);else oval(a,52,3,3,J)
 }
 chamfer(73,73,26,10,4,I);chamfer(74,72,24,8,3,0xef9360);box(87,68,10,7,BR);box(80,72,2,6,L)
})
piece(23,[39,24,100,62],'四处刻痕有长有短',()=>{
 recordDisk(88,56,48)
 ;[0,1,0,0].forEach((long,i)=>{
  const a=52+i*22,y=i===1||i===2?26:44
  box(a-2,y,5,long?18:6,K);box(a-1,y+1,3,long?16:4,L)
 })
 line(99,94,159,21,K);line(101,94,161,21,SIL);box(140,25,15,12,BR)
})
piece(24,[99,59,54,43],'绣了一个婵字',()=>{
 capBox(31,30,101,69,0x854432)
 circle(80,65,32,K,I);circle(80,65,25,V,Z);circle(80,65,12,K,0x916657)
 for(let j=0;j<10;j++)oval(ri(62,92),ri(42,70),ri(6,12),ri(4,9),pick([0xf5dab5,0xf0cba9,0xdcb392]))
 poly(0x58506c,24,20,140,16,140,53,106,47,83,55,39,41,27,58)
 path(PALE,27,54,39,38,83,51,106,44,140,50)
 cloth(111,61,33,33,false);box(116,65,23,22,L);ct(127,70,'婵',RD)
})
piece(25,[32,46,117,40],'红点、细格、红点',()=>{
 cardPhoto(22,12,132,91,'86 09 10')
 for(let i=0;i<3;i++){cloth(37+i*36,42,29,38,i!==1);box(49+i*36,33,5,13,K);box(49+i*36,33,2,12,J)}
 line(30,34,144,35,CH)
})
piece(26,[54,45,84,45],'唱片行代收给婵的包裹',()=>mailFace('婵','代收','陆亭　唱片行','079'))
piece(27,[77,33,63,52],'梭芯上最后两针',()=>{
 const wood=0xb56533
 poly(I,7,60,50,32,126,32,169,60,126,89,50,89)
 poly(wood,9,59,50,33,126,33,167,59,126,86,50,86)
 outline(52,38,72,43,I);box(53,39,70,41,Z)
 for(let j=0;j<5;j++)cloth(55+13*j,46,11,28,j%2===0)
 line(26,59,39,59,J);oval(27,60,3,6,CH)
 path(L,28,60,40,90,85,102,154,101,161,87,156,81,144,93)
 path(CH,135,46,140,50,145,46,150,50,155,46)
})
piece(28,[35,35,54,47],'新郎站在左边',()=>{
 cardPhoto(25,10,126,94,'08  86')
 for(let i=0;i<6;i++)box(34+i*20,22,16,5,BR)
 smallBust(61,64,K,I);smallBust(117,64,K,BR,0xe2926f,2)
 path(RD,55,66,61,69,66,66,66,72,55,72,55,66)
 poly(I,71,70,86,75,83,81,71,81);chamfer(80,72,17,8,3,0xe9a767)
})
piece(29,[47,16,87,31],'煎糕留下一片脆边',()=>{
 blank(42,27,97,72,0xb17143)
 poly(0x79412e,38,28,50,15,126,15,144,28,137,57,39,53)
 poly(0x482033,46,29,53,18,123,18,135,29,128,49,53,51)
 for(let i=0;i<26;i++)oval(ri(66,126),ri(26,41),ri(1,3),ri(1,3),pick([G,J,RUST]))
 poly(G,80,23,112,22,116,49,91,54)
 poly(0xe6a158,36,34,137,38,126,95,49,95);fishMark(84,65,0x8e512f,J)
 scrawl(64,83,48)
})
piece(30,[64,17,67,81],'四根留声机针',()=>{
 for(let i=0;i<4;i++){
  const u=65+10*i,h=[16,25,22,12][i]
  line(u,h,u+9,77,K);line(u+1,h,u+10,77,L);line(u+2,h+11,u+11,77,SIL)
 }
 stripe(62,47,51,52,brass,false);oval(87,48,25,5,CH);stripe(62,46,51,7,brass)
 badge(70,64,'针套',K)
 stripe(119,58,22,39,brass,false);stripe(118,74,24,5,brass)
})
piece(31,[37,36,105,50],'楼梯下的铁盒',()=>{
 blank(18,25,130,75,0xb53227);blank(25,18,123,77,0xffd69e)
 box(26,18,121,18,BR);ct(84,22,'一九七九年',L)
 for(let i=0;i<2;i++)clipper(38+i*91,10)
 path(BLUE,37,81,37,73,48,73,48,65,59,65,59,57,70,57,70,49,81,49)
 markText(80,57,'楼梯下',BLUE,2);badge(92,74,'铁盒',BR)
})
