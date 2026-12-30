// 山背。晾谷布、桌板和旧车铃。斗里的是山校的号，跟着电话簿走。
function hill(s,t){
 let q=s.L.day
 band(0,0,150,114,mix(NV,SB,q),mix(M,L,q),A)
 for(let i=0;i<3;i++)for(let x=0;x<150;x++){
  let v=R(34+17*i+9*sin(i*3+x*.071)+8*cos(x*.045+i*2)+4*sin(x*.13+i))
  box(x,v,1,114-v,mix([B,0x363351,NV][i],[SL,0x526583,0x39405d][i],q))
  if(i===2&&rng()>.83)poly(NV,x-4,v,x,v-ri(8,12),x+4,v)
 }
 for(let i=0;i<7;i++){
  const u=mod(48*i+7*t-12,188)-38,v=11+5*i
  box(u,v,27,1,mix(C,IV,.4));box(u+8,v-1,28,1,mix(C,IV,.39))
 }
}
pen(108,'rain@0.1 pour@2.3',(t,s)=>{
 hill(s,t)
 for(let i=0;i<10;i++){let x=ri(10,142),y=R(mod(i*17+t*14,84));line(x,y,x,y+5,LT)}
 for(let x of [0,45,94,139])rim(x,-5,10,114,1,K)
 for(let y of [0,41,97])rim(-3,y,158,9,1,EB)
 poly(K,50,52,79,52,77,77,91,82,94,90,90,97,54,97,52,94)
 poly(0x9c5943,53,54,78,54,75,78,90,83,92,87,90,93,54,93)
 box(54,55,23,5,F);line(57,61,58,85,P);path(G,76,66,73,78,86,84,89,84)
 for(let i=0;i<47;i++)box(ri(56,72),ri(60,92),ri(1,3),1,0xc68053)
 for(let x=55;x<93;x+=4)box(x,93,2,3,EB)
 box(0,106,150,8,V);box(0,104,150,2,SL)
 pourDrop(112,52,96,t,3,0)
})
pen(109,'tick@0.73 metal@2.2 tick@4.72',(t,s)=>{
 masonry(NV,B)
 rim(57,44,34,81,4,0x695972)
 for(let j of [1,9,18,25])box(3,0+j,140,3,SL)
 circle(74,53,49,SL,B);circle(74,53,42,G,L)
 for(let i=0;i<=64;i++){
  let a=(i-32)/64*PI*1.5,h=R(36*sin(a)),v=R(-36*cos(a)),l=i%8===0?.81:.95
  line(74+h,53+v,74+R(h*l),53+R(v*l),i>48?RD:K)
  if(i%8===0)micro(73+R(h*.64),51+R(v*.64),i/8,K)
 }
 let a=1.3-.5*(ramp(t,2.08,2.32)-ramp(t,2.68,3.58))+.048*sin(4*t*PI)*cos(1.5*TAU*t)
 poly(RD,71,49,74+36*sin(a),53-36*cos(a),76,57,63,56)
 bolt(74,53);micro(66,72,'MPA',EB)
 glow(50,33,23,21,IV,.23)
})
pen(110,'glass@0.76 bubbles@3.12',(t,s)=>{
 planks(0,0,150,114,NV)
 for(let i=0;i<3;i++)oval(70,59-i*3,68,51,i===0?I:i===1?SB:LT)
 oval(70,52,62,47,IV);oval(70,53,58,44,0xc1c1be)
 oval(71,55,49,37,LT);oval(72,56,45,34,IV)
 for(let x=0;x<38;x++){
  let a=TAU*x/38
  oval(72+37*cos(a),56+27*sin(a),2,2,x%4?SB:rose)
 }
 oval(69,56,20,14,SL);oval(69,56,18,13,ash)
 for(let i=0;i<30;i++)line(60+ri(0,14),ri(48,60),ri(60,78),ri(55,63),SL)
 glow(56+R(sin(t*PI/3)*24),52,26,40,WH,.59)
 path(IV,20,72,32,83,50,91)
})
function riceEar(x,y,n,look,col,wind){
 let u=x+wind
 line(x+R((75-x)*.8),102,u,y,umber);line(x+1+R((75-x)*.8),102,u+1,y,G)
 for(let i=0;i<n;i++){
  let a=u+R(look*4*cos(i*.22)),b=y+i*4
  for(let j of [-1,1]){
   let z=a+j*(look===0?4:3)
   if(look===-1)line(z,b,z+j*5,b-8,G)
   oval(z,b,look===0?4:3,4,umber)
   oval(z,b,2,3,col);box(z-1,b-1,1,2,L)
  }
 }
}
pen(111,'cloth@1.44 bird@4.42',(t,s)=>{
 stripeWall(0x3e2642,K,14)
 for(let x=13;x<144;x+=19){line(x,114,73,79,BR);poly(0x71604a,x,89,75,31+x%17,75,79)}
 let wind=R(2.8*sin(t*PI/3))
 for(let j=0;j<5;j++)riceEar(28+23*j,[25,16,11,19,26][j],[8,10,7,8,6][j],j%3-1,[A,P,RO,IV,G][j],wind)
 for(let i=0;i<6;i++)line(52,78+i,96,75+i,i%3===0?RU:RD)
 cord(77,78,36+wind,98,6,RO,3);cord(77,79,115+wind,100,4,RD,3)
 rim(70,74,13,10,3,RD)
 glow(53,12,67,61,A,.24)
})
pen(112,'wood@0.98 bird@4.14',(t,s)=>{
 masonry(0x672e38,0x9f5042,22,9);box(0,41,150,73,0x915543)
 for(let i=0;i<7;i++)line(0,42+i*13,149,42+i*13,BR)
 poly(I,31,50,115,50,145,103,9,103)
 poly(P,30,48,114,48,144,100,8,100)
 for(let j=0;j<245;j++){
  let y=ri(54,95),x=ri(34-floor((y-52)*.4),110+floor((y-52)*.5))
  line(x,y,x+ri(1,3),y-1,pick([G,F,A,IV]))
 }
 for(let [x,y] of [[23,45],[103,44],[10,90],[114,89],[61,37],[75,29],[81,37]]){
  box(x+1,y+3,24,7,K);box(x,y,20,9,BR);box(x,y-2,20,5,RU)
  box(x+1,y-1,17,1,RO)
 }
 for(let j=0;j<10;j++){
  let a=mod(t*.5+j*.1,1),x=R(17+118*a),y=R(83-42*a+6*sin(a*TAU*2+j))
  line(x,y,x+2,y-1,IV)
 }
})
pen(113,'pour@0.2 wood@4.66',(t,s)=>{
 planks(0,0,150,114,K)
 rim(12,6,124,101,3,G)
 planks(17,11,114,90,umber,18)
 poly(mahog,17,11,131,11,105,33,42,33)
 for(let i=0;i<9;i++)line(20+i*13,12,44+i*7,32,i%2?K:BR)
 poly(0xa85537,17,11,41,33,41,79,17,101)
 poly(0x6d3933,131,11,105,33,105,79,131,101)
 for(let i=0;i<46;i++){
  let x=ri(19,37),y=ri(40,71)
  box(x,y,1,ri(2,16),pick([umber,BR,G]))
  box(x+89,y,1,ri(2,12),pick([EB,umber,BR]))
 }
 path(mahog,17,101,41,79,105,79,130,100)
 for(let x of [15,132])for(let y of [10,103])bolt(x,y)
 
 planks(41,33,65,47,0x995339,14)
 box(45,42,57,30,0xaf6642)
 const n=ROOM[38].number
 for(let j=0;j<4;j++){
  let z=Number(n[j])
  for(let i=0;i<7;i++)if([63,6,91,79,102,109,125,7,127,111][z]&(1<<i)){
   let x=51+j*12,y=50
   if(i%3===0)box(x,y+6*(i===0?0:i===3?2:1),8,2,EB)
   else box(x+((i===1||i===2)?6:0),y+(i===2||i===4?6:0),2,8,EB)
  }
 }
 let drop=R(36*(ramp(t,0,1.68)-ramp(t,4.4,5.99)))
 for(let j=0;j<238;j++){
  let x=ri(42,102),y=ri(37,75),v=pick([P,A,IV])
  let b=y+R(drop*(y-55>0?1:-1)*(.68+.4*sin(j*4)))
  if(b>33&&b<78){line(x,b,x+3,b+1,BR);line(x,b-1,x+3,b,v)}
 }
})

pen(114,'chalk@0.63 cloth@4.1',(t,s)=>{
 planks(0,0,150,114,umber)
 rim(4,5,142,96,4,G);box(10,10,130,84,0x353546)
 grain(11,12,127,79,ash,299,10)
 // 粉笔的大字笔画，袖子留下一片淡灰
 path(IV,22,35,28,29,28,56);line(21,56,34,56,IV)
 path(P,44,34,56,34,47,44,54,46,55,52,52,56,44,56)
 box(34,43,9,1,IV);line(38,39,38,47,IV)
 type(23,69,'算术',C)
 for(let i=0;i<2;i++){
  path(IV,72+i,28,72+i,54,92+i,54,92+i,28,72+i,28)
  path(IV,78+i,36,78+i,46,86+i,46,86+i,36,78+i,36)
 }
 box(110,24,4,4,IV);box(102,29,22,2,IV);box(102,30,2,5,IV);box(123,30,2,5,IV)
 for(let j=0;j<9;j++)line(ri(89,101),38+j*2,ri(122,132),40+j*2,0x5a5361)
 rim(34,95,90,8,2,BR);box(66,93,19,4,IV);box(84,91,8,5,RU)
 for(let j=0;j<9;j++)p(84+j*3,39+R(mod(t*8+j*4,48)),ash)
})
pen(115,'chalk@0.4 rain@2.66',(t,s)=>{
 hill(s,t)
 for(let x of [2,137])rim(x,-3,10,124,1,K)
 rim(-2,100,155,16,3,EB)
 path(IV,38,37,38,22,52,15,67,22,67,37,38,37);path(IV,34,25,52,13,71,24)
 path(IV,47,37,47,28,55,28,55,36)
 const a=[53,37,98,45,86,49,62,51,49,59,67,65,105,64,90,73,63,78,72,84]
 path(IV,...a);path(LT,...a.map((x,i)=>x+i%2))
 for(let i=0;i<10;i++)oval(75+5*i,86+R(4*sin(i*.5)),1,1,WH)
 for(let x of [27,67,121])pourDrop(x,x===67?39:18,99,t,3,x*.08,ICE)
 glow(42,20,42,65,LT,.22)
})
pen(116,'wood@0.48 cloth@3.46',(t,s)=>{
 stripeWall(NV,V,42)
 rim(9,14,132,73,2,umber)
 planks(13,17,124,64,0x9b5037,22)
 for(let x of [20,130])for(let y of [23,75])bolt(x,y)
 for(let x of [28,118])rim(x,79,10,44,2,BR)
 rim(53,20,43,16,3,G);micro(69,26,28,I)
 const words='明晚来'
 for(let j=0;j<3;j++)type(46+j*20,45+j%2,words[j],NV)
 const y=R(92+sin(t*PI/3)*4)
 for(let i=0;i<2;i++){
  let x=i*59+17
  rim(x,y,56,34,9,SB);box(x+8,y+3,1,25,C)
 }
 const buf=new Uint32Array(41*14)
 for(let j=0;j<14;j++)for(let x=0;x<41;x++)buf[x+41*j]=frame[(44+j)*150+x+46]
 for(let j=0;j<14;j++)for(let x=0;x<30;x++)if(buf[x+j*41]===NV&&(x+j)%4!==0)p(66-x,y+3+j,B)
 glow(56,48,37,21,OR,.06)
})
function oldKey(x,y,c){
 oval(x,y+8,9,9,I);oval(x,y+7,8,8,c);oval(x,y+7,4,4,I)
 box(x-3,y+14,6,19,I);box(x-2,y+13,4,18,c);box(x-1,y+14,1,16,L)
 box(x,y+24,7,2,c);box(x+2,y+28,6,3,c)
}
pen(117,'metal@1.55 metal@4.56',(t,s)=>{
 planks(0,0,150,114,mahog,53)
 for(let j=0;j<2;j++)for(let i=0;i<4;i++){
  const x=22+i*35,y=21+j*50,last=j===1&&i===3
  rim(x-10,y-16,21,13,2,umber)
  micro(x-6,y-12,j*4+i+21,last?L:P)
  if(i!==2||j!==0){
   oldKey(x,y,last?A:0xab7145)
   if(last){
    let a=R(6*sin(t*PI/3))
    cord(x,y+6,x-19+a,y+36,8,RD,2);cord(x,y+7,x+12+a,y+19,3,RO,2)
    glow(x,y+14,23,38,A,.34)
   }else oval(x+8,y+14,5,4,RD)
  }
  bolt(x,y+4)
 }
})
pen(118,'wood@1.55 turn@4.15',(t,s)=>{
 hill(s,t);planks(0,82,150,32,mahog)
 for(let i of [0,1]){
  rim(20+65*i,3,9,105,3,umber)
  rim(30+67*i,74,11,42,2,BR)
 }
 for(let y of [10,28,45])rim(16,y,84,14,3,0x93402c)
 poly(EB,21,64,96,64,115,77,34,79)
 for(let x=25;x<94;x+=13)poly(G,x,64,x+12,64,x+24,76,x+12,76)
 rim(31,75,85,10,2,umber)
 plant(126,96,19)
 let a=R(3*sin(t*PI/3))
 cord(30,15,48+a,28,10,L);cord(48+a,28,81,12,11,L)
 paper(33+a,24,48,36,IV);tack(51+a,27,BR)
 type(40+a,33,'浇两次',K);micro(46+a,49,'101.5',RD)
 glow(38,20,64,62,A,.19)
})
pen(119,'bell@1.46 bell@4.46',(t,s)=>{
 stripeWall(B,M);deskEdge()
 const v=R(4*(1-ramp(mod(t,3),1.2,1.55)+ramp(mod(t,3),1.55,1.76)))
 cylinder(70,62,43,7,K,BR,9);cylinder(70,54,39,5,G,umber,8)
 for(let j=0;j<32;j++){
  let w=R(sqrt(1-((j-31)/31)**2)*36)
  for(let x=-w;x<=w;x++)p(70+x,21+j,gradient([[0,mahog],[.14,G],[.32,L],[.42,G],[.7,umber],[1,P]],x/(w*2||1)+.5))
 }
 oval(70,53,36,5,G);line(42,54,92,56,L)
 cylinder(70,19-v,4,7,G,umber);cylinder(70,16-v,10,3,G,A)
 let h=R(3*sin(t*TAU/3))
 cord(66,15-v,23+h,74,-17,IV)
 line(23+h,74,17+h,107-v,IV);oval(17+h,108-v,5,5,RD);p(16+h,107-v,L)
 glow(53,37,27,26,IV,.45)
})
function deskEdge(){
 planks(0,53,150,61,mahog)
 rim(-3,73,156,15,2,umber);box(0,78,150,2,G);box(0,87,150,7,I)
}

