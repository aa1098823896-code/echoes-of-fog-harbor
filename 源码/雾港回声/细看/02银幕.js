// 银幕街。暗房红灯下的湿片和空空的片盒。
function filmReel(x,y,r,a,c,col=I){
 circle(x,y,r,c,mix(c,D,.25))
 for(let j=0;j<5;j++){
  let v=j/5*TAU+a,u=x+.594*r*cos(v),b=y+.594*r*sin(v)
  oval(u,b+1,R(.19*r),R(.19*r),mix(c,IV,.44));oval(u,b,R(.19*r),R(.19*r),col)
 }
 oval(x,y,r*.21,r*.21,I);bolt(x,y,c)
}
function darkroom(){
 masonry(0x3f172b,0x832739)
 glow(68,36,113,91,RD,.24)
 planks(0,92,150,22,BR)
}
pen(12,'metal@1.2 tick@2.8',(t,s)=>{
 darkroom()
 rim(12,-12,10,126,2,SL);rim(36,-10,79,40,5,EB)
 for(let j=0;j<9;j++)box(46+j*7,8,3,11,I)
 for(let j=0;j<5;j++){box(51+j,28+5*j,50-j*2,6,I);box(51+j,28+5*j,50-j*2,1,BR)}
 rim(49,49,55,21,3,V);box(52,51,49,1,RO)
 for(let j=0;j<16;j++)box(53+3*j,55,1,10,M)
 for(let j=0;j<3;j++)line(49,64+j*2,88,52+j*2,j===1?F:IV)
 poly(P,50,64,58,62,55,71,59,80,54,86,49,79,52,72)
 for(let i=0;i<7;i++)p(51+i,67+i*2,BR)
 box(56,70,42,9,D);box(56,72,41,1,BR);oval(77,79,19,3,RU);oval(77,80,15,2,L)
 poly(0x952932,58,81,95,81,118,105,37,105)
 poly(OR,45,92,106,92,116,105,37,105);glow(77,87,53,24,OR,.5+.09*sin(t*PI))
 for(let i=0;i<16;i++)p(ri(45,109),ri(82,96)-R(1.6*sin(t*PI+i)),L)
})
pen(13,'pour@1.6 glass@4.3',(t,s)=>{
 desk(mahog)
 rim(7,9,135,96,10,0xd44430)
 rim(14,15,121,82,6,BR)
 for(let i=0;i<30;i++)box(ri(18,117),ri(19,89),ri(3,12),1,RU)
 const dy=R(sin(t*PI/3))
 paper(35,24+dy,78,62,P)
 box(39,27+dy,70,52,0x8f3431)
 for(let j=0;j<4;j++)box(43+j*16,32+dy,11,26,j===2?RO:RU)
 let f=ramp(t,.15,3.85),c=mix(0xaf4734,EB,f)
 for(let [x,r] of [[57,8],[86,10]]){
  oval(x,48+dy,r,12,c);poly(c,x-15,78+dy,x-10,63+dy,x,60+dy,x+10,63+dy,x+16,78+dy)
  box(x,46+dy,5,11,RO);box(x+3,47+dy,2,1,c)
 }
 for(let x of [40,108])for(let y of [28+dy,81+dy]){
  oval(x,y,3,3,BR);oval(x+1,y-1,3,3,SK);p(x-2,y+1,IV)
 }
 for(let i=0;i<7;i++){let x=R(19+mod(t*18+i*17,108));box(x,32+i*8,5,1,0xde7a5b)}
 path(D,8,1,28,31,30,50);path(G,11,1,30,31,32,49)
 path(D,14,1,35,28,35,48)
})
pen(14,'pour@1.73 pour@3.73 pour@5.73',(t,s)=>{
 darkroom()
 rim(13,15,24,104,8,SL)
 cylinder(25,49,19,11,B,ash)
 panel(34,42,78,17,D,IV,SL,B);box(37,46,70,3,F)
 rim(94,44,23,25,4,SL)
 box(53,19,10,24,V);box(55,19,3,24,G)
 rim(28,14,67,10,3,RD);circle(58,18,8,RU,BR);bolt(58,18,L)
 box(82,16,11,3,RO);poly(OR,95,12,107,19,95,26)
 box(94,61,24,9,D);box(96,63,20,3,ash);box(96,66,20,1,L)
 box(0,101,150,13,I);box(0,104,150,3,K);box(0,101,150,1,RO)
 pourDrop(106,70,100,t,2,0,0xffcd9c)
})
pen(15,'motor@0.4 tick@2.1 tick@5.1',(t,s)=>{
 bay(s,t,57)
 boat(14+R(t*2),69,BR,true);box(0,77,150,37,D)
 box(50,0,100,77,K);box(45,0,4,77,I)
 rim(71,47,65,60,5,0x673d43);box(85,58,39,36,I)
 for(let j=0;j<5;j++)box(93,64+5*j,27,2,V)
 filmReel(83,31,23,t*PI/3,SL);filmReel(128,33,20,-t*PI/3,0xb57158)
 path(D,60,29,74,69,114,44)
 for(let i=0;i<11;i++)p(62+i,31+3*i,ash)
 rim(59,59,23,23,3,V);rim(44,58,19,26,3,B)
 box(45,60,4,21,IV)
 for(let i=0;i<23;i++)shadeBox(2*i,42+i,2,56-i*2,IV,.39+.04*sin(2*PI*t*3))
 glow(43,71,37,31,A,.58)
 for(let i=0;i<16;i++)p(ri(0,42),ri(57,80)+R(3*sin(i+t*PI)),IV)
 box(107,98,8,4,RD);box(118,98,8,4,G)
})
pen(16,'glass@1.5 wave@4.4',(t,s)=>{
 bay(s,t,66)
 box(3,0,8,114,EB);box(138,0,7,114,V);box(0,104,150,10,BR)
 for(let i=0;i<3;i++){
  let x=17+39*i,y=21+6*i
  ticket(x,y,32,47,[P,SK,LT][i],14+i)
  box(x+3,y+15,20,13,RD);type(x+7,y+15,['影','剧','院'][i],IV)
  if(i===1)micro(x+4,y+31,'97.4',K)
  else strokes(x+3,y+32,17,2,M)
  box(x+8,y-4,14,8,0xd78d56);box(x+9,y-3,12,3,0xf4c080)
 }
 for(let j=0;j<13;j++){
  let x=ri(15,127),y=mod(ri(0,103)+t*104/6,104)
  box(x,y,1,ri(2,7),LT);p(x+1,y+6,IV)
 }
 line(111,26,138,6,LT);line(26,102,68,67,LT)
})
pen(17,'metal@1.8 cloth@4.5',(t,s)=>{
 stripeWall(V,EB);box(4,0,8,114,D);box(10,0,1,114,G);box(139,0,11,114,I)
 for(let [j,c] of [SL,0x9e6758,0xba835e].entries()){
  const b=90-31*j
  cylinder(74,b-14,54,17,c,mix(c,A,.35),7);box(28,b+1,95,2,V)
  box(31,b-5,86,1,mix(c,L,.36))
  paper(50,b-10,51,14,IV);center(50,b-9,51,['不用','不用','大团圆'][j],j===2?RD:K)
  box(111,b-6,8,3,j===2?G:RD)
 }
 box(0,103,148,11,I);box(0,103,144,3,BR);box(0,103,150,1,G)
 let a=R(11*sin(t*PI/3));glow(75+a,19,78,73,OR,.19)
 for(let i=0;i<18;i++)p(ri(5,136)+R(2*sin(t*PI+i)),ri(2,62),L)
})
// 失去标签的唱片和赵姨夹在踏板里的笔。
pen(18,'knock@2.1 wood@2.3',(t,s)=>{
 stripeWall(B,NV);rim(13,-12,121,144,6,BR);rim(19,-9,109,138,6,EB)
 const w=mod(t-2.1,6),v=w<1?R((1-w)*sin(w*31)*2):0
 circle(75,56,47+v,ash,I);circle(75,56,37+v,V,D)
 oval(75,56,30+v,30+v,NV);oval(75,56,16+v,16+v,V)
 for(let j=0;j<114;j+=3)for(let i=25;i<124;i+=3){
  let a=R(v*(1-abs(i-75)/51))
  glaze(i+j/3%2,j+a,OR,.24);glaze(i+1+j/3%2,j+a+1,P,.15)
 }
 for(let x of [29,121])for(let y of [12,103])bolt(x,y,ash)
 box(52,101,47,10,EB);box(53,102,45,8,G);micro(59,104,'TELE 106',I)
})
pen(19,'cloth@2.4',(t,s)=>{
 bay(s,t,75)
 for(let a of [43,105])line(a,0,a,20,I)
 rim(29,15,91,85,4,NV)
 box(34,20,81,75,LT);box(36,22,77,71,B)
 circle(74,59,25,LT,NV)
 for(let j=0;j<9;j++){
  let h=R(11+7*cos(j*.75+t*PI/3))
  box(52+j*5,59-h,4,h*2,[OR,A,SK][j%3])
 }
 for(let j=0;j<5;j++)line(34,86-j,61,66-j,0x7184aa)
 box(43,84,60,6,LT)
 for(let [j,k] of [...'唱片'].entries()){
  let glyph0=glyph(k)
  for(let i=0;i<glyph0.pts.length;i+=2)p(85-12*j-glyph0.pts[i],34-glyph0.pts[i+1],A)
 }
 micro(57,85,'N. 61054',NV)
})
pen(20,'coin@1.3 motor@3.4',(t,s)=>{
 desk(BR)
 for(let i=64;i>0;i--)oval(42,67,i,max(1,R(i*.68)),i%3?NV:V)
 for(let j=0;j<2;j++){
  let a=t*TAU/3+j*PI
  poly(B,42,67,42+63*cos(a),67+42*sin(a),42+63*cos(a+.29),67+42*sin(a+.29))
 }
 oval(42,67,23,15,RD);oval(42,65,7,5,EB);oval(42,64,3,4,SL)
 circle(128,23,15,SL,V)
 poly(D,124,17,138,24,83,78,68,68)
 poly(ash,123,19,136,22,82,69,71,65)
 line(125,20,75,64,LT)
 for(let [x,y] of [[108,32],[88,51]]){circle(x,y,12,0xc99548,0xb87737);type(x-5,y-6,'五',L)}
 rim(65,62,22,15,2,SB);box(69,77,5,4,IV);line(70,81,66,85,LT)
 if(s.n%21===3)spark(69,84,2)
})
pen(21,'tick@1.8 metal@3.2',(t,s)=>{
 planks(0,0,150,114,0x5f343b)
 for(let x of [9,125])rim(x,-6,13,88,3,NV)
 rim(21,52,106,40,4,0x422e3a)
 for(let i=0;i<14;i++)box(30+i*6,58,3,27,D)
 filmReel(101,40,32,.017*sin(t*TAU),B,EB)
 path(ash,38,-4,47,42,101,40)
 bolt(47,42);bolt(38,5)
 poly(I,9,83,13,75,126,62,128,67,14,89)
 line(14,77,123,63,OR);line(14,78,123,64,A);line(14,79,123,65,0xff9736)
 box(13,76,7,6,RD);poly(P,123,63,131,64,123,67);p(130,64,D)
 glow(119,67,21,22,OR,.25+.08*sin(t*PI))
})
pen(22,'cloth@2.1',(t,s)=>{
 stripeWall(M,V)
 rim(23,-5,103,125,6,BR)
 band(29,0,91,114,grape,ash,SL)
 for(let j=0;j<6;j++)box(34+15*j,21,9,62,0xa88186)
 const x=70+R(sin(t*PI/3)*5),y=58+R(1.5*sin(t*PI))
 oval(x,y,16,19,0x775563);oval(x,y-5,16,13,0xd0ab91)
 oval(x+7,y-18,8,7,0xe9c5a2)
 path(L,x-13,y-7,x-7,y-14,x+2,y-16)
 box(x-5,y+13,10,12,F);poly(0x914554,x-26,113,x-21,y+22,x-7,y+17,x+7,y+17,x+21,y+23,x+25,113)
 path(SK,x-11,y+19,x-4,y+25,x+10,y+20)
 box(29,22,91,3,K);box(29,23,91,1,P)
 for(let u of [36,109]){box(u,19,5,10,G);bolt(u+2,23)}
 for(let j=0;j<3;j++)for(let v=0;v<60;v++)for(let w=0;w<3;w++)glaze(40+j*9+v+w,94-v,ICE,.24)
})
pen(23,'chalk@1.23 cloth@4.1',(t,s)=>{
 stripeWall(0x884e50,V)
 box(0,10,150,4,EB);box(0,10,150,1,L)
 for(let a of [7,121]){box(a,27,22,91,BR);box(a+3,27,9,91,RD)}
 path(G,72,12,69,8,75,4,80,8,75,14,75,21,30,40,120,40,75,21)
 poly(I,15,114,27,38,56,27,94,27,123,38,135,114)
 poly(B,19,114,29,39,57,29,93,29,120,39,131,114)
 poly(NV,32,114,41,50,55,46,49,113);poly(NV,105,114,106,57,119,42,130,114)
 poly(SL,47,32,56,26,91,26,102,31,89,46,64,45)
 line(74,46,75,114,SL)
 for(let j=0;j<15;j++)box(36+j*5,58-R(j*.67),4,1,IV)
 for(let j=0;j<18;j++)p(44+ri(2,63),ri(48,58),LT)
 for(let i=0;i<3;i++)box(59+i*9,35,4,3,i<2?M:G)
 glow(65+R(5*sin(t*PI/3)),55,52,29,L,.21)
})
