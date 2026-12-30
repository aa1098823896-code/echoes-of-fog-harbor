// 炉港。火光、风带和工棚夜饭。
function furnace(x,y,t){
 oval(x,y,49,51,I);oval(x,y+1,44,47,EB)
 for(let j=0;j<14;j++){
  let a=x-35+j*5,h=R(34+sin(j*2+TAU*t)*13+cos(j+TAU*t*2)*6),u=R(4*cos(j+t*PI))
  poly(j%2?OR:RO,a-5,y+6,a-2,y-h/2,a+u,y-h,a+7,y-h/2,a+8,y+6)
  poly(A,a-4,y+5,a+4,y-h*.62,a+6,y+5)
 }
 glow(x,y-19,76,72,RO,.51+.06*sin(t*TAU));glow(x,y,63,38,L,.66)
}
pen(72,'fuse@1.1 metal@3.2',(t,s)=>{
 masonry(0x632735,BR)
 furnace(73,67,t);box(0,72,150,43,K)
 for(let x=0;x<151;x+=25){box(x,69,24,11,BR);box(x,69,24,1,OR)}
 for(let i=0;i<2;i++){
  const x=17+i*68
  rim(x,81,48,29,4,D)
  if(i===0){rim(x+7,87,33,20,4,SL);box(x+9,89,28,2,LT);box(x+10,94,26,1,NV);box(x+21,88,4,18,RU)}
  else box(x+7,102,36,4,0x502231)
 }
 glow(64,71,92,56,RO,.38)
 mist(36,85,t,23,3,P,.5)
})
pen(73,'metal@0.95 metal@3.95',(t,s)=>{
 masonry(BR,K);glow(20,85,93,90,RO,.49)
 for(let j=0;j<5;j++){
  const a=R((j+1)*1.3*sin(t*PI/3)),x=73+a,y=j*25-11
  rim(x-10,y,21,34,10,SL)
  chamfer(x-6,y+5,13,24,5,D)
  box(x-8,y+7,1,16,LT)
  if(j>0)rim(x-2,y-6,7,19,3,B)
  if(j===2){
   for(let i=0;i<3;i++)line(x-12,y+14+i,x+12,y+19+i,RD)
   oval(x-5,y+17,3,3,RO)
   const b=R(4*sin(2*t*PI))
   cord(x-5,y+16,x-35,91+b,8,RD,2);cord(x-4,y+16,x+28,83-b,9,RO,2)
  }
 }
})
pen(74,'step@1.6 cloth@4.24',(t,s)=>{
 rim(-4,-5,162,130,10,BR);box(4,3,141,106,NV)
 dirt(4,3,140,105,B,1300,2);dirt(4,3,140,105,I,480)
 poly(I,44,26,96,17,104,79,99,89,69,93,56,85)
 poly(B,48,30,94,22,101,74,95,83,72,88,60,81)
 for(let j=0;j<6;j++)for(let i=0;i<4;i++){
  let u=52+i*10+j*2,v=35+j*8-i*2
  line(u,v,u+5,v+4,NV);line(u+5,v+4,u+8,v-1,I)
 }
 path(G,45,26,96,17,100,43);line(48,31,60,81,SL)
 path(I,44,26,23,34,30,40,13,49);path(I,96,18,102,9,118,5)
 path(I,99,89,112,95,108,99,127,107)
 glow(43,35,77,73,OR,.2+.045*sin(t*TAU))
 for(let i=0;i<6;i++)p(ri(10,144),R(mod(i*17-18*t,108)),OR)
})
pen(75,'wave@0.37 metal@3.9',(t,s)=>{
 band(0,0,150,114,B,0x81616c,K)
 for(let j of [8,45,82]){
  box(0,j,150,3,V);box(0,j-1,150,1,SL)
  for(let k=0;k<10;k++)bolt(5+k*16,j+3,SL)
 }
 for(let [x,c] of [[20,BR],[74,0x9a463d]]){
  box(x,25,56,47,c)
  for(let i=0;i<36;i++)box(x+ri(-3,52),ri(23,71),ri(1,6),ri(1,4),mix(c,RU,rng()*.4))
  grain(x+1,26,53,48,M,45)
 }
 for(let [x,a] of [[34,'无'],[90,'名']]){
  type(x,42,a,IV)
  line(x-4,62,x+21,62,G)
 }
 for(let j=0;j<17;j++){
  let x=j*9,y=R(99+3*sin(t*PI+j*.6))
  box(x,y,9,20,NV);box(x,y,9,1,C);box(x+3,y+3,4,1,P)
 }
})
pen(76,'motor@0.3 metal@3.18',(t,s)=>{
 bay(s,t,63)
 for(let x of [3,126]){box(x,0,19,114,BR);box(x+2,0,3,114,RU)}
 let a=t*PI/3
 circle(75,54,46,BR,V)
 for(let j=0;j<34;j++)p(75+43*cos(a+j*TAU/34),54+43*sin(a+j*TAU/34),G)
 filmReel(75,54,38,a,ash,NV);circle(75,54,12,umber,K);bolt(75,54)
 for(let x of [26,119]){box(x,50,6,70,EB);for(let i=0;i<8;i++)line(x,mod(t*9+i*7,54)+50,x+4,mod(t*9+i*7,54)+54,G)}
 path(L,39,34,52,22,59,18)
})
pen(77,'fuse@1.2 glass@3.9',(t,s)=>{
 planks(0,0,150,114,0x6c3946)
 rim(14,4,121,139,23,NV);rim(21,11,107,116,17,B)
 for(let y of [19,81])for(let x of [29,117])bolt(x,y,SL)
 rim(26,25,95,52,7,I);band(31,30,85,42,0x302041,SB,B)
 oval(55,50,12,12,LT);oval(56,50,8,9,0xb4b6c7)
 glow(54,51,36,30,IV,.23+.19*sin(t*PI))
 grain(32,30,81,41,WH,145,2)
 thumbMark(88,50,0xaebfd0)
 box(50,87,48,16,I);micro(62,92,'99.6',A)
 for(let j=0;j<5;j++)box(39+15*j,108,11,3,NV)
})
pen(78,'wave@0.27 cloth@2.6',(t,s)=>{
 bay(s,t,83)
 for(let j=0;j<3;j++){
  let x=6+j*35,y=42-j*31
  poly(EB,x,y-2,x+36,y-31,x+37,y-17,x,y+13)
  line(x,y,x+36,y-30,OR);line(x+1,y+9,x+34,y-19,G);line(x+1,y,x+30,y-14,BR)
 }
 const x=R(90+4*sin(t*PI/3))
 for(let i of [0,10])line(88+i,0,x+i,46,I)
 rim(x-8,35,27,17,3,G);circle(x+6,43,7,B,I)
 for(let i=-2;i<3;i++)path(i===1?SL:D,x+6+i,51,x+6+i,60,x-5+i,66,x-5+i,76,x+1+i,82,x+14+i,81,x+19+i,73,x+14+i,67)
 for(let j=0;j<39;j++)box(x-j,60+R(4*sin(j*.21+t*TAU)),1,j<33?6:3,j%3?RD:RO)
 oval(x+1,62,3,4,RO)
})
pen(79,'metal@1.72 tick@3.4',(t,s)=>{
 panel(-4,-4,162,125,I,SL,B,EB);grain(0,0,150,114,LT,220)
 for(let x of [15,133])for(let y of [14,101])bolt(x,y,ash)
 circle(65,56,45,G,SL);circle(65,56,39,ash,V);circle(65,55,32,0xd2422a,0xc62426)
 oval(57,44,17,8,RO);box(42,42,17,2,OR)
 poly(I,88,54,96,49,102,52,104,67,94,68)
 path(LT,90,54,95,57,101,56)
 rim(98,58,48,9,2,G);circle(135,63,11,G,B);box(105,63,5,9,G)
 glow(59,54,47,42,RO,.17+.18*sin(t*PI))
})
pen(80,'cloth@0.6 wood@3.16',(t,s)=>{
 stripeWall(NV,K);planks(0,68,150,46,0x733942)
 for(let n=0;n<8;n++){
  const x=R(74+sin(n*.5+t*PI/3)*(n/4)),y=90-7*n
  for(let i=0;i<116;i++){
   const a=i*TAU/116
   if(n<7&&i>58)continue
   const b=x+47*cos(a),h=y+15*sin(a)
   oval(b,h,4,4,EB);oval(b,h,3,3,i%4===1?G:F);p(b,h-2,L)
  }
 }
 for(let j=0;j<5;j++){line(51+j,53,57+j,105,j<2?RO:RD);line(90+j,28,93+j,35,RD)}
 cord(119,38,146,16,78,G,3)
})
pen(81,'turn@1.34 wood@4.2',(t,s)=>{
 stripeWall(BR,M);rim(8,7,134,101,3,G);rim(13,12,124,90,2,NV)
 type(48,20,'饱了再走',IV,2)
 for(let [i,label] of ['杂粮','煎鱼','肉羹','例汤'].entries()){
  let x=19+i*29,y=23+R(12*(ramp(t,1,2.25)-ramp(t,4,5.4)))
  paper(x,y,25,53,P)
  for(let j=0;j<2;j++)type(x+7,y+10+j*15,label[j],K)
  micro(x+8,y+42,'0'+(i+1),RD)
  line(x+12,13,x+12,y+6,EB);tack(x+12,y+5)
 }
 mist(112,115,t,33,4,IV,.34)
})
pen(82,'glass@0.25 bubbles@3.5',(t,s)=>{
 planks(0,0,150,114,BR,16)
 for(let j=0;j<3;j++)oval(17,31-j*5,28,8,[C,LT,IV][j])
 oval(63,76,43,23,D);rim(75,17,65,20,7,ash);bolt(128,26)
 for(let j=0;j<14;j++)line(66+j,60,100+j,21,j<5?LT:SL)
 oval(62,68,42,25,SL);oval(62,66,41,24,LT)
 oval(47,66,22,19,NV);oval(78,65,17,15,B)
 line(63,62,62,90,I);line(64,62,63,90,ICE)
 for(let i=0;i<5;i++)box(33+i*3,72+i,6,1,SL)
 glow(69+R(6*sin(t*PI/3)),57,37,22,WH,.4);mist(124,53,t)
})
pen(83,'metal@1.66 bubbles@4.1',(t,s)=>{
 marketTiles(M)
 circle(73,58,54,LT,0x31557d);oval(73,59,49,49,SB)
 for(let j=0;j<47;j++){
  let y=12+2*j,w=R(sqrt(47*47-(y-58)**2))
  line(73-w,y,73+w,y+(j===46?-3:0),IV)
 }
 rim(121,35,15,45,6,NV);bolt(128,42);bolt(128,73)
 glow(61,25,55,22,WH,.19+.08*sin(t*PI))
 mist(132,68,t,41,3,IV,.27)
})
