// 戏园里，镜子、上了三道漆的木偶和台口的红纸。
function curtain(t=0){
 band(0,0,150,114,0x923340,0x411934,D)
 for(let i=-13;i<159;i+=14){
  let q=R(3*sin(t*PI/3+i*.2))
  poly(K,i,0,i+9,0,i+12+q,113,i+q,113)
  line(i+2,0,i+3+q,113,RD);line(i+1,0,i+q,113,RU)
 }
 glow(72,9,84,81,RD,.27)
}
function operaFace(x,y,brow,rouge,t){
 // 脸谱轮廓、鬓边水片、丹凤眼。
 oval(x,y-4,28,34,I);oval(x,y+4,22,27,F)
 poly(SK,x-19,y+7,x+19,y+6,x+14,y+24,x+4,y+31,x-6,y+31,x-16,y+22)
 oval(x,y+5,19,24,0xffc291)
 for(let dir of [-1,1]){
  let xx=x+dir*12
  oval(xx,y-16,9,8,I);oval(xx+dir*5,y-11,7,8,I)
  line(x+dir*8,y-11,x+dir*14,y-19,SL)
  oval(xx+dir*5,y+9,4,5,rose);oval(xx+dir*9,y+7,2,4,P)
  box(xx+dir*9,y+12,1,7,A);oval(xx+dir*9,y+21,2,3,IV)
  poly(rouge,x+dir*4,y+3,x+dir*18,y-6,x+dir*15,y+7,x+dir*8,y+9)
  path(I,x+dir*4,y-1,x+dir*13,y-7-brow,x+dir*18,y-7)
  if(t<1.6||t>1.76){
   oval(x+dir*9,y+5,5,2,ICE);oval(x+dir*9,y+5,2,2,D)
   p(x+dir*9,y+4,L)
  }
  path(I,x+dir*4,y+6,x+dir*12,y+2,x+dir*18,y-1)
  oval(x+dir*16,y-25,5,4,RO);oval(x+dir*15,y-25,3,3,rose);p(x+dir*14,y-26,L)
 }
 oval(x,y-19,7,10,I);oval(x,y-27,3,3,LT);p(x,y-26,C)
 line(x-1,y+8,x-3,y+13,F);box(x-2,y+13,5,1,M);p(x+1,y+11,IV)
 poly(RD,x-7,y+19,x-2,y+17,x,y+18,x+2,y+17,x+6,y+19,x+2,y+22,x-4,y+21)
 box(x-4,y+19,7,1,K);p(x-1,y+20,L)
}
function thumbMark(x,y,col=L){
 for(let j=0;j<4;j++){
  let a=5+j*2,b=8+j*2
  for(let k=0;k<17;k++){
   let n=k*.28
   p(x+a*cos(n),y+b*sin(n),col)
  }
 }
 line(x-2,y+4,x-4,y-6,col);path(col,x+4,y+6,x+1,y-4,x-2,y-6)
}
pen(60,'cloth@1.38 glass@4.4',(t,s)=>{
 curtain(t)
 rim(24,0,103,114,4,BR)
 band(31,5,89,102,grape,B,NV)
 for(let x of [19,131])for(let y=13;y<110;y+=21){circle(x,y,7,G,IV);glow(x,y,13,15,A,.37)}
 poly(RD,34,106,44,83,71,73,97,90,111,106)
 operaFace(66,52,0,rose,t)
 for(let x of [83,96,101])line(x,53,x+16,9,0xb096a0)
 thumbMark(89,72,0xf1d89b)
 glow(91,67,24,37,IV,.23+.04*sin(t*PI))
})
pen(61,'chalk@1.5 cloth@4.1',(t,s)=>{
 desk(mahog);paper(28,3,94,109,IV)
 box(34,9,82,91,M);box(37,12,76,85,G)
 poly(RD,38,96,46,77,94,79,112,96)
 operaFace(75,51,2,0xbf2938,0)
 for(let i=0;i<32;i++)oval(76+ri(1,23),ri(39,71),ri(1,3),ri(1,3),pick([P,F,RD]))
 for(let j=0;j<4;j++)poly(j===0?RD:0xc32931,76+j,49,94,38+j,90,63+j,81,66+j)
 line(78,56,89,48,I);p(85,55,IV);box(102,75,6,16,RD)
 micro(45,102,'OCT. 1976',K);strokes(88,103,22,1,M)
 let x=R(120+sin(t*PI/3)*7)
 poly(I,91,43,103,36,x+18,1,x+25,6,104,42)
 line(103,37,x+19,3,G);poly(RO,92,42,98,36,103,40);oval(97,41,3,2,RD)
})
pen(62,'cloth@1.35 cloth@3.6',(t,s)=>{
 planks(0,0,150,114,BR,13)
 panel(13,7,122,56,D,P,SL,EB)
 band(18,11,110,46,B,0xbba1a2)
 for(let x of [51,102]){
  box(x-13,11,24,44,K);box(x-10,11,20,19,LT)
  oval(x+3,49,18,6,BR);box(x-11,50,31,4,SK)
  oval(x,79,20,10,I);oval(x,73,19,12,RD);oval(x,68,15,8,BR)
  path(G,x-16,73,x,80,x+15,73)
  for(let j=0;j<3;j++)oval(x+4*cos(j*2),78+2*sin(j*2),2,1,L)
 }
 for(let j=0;j<55;j++)p(ri(80,123),ri(65,87),IV)
 for(let j=0;j<19;j++)p(ri(101,140),ri(50,62),P)
 let u=R(23+7*sin(t*PI))
 rim(u,88,47,11,4,G)
 for(let i=0;i<21;i++)line(u+4+2*i,98,u+2+2*i,108,ri(1,3)>1?EB:F)
})
pen(63,'cloth@2.42 fuse@3.09',(t,s)=>{
 curtain(t);riceLamp(73,55,t)
 const k=t>2.7&&t<2.85?0:1
 poly(K,64,21,72,37,92,44,89,65,77,67,71,61)
 poly(F,69,32,90,45,86,59,75,56)
 if(k){oval(81,49,8,5,L);oval(82+R(1.5*sin(t*PI/3)),49,4,5,I);p(83,46,IV)}
 path(D,73,49,77,45,84,44,91,47)
 poly(RD,65,33,73,45,79,89,68,94,61,58)
 const x=63+R(2*sin(t*TAU))
 poly(A,64,80,x-3,65,x,56,x+6,70,69,81)
 glow(62,72,36,47,A,.47)
})
pen(64,'wood@1.5 stamp@1.84 wood@4.2',(t,s)=>{
 curtain(t)
 oval(75,100,56,9,I)
 for(let x of [44,105]){
  rim(x-26,46,51,34,11,RD)
  for(let j=0;j<8;j++){let u=x-23+6*j;line(u,47,u+4,77,OR)}
  circle(x,58,30,x===44?RU:BR,x===44?G:IV)
  for(let j=0;j<18;j++)oval(x+25*cos(j*TAU/18),58+25*sin(j*TAU/18),1,1,EB)
  if(x===105){strokes(x-17,48,32,5,F);line(x,39,x,76,ash)}
  else grain(x-17,44,33,25,BR,45,4)
  let n=mod(t-(x===44?1.5:1.83),3),a=x===44?6:148,y=R(52-30*ramp(n,0,.35)+30*ramp(n,2.48,3))
  for(let k=0;k<4;k++)line(a,12+k,x,y+k,k===0?G:EB)
  oval(x,y+2,5,5,BR);p(x-2,y+1,L)
 }
})
pen(65,'cloth@1.1 wood@4.28',(t,s)=>{
 curtain(t)
 for(let i=0;i<4;i++){
  panel(5+5*i,18+5*i,140-i*10,78-i*10,I,[RO,G,L,F][i],i===3?EB:BR,V)
  for(let j=0;j<4;j++)bolt((j%2?136-5*i:13+5*i),26+i*5+floor(j/2)*(61-10*i),G)
 }
 for(let [j,ch] of [...'沧海一声'].entries())type(37+j*22,51+(j%2),ch,L)
 grain(31,46,90,4,P,17);grain(31,68,90,6,P,23)
 glow(68+R(26*sin(t*PI/3)),28,79,47,OR,.37)
})
pen(66,'wood@1.18 tick@3.26',(t,s)=>{
 stripeWall(0x663039,K)
 box(68,49,15,65,BR)
 for(let x of [21,122]){box(x,0,1,91,L);circle(x,87,6,umber,F)}
 poly(0xa54536,25,114,42,83,69,71,111,89,126,114)
 poly(IV,47,81,75,103,96,81,83,112,71,112)
 operaFace(75,50,0,RU,1)
 for(let j=0;j<3;j++){let r=21-4*j;oval(75,28,r,r-6,[K,BR,0x934837][j]);box(65+j*3,15+j*4,14-j*3,1,G)}
 box(62,71,28,2,I);let d=R(4*sin(t*PI)**2)
 if(d)box(65,72,22,d,D)
 box(66,73+d,20,5,G);line(67,74+d,84,74+d,RD);bolt(73,76+d)
})
function carvedPalm(x,y,c=G,lines=true){
 rim(x-18,y,36,33,7,c)
 for(let i=0;i<4;i++){
  let h=[19,28,32,25][i],u=x-16+9*i
  rim(u,y-h,7,h+4,3,c)
  if(lines){box(u,y-h+7,6,2,EB);p(u+2,y-h+7,IV)}
 }
 poly(EB,x+14,y+22,x+28,y+9,x+27,y+2,x+22,y+2,x+10,y+11)
 poly(c,x+12,y+22,x+26,y+9,x+26,y+4,x+22,y+4,x+9,y+13)
}
pen(67,'wood@2.05 step@3.8',(t,s)=>{
 bay(s,t,77)
 box(0,26,150,3,EB);box(89,0,4,114,EB)
 const x=117+R(4*sin(t*PI/3))
 oval(x,74,12,16,NV);poly(SB,89,114,98,94,x,89,148,102,150,114)
 let y=R(7*sin(t*TAU))
 line(103,98,99,68+y,I);oval(99,66+y,5,7,P)
 box(47,70,20,44,BR);carvedPalm(58,49)
 bolt(54,77,SL)
 micro(45,60,'94.8',K)
 for(let k=0;k<4;k++)line(8,46+k*4,39,15+k*4,LT)
})
pen(68,'turn@1.1 tick@3.4',(t,s)=>{
 desk(umber)
 for(let i=0;i<3;i++){
  const x=7+i*46,y=i===1?8:24
  paper(x,y,43,80,P);type(x+3,y+6,['风起了','快回来','别作声'][i],I)
  strokes(x+5,y+24,34,4,BR)
  let u=x+21,v=y+56
  for(let j=0;j<150;j++){
   let r=j*.105,a=j*.14+t*(i===1?TAU/6:0)
   box(u+r*cos(a),v+r*sin(a),2,2,V);p(u+r*cos(a),v+r*sin(a),SL)
  }
  poly(0xdd9f74,x+1,y+77,x+13,y+62,x+27,y+77)
 }
})
pen(69,'cloth@2.35 pour@4.25',(t,s)=>{
 stripeWall(B,I)
 rim(11,9,130,97,4,BR)
 band(17,15,118,83,grape,0xde8765,M)
 oval(93,38,14,14,L)
 poly(B,17,50,40,34,60,56,78,45,118,63,134,50,134,98,17,98)
 for(let j=0;j<10;j++)for(let i=0;i<15;i++){
  let x=17+i*8,y=58+j*4+R(3*sin(i*.7+j))
  box(x,y,8,6,mix(SB,NV,j*.085));box(x,y,7,1,j%2?LT:SL)
 }
 for(let x of [24,58,115]){
  let n=mod(t+x*.07,3);box(x,81,3,8+R(n*6),SB);oval(x+1,88+6*n,2,3,SB);p(x+1,88+6*n,LT)
 }
 rim(70,88,5,38,2,G);box(68,75,9,19,SL);box(68,75,9,10,SB)
})
pen(70,'metal@1.05 knock@3.3',(t,s)=>{
 stripeWall(0x88533c,BR,19)
 rim(21,27,109,63,4,0xa56842)
 for(let j=0;j<7;j++){
  let a=j*TAU/7,u=R(75+44*cos(a)),v=R(58+26*sin(a))
  bolt(u,v,SL)
 }
 circle(61,55,14,G,M);rim(54,49,56,15,6,G)
 box(59,52,41,3,P);box(102,52,2,9,BR)
 path(EB,85,28,80,34,89,38,85,45)
 glow(88+R(12*sin(t*PI/3)),49,29,23,L,.47)
})
pen(71,'wood@2.13 cloth@5.3',(t,s)=>{
 curtain(t)
 for(let j=0;j<4;j++){
  let x=4+j*25,y=8+7*j
  panel(x,y,64,97,D,OR,[NV,B,F,umber][j],K)
  if(j>1){
   const u=x+19,v=y+37
   oval(u,v,9,10,RD)
   for(let i=0;i<4;i++)oval(u-7+i*4,v-9,1,6+i%2*3,RD)
   oval(u-9,v-5,4,2,RD)
   grain(x+6,y+10,15,43,L,15)
  }else{
   oval(x+16,y+18,6,6,A)
   poly(SL,x+3,y+41,x+19,y+29,x+31,y+48,x+3,y+48)
   box(x+3,y+48,21,41,SB)
  }
 }
 glow(93,42,71,55,OR,.19+.06*sin(t*PI/3))
})
