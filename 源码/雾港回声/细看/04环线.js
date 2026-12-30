// 环线。车库的小人是从玻璃里面用一枚硬币慢慢刮的。
function coach(x,y,c=RD,route=42){
 rim(x,y,118,54,5,c)
 box(x+1,y+7,116,3,A);box(x+1,y+35,116,3,P)
 for(let i=0;i<6;i++){
  let u=x+6+i*15
  box(u,y+12,13,21,EB);band(u+1,y+13,11,19,SB,B)
  line(u+7,y+13,u+1,y+20,ash)
 }
 box(x+97,y+12,15,38,EB);box(x+99,y+14,11,17,NV);box(x+104,y+12,1,38,BR)
 box(x+46,y+39,25,11,K);micro(x+52,y+42,route,L,3)
 for(let i of [23,95])circle(x+i,y+55,7,B,V)
}
pen(36,'rain@1.3 cloth@4.1',(t,s)=>{
 bay(s,t,85)
 for(let x of [-3,70]){
  box(x,0,81,114,BR);box(x+3,13,76,89,G);box(x+5,15,72,85,K)
  band(x+7,17,68,80,x===70?SB:B,SL,x===70?C:ash)
  box(x,0,81,7,RD);box(x,3,81,1,L)
  for(let j=0;j<5;j++)line(x+9+j*5,40,x+29+j*5,19,0xa6c5d6)
  grain(x+6,18,68,77,NV,26)
  box(x+8,90,66,6,V);box(x+9,90,65,1,C)
 }
 for(let [x,y,n] of [[22,55,1],[42,59,0],[60,53,1]]){
  let l=80-y
  oval(x,y,5,5,IV);oval(x,y,4,4,B)
  line(x,y+6,x,71,L)
  line(x,y+9,x-10,65,IV);line(x,y+9,x+10,65,IV)
  path(IV,x-5,80,x,71,x+6,80)
  if(n)line(x-4,y-4,x+6,y-4,IV)
 }
 box(89,30,49,27,RD);center(89,38,49,'42 路',IV)
 for(let j=0;j<20;j++){
  let u=ri(95,139),v=17+mod(ri(1,70)+t*12,72)
  box(u,v,1,2,LT);p(u+1,v,SB)
 }
})
pen(37,'turn@2.6 turn@4.25',(t,s)=>{
 planks(0,0,150,114,EB)
 for(let x of [2,139])box(x,0,9,114,D)
 for(let j=0;j<3;j++)for(let i=0;i<4;i++){
  let x=15+i*31,y=11+j*33,n=4*j+i
  const absent=n===2||n===5||n===9
  box(x,y,27,31,V);box(x,y+1,27,1,OR)
  box(x+2,y+5,23,22,I)
  if(!absent){
   paper(x+3,y+4,20,22,P);micro(x+5,y+7,'0'+zero(n+1),K);box(x+5,y+14,13,1,BR);box(x+5,y+17,7,2,RD)
  }else{
   micro(x+5,y+7,n===5?'89.3':'1986',L)
   const a=R(12*(ramp(t,1,2.5)-ramp(t,4,5.3)))
   paper(x+2,y+3+a,22,22-a,0xd7a574);strokes(x+6,y+8+a,13,2,BR)
  }
  box(x+1,y+24,25,6,BR);box(x,y+24,27,1,G);box(x+8,y+27,10,2,I)
 }
})
pen(38,'metal@2.11 wave@5.3',(t,s)=>{
 masonry(NV,B)
 box(0,84,150,30,D);box(0,101,150,5,SL);box(0,102,150,2,LT)
 circle(71,39,60,SL,EB);circle(71,39,43,BR,D)
 for(let i=0;i<9;i++){
  let a=TAU*i/9,u=cos(a),v=sin(a)
  for(let j=-4;j<5;j++)line(71+u*10+j*v,39+v*10-j*u,71+u*43+j*v,39+v*43-j*u,abs(j)>2?V:BR)
  bolt(71+u*49,39+v*49,ash)
 }
 circle(71,39,17,B,I);bolt(71,39)
 for(let i=0;i<64;i++){
  let a=ri(21,121),b=39+R(sqrt(max(0,56**2-(a-71)**2)))
  box(a,b-ri(1,4),ri(1,3),ri(1,5),pick([ICE,LT,C]))
 }
 for(let i=0;i<4;i++)box(ri(3,127),102,9+R(5*sin(t*PI+i)),1,IV)
})
pen(39,'tick@0 tick@1 tick@2 tick@3 tick@4 tick@5',(t,s)=>{
 stripeWall(EB,mahog)
 for(let x of [39,111]){
  cable(x-18,23,x,2,1,D);cable(x+18,23,x,2,1,D)
  rim(x-25,50,50,78,5,BR);rim(x-18,71,36,49,3,I)
  const u=R(x+9*sin(t*TAU))
  line(x,63,u,99,G);circle(u,99,8,G,A)
  clockface(x,47,34,s.m-1,x===39?G:RU,IV,t)
 }
 box(59,4,33,13,EB);micro(65,8,'-1 MIN',P)
})
pen(40,'tick@1.32 metal@3.1',(t,s)=>{
 stripeWall(K,I)
 rim(6,8,139,96,5,BR)
 box(12,14,126,80,D);box(15,15,120,78,0x5f2644)
 for(let i=0;i<17;i++){
  const j=i%6,a=floor(i/6),x=20+21*j+(a===2?11:0)+R(1.4*sin(t*PI+i)),y=29+a*24
  oval(x,y-10,3,3,G);oval(x,y-10,2,2,V)
  circle(x,y,10,i%2===0?G:ash,i%3?P:LT)
  line(x,y,x+4*cos(i+1),y+4*sin(i+1),V);line(x,y,x-2,y+3,I)
  p(x,y,RD)
  if(i%3===2)cord(x,y-9,x+14,y-11,-4,G)
 }
 box(5,99,140,14,BR);box(5,99,140,2,OR);rim(58,101,35,10,2,G)
})
pen(41,'glass@1.5 turn@4.02',(t,s)=>{
 planks(0,0,150,114,BR,33)
 paper(8,9,83,94,P)
 for(let i=0;i<6;i++){micro(14,17+12*i,hm(462+i*6),K);strokes(42,18+12*i,40,2,M)}
 poly(D,89,66,98,54,149,94,149,113)
 poly(EB,92,68,99,58,149,97,149,110);line(100,61,148,99,RU)
 circle(65,46,39,G,0xd3c5a5)
 box(40,34,50,22,IV);type(44,39,'末班车',RD)
 strokes(47,62,40,2,M)
 for(let i=0;i<4;i++)line(40+i*3,33,54+i*3,19,WH)
 glow(64+R(10*sin(t*PI/3)),32,42,22,WH,.25)
 cylinder(112,79,15,19,P,EB,5);box(97,88,31,3,RD);micro(103,93,'0082',K)
})
pen(42,'rain@0.1 brake@4.34',(t,s)=>{
 stripeWall(B,NV)
 panel(11,5,127,106,I,G,SB,EB)
 panel(16,10,117,96,V,B,NV,V)
 for(let i=0;i<3;i++){
  box(22,15+i*30,102,22,i===1?0x975443:I)
  center(34,20+30*i,76,i!==1?'桥东':'白沙',i===1?0xdca27d:IV,4)
  oval(32,25+i*30,3,3,i===1?RD:A)
  micro(103,23+i*30,['02','03','04'][i],C)
 }
 for(let j=0;j<9;j++)line(53,59+j,91,44+j,pick([K,M,EB]))
 for(let y of [25,85])poly(A,102,y,97,y-3,97,y+3)
 glow(60+R(26*sin(t*PI/3)),20,53,24,OR,.19)
})
pen(43,'motor@0 brake@1.85 bell@3.6',(t,s)=>{
 bay(s,t,61)
 const a=R(3+15*ramp(t,.91,2.78)-15*ramp(t,5,6))
 box(0,80,150,34,B);coach(a,23)
 box(0,85,150,29,NV);box(0,85,150,5,ash)
 for(let i=0;i<7;i++)box(5+23*i,91,14,3,A)
 box(8,0,8,98,EB);box(8,3,3,92,G)
 poly(NV,0,0,150,0,150,12,0,23);box(0,12,150,4,BR);box(0,12,150,1,G)
 rim(16,2,40,24,3,B);center(16,7,40,'3 站',IV)
 for(let j=0;j<17;j++){let x=ri(9,149),y=R(15+mod(j*11+t*80,80));line(x,y,x-1,y+4,LT)}
})
pen(44,'stamp@1.42 wood@4.58',(t,s)=>{
 desk(K)
 paper(13,11,72,91,P);type(21,17,'车站',K);strokes(21,39,58,10,M)
 oval(56,78,19,17,RD);oval(56,78,17,15,P);type(44,72,'桥东',RD)
 rim(87,65,55,34,6,V);rim(91,68,46,24,3,RD)
 for(let i=0;i<2;i++){
  let x=91+i*28,y=32+i*20
  oval(x,y,11,16,D);oval(x,y,10,15,BR);oval(x-4,y-4,3,6,RU)
  box(x-5,y+8,10,19,BR);box(x-4,y+11,3,13,G)
  cylinder(x,y+22,13,10,umber,G)
  oval(x,y+34,13,5,I);oval(x,y+34,11,4,i===0?RD:P)
  if(i===1)box(x+1,y+32,6,3,RD)
 }
 glow(104,64+R(6*sin(t*PI/3)),30,27,RD,.24)
})
pen(45,'fuse@2.05 glass@4.32',(t,s)=>{
 bay(s,t,66)
 box(68,0,12,114,V);box(69,0,3,114,G)
 rim(46,-6,56,124,9,NV)
 for(let [y,c,on] of [[29,RD,t>2&&t<4],[83,OR,t<=2||t>=4]]){
  circle(74,y,23,SL,on?c:mix(c,I,.76))
  for(let i=0;i<13;i++){
   let x=i*2-12,u=R(sqrt(15*15-x*x))
   line(74+x,y-u,74+x,y+u,on?mix(c,A,.67):K)
  }
  if(on){glow(74,y,43,45,c,.53);glow(74,y,22,21,L,.54)}
  for(let i=0;i<5;i++)p(64+i,y-7-i,ICE)
  box(52,y-22,44,3,I);box(54,y-23,40,1,ash)
 }
})
pen(46,'wave@0.05 wave@3.05',(t,s)=>{
 masonry(SL,V)
 panel(23,-3,37,121,I,IV,P,BR)
 for(let j=0;j<10;j++){let y=5+j*11;box(26,y,12,2,RD);micro(44,y-1,9-j,BR)}
 for(let i=0;i<2;i++){
  let x=81+i*20,y=49+5*i
  oval(x,y,4,7,K);oval(x,y+9,3,3,K)
  oval(x+1,y+1,3,5,F);oval(x+1,y+9,2,2,F)
  for(let j=0;j<4;j++)oval(x+3-j*2,y-7+R(j*.7),1,1,P)
 }
 const up=R(12*cos(t*PI/3))
 for(let i=0;i<150;i++){
  let a=R(63+up+3*sin(t*PI+i*.09))
  box(i,a,1,114-a,SB);box(i,a,1,1,LT)
  for(let j=0;j<4;j++)p(i,a+4+R(sin(j+i*.03+t*PI))+j*8,j%2?B:SL)
 }
})
pen(47,'cloth@1.25 metal@4.35',(t,s)=>{
 stripeWall(NV,B)
 rim(17,81,118,47,5,I);rim(23,89,105,21,3,SL)
 const x=70+R(2*sin(t*PI/3))
 for(let j=-6;j<=6;j++)line(x+j,32,99+j,99,abs(j)>=4?D:j===-3?LT:SL)
 rim(x-10,15,25,36,5,BR)
 for(let j=0;j<7;j++){let a=x-12+j,b=25+4*j;line(a,b,a+24,b-6,j%2?F:IV);line(a,b+1,a+24,b-5,P)}
 for(let k=0;k<8;k++)cord(x-7,30+k,x+16,38+k,42,pick([F,P,L,0xe39574]))
 for(let i=0;i<7;i++)box(29+9*i,95,2,7,K)
 bolt(115,98)
})
