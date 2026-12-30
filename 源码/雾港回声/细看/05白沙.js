// 白沙。病房里留给一根手指的圈。
function tilesHalf(){
 marketTiles(0x607894);box(0,63,150,51,0xad8d88);box(0,60,150,4,IV);box(0,63,150,1,SL)
 planks(0,86,150,28,M,14)
}
function whiteCot(x,y,w){
 box(x,y,w,33,B)
 rim(x+2,y-5,w-4,20,6,LT);box(x+5,y-2,w-16,2,ICE)
 for(let i=0;i<5;i++)box(x+9+15*i,y+2,3,11,C)
}
pen(48,'cloth@1.2 metal@3.4',(t,s)=>{
 tilesHalf()
 whiteCot(-5,81,111);box(14,0,7,80,B);box(15,0,2,79,C)
 rim(4,4,111,10,4,SL);box(6,5,102,2,LT)
 circle(73,16,10,B,C)
 let x=R(75+sin(t*PI/3)*7)
 for(let i of [0,4]){cord(72+i,21,x+i-1,59,0,NV,3);cord(72+i,21,x+i-1,59,0,G)}
 for(let i=0;i<8;i++){let a=R(lerp(72,x,i/8));line(a-1,23+i*4,a+5,26+i*4,L)}
 for(let j=0;j<3;j++)line(x-5,53+j*3,x+6,50+j*3,P)
 for(let i=0;i<42;i++){
  let a=i*TAU/42
  oval(x+9*sin(a),76+18*cos(a),2,2,I);oval(x+9*sin(a),76+18*cos(a),1,1,i%2?L:G)
 }
 box(x-5,56,11,6,G);box(x-4,58,8,2,L)
})
pen(49,'rain@1.25 cloth@3.4',(t,s)=>{
 bay(s,t,92);shadeBox(0,0,150,114,SB,.51)
 box(0,94,150,20,SL);box(0,96,150,2,LT)
 for(let x of [0,102,142]){box(x,0,7,95,EB);box(x+1,0,3,95,P)}
 for(let i=0;i<135;i++){
  let a=ri(7,100),b=ri(0,94)
  glaze(a,b,ICE,.25);if(i%7===0)box(a,b,1,3,C)
 }
 const f=(a,b,x,y)=>{for(let i=0;i<3;i++)line(a+i,b,x+i,y,i===2?C:0xafd1dc)}
 f(50,19,55,23);f(30,29,78,28);f(30,28,28,37);f(78,28,74,36);f(36,38,69,37)
 f(52,37,31,50);f(48,43,59,56);f(59,57,57,77);f(57,77,50,75);f(51,50,30,60)
 f(57,57,27,73);f(72,44,59,53);f(60,54,80,70)
 for(let u of [20,81]){let y=mod(u+t*15,90);box(u,y,1,5,LT);p(u-1,y,IV)}
 plant(129,105,7);glow(49,50,49,61,LT,.24)
})
pen(50,'cloth@1.44 metal@4.86',(t,s)=>{
 tilesHalf();whiteCot(31,92,121)
 rim(13,19,10,107,3,ash);rim(127,19,10,107,3,ash);rim(15,21,120,11,4,B)
 for(let x of [49,101])oval(x,24,4,6,G)
 const v=cos((t-2)*PI/3),w=R(23+12*abs(v)),y=50+R(9*sin(t*TAU/3))
 for(let k of [-1,1])line(74+k*25,22,74+k*(w-6),y-4,I)
 rim(74-w,y-10,2*w,42,4,v>0?0xf3dfbc:0xbbb2a8)
 for(let x of [80-w,68+w])bolt(x,y-4,BR)
 if(v>.23){
  box(61,y,5,14,NV);box(58,y+3,3,3,NV);box(57,y+14,13,3,NV)
  for(let dy of [0,8]){rim(76,y+dy,14,10,3,NV);box(80,y+dy+3,6,4,IV)}
 }else{box(69,y,12,2,SL);box(69,y+7,9,2,SL)}
})
pen(51,'motor@0.2 brake@2.1 motor@3.2 brake@5.1',(t,s)=>{
 marketTiles()
 rim(8,-6,133,132,6,ash);panel(12,2,125,23,I,LT,B,NV)
 for(let i=0;i<3;i++)circle(88+18*i,13,7,ash,V)
 micro(25,11,'I - 01',IV)
 circle(74,69,43,LT,I);circle(74,69,36,SL,NV)
 const q=mod(t,3),a=TAU*ramp(q,0,2.26)
 for(let j=0;j<9;j++){
  let v=a+j*TAU/9,r=23+3*sin(j)
  oval(74+cos(v)*r,69+sin(v)*r,8,7,[SB,C,LT,SL,G][j%5])
 }
 for(let j=0;j<4;j++)line(46+j*4,63,67+j*4,42,0x98b2c4)
 for(let j=0;j<4;j++)bolt(74+38*sin(j*PI/2),69+38*cos(j*PI/2),ash)
 circle(123,103,7,ash,LT);for(let j of [-1,1])p(123+j,103,I)
 glow(71,67,37,37,C,.18)
})
pen(52,'cloth@2.05 cloth@4.7',(t,s)=>{
 planks(0,0,150,114,0x564257)
 cord(-1,9,152,10,9,I,2)
 for(let i=0;i<2;i++){
  const x=42+64*i+R(2*sin(t*PI/3)),y=23+R(2*cos(t*PI/3+i))
  for(let j=0;j<4;j++){
   let u=x-17+9*j
   rim(u,y+25,11,45-[8,0,5,11][j],4,0xd09966)
  }
  rim(x-17,y,36,49,4,0xcf945d)
  poly(EB,x-14,y+12,x-31,y+34,x-31,y+40,x-26,y+43,x-11,y+34)
  poly(G,x-14,y+15,x-29,y+34,x-30,y+39,x-26,y+41,x-11,y+32)
  box(x-18,y,38,12,0xb2714c);box(x-18,y+2,38,2,P)
  for(let j=0;j<6;j++)box(x-16+6*j,y+6,4,2,i?RD:IV)
  box(x-3,y-8,7,12,BR);box(x-2,y-7,2,9,A)
 }
})
pen(53,'cloth@1.05 step@2.8 step@3.28',(t,s)=>{
 bay(s,t,60)
 for(let x=-9;x<150;x+=37){
  box(x,38,36,70,BR);box(x+2,40,32,14,RD)
  box(x+2,55,32,38,V);box(x+4,57,14,34,OR);box(x+21,57,11,34,SK)
 }
 box(0,92,150,22,B)
 let x=R(mod(t*24,144))
 oval(x,66,5,7,V);poly(SB,x-5,72,x+4,72,x+8,90,x-9,90)
 for(let j of [-1,1])line(x+j*2,88,x+j*R(5*sin(t*TAU)),98,NV)
 for(let x of [2,29,58,86,115,146]){box(x-2,0,6,114,D);box(x-2,0,3,114,BR)}
 for(let y of [4,24,52,84,105])for(let j=0;j<6;j++){
  let x=1+j*28,h=(j+y)%3
  box(x-1,y-3+h,29,8,D);box(x,y-2+h,28,5,j%2?umber:G);box(x+1,y-2+h,26,1,F)
 }
})
function dove(x,y,r,t){
 const k=R(2*sin(t*PI))
 oval(x,y,16,11,B);oval(x+7*r,y-8,9,11,teal);oval(x+10*r,y-15+k,8,7,SL)
 poly(SL,x+5*r,y-5,x-10*r,y-7,x-25*r,y+6,x-3*r,y+5)
 for(let i=0;i<3;i++)line(x-(3+i*4)*r,y-4,x-(6+4*i)*r,y+4,NV)
 oval(x+12*r,y-16+k,2,2,OR);p(x+12*r,y-16+k,I)
 poly(K,x+16*r,y-15+k,x+23*r,y-12+k,x+16*r,y-11+k)
}
pen(54,'doves@1.4 turn@4.52',(t,s)=>{
 planks(0,0,150,114,umber);rim(10,5,127,100,4,K)
 box(16,13,113,82,V)
 for(let i=0;i<76;i++){let x=ri(22,112),y=ri(55,83);line(x,y,x+ri(-4,10),y+5,pick([G,BR,F]))}
 paper(37,29,76,63,L);type(42,34,'成绩单',BR);micro(85,38,'103.4',K)
 for(let j=0;j<6;j++){box(42,52+j*6,66,1,G);micro(84,53+j*6,90-j*3,EB)}
 for(let j=0;j<4;j++)box(53+14*j,52,1,32,F)
 rim(21,52,43,22,2,P);type(27,56,'退回',RD)
 dove(30,31,1,t)
 for(let x=10;x<135;x+=13){line(x-4,88,x+7,98,SL);line(x,101,x+10,87,ash)}
 box(13,89,119,2,C);box(108,4,26,15,G);micro(116,9,'01',EB)
})
pen(55,'doves@0.8 bird@4.1',(t,s)=>{
 bay(s,t,89);box(25,0,6,114,NV);box(25,0,1,114,LT)
 for(let i=0;i<90;i++){
  let a=i*.11+t*TAU/3,v=R(19+5*sin(a)+i*.08)
  box(31+i,v,1,28,mix(RD,RO,.36+.35*cos(a)))
  box(31+i,v,1,1,OR);box(31+i,v+26,1,1,K)
  if(i===29){oval(31+i,v,4,4,I);oval(31+i,v,3,3,A);p(30+i,v-1,WH)}
 }
 for(let i=0;i<4;i++)cord(21,16+10*i,36,17+10*i,2,G,2)
 box(0,95,150,4,BR)
 dove(108,83,-1,t)
 for(let i of [98,110])line(i,91,i,96,RU)
})
pen(56,'metal@0.65 wave@3.4',(t,s)=>{
 bay(s,t,72)
 for(let x=26;x<=147;x+=14)box(x,1,5,114,I)
 for(let y of [7,56,100])box(16,y,132,7,NV)
 for(let x of [19,139])rim(x,-3,9,125,3,SL)
 let h=R(1+sin(t*PI/3))
 rim(93,68,39,22,2,B);rim(100,74,38,7,2,ash);bolt(127,77,LT)
 rim(88,76,13,17,3,G);box(92,85,3,5,I)
 cord(88,77,109,88+h,9,BR,2)
 dove(37,105,1,t)
})
pen(57,'cloth@1.2 glass@4.3',(t,s)=>{
 stripeWall(0x955054,K)
 cord(35,18,76,3,0,P);cord(114,16,76,3,1,G);box(27,17,97,3,P)
 for(let [j,x] of [22,46,75,101,126].entries()){
  let y=[49,81,61,77,40][j]+R(3*sin(t*PI/3+j)),k=j===2?-1:1
  line(76+(x-76)*.76,17,x,y-2,I)
  let g=R(4*cos(t*TAU/3+j))
  poly(IV,x-19,y+g*k,x-9,y-10*k,x,y,x+10,y-7*k,x+18,y+4*k,x+2,y+3*k,x-8,y+11*k,x-5,y+3*k)
  poly(P,x-18,y+g*k,x-7,y-3*k,x+5,y+3*k)
  line(x,y,x+8,y-7*k,G);p(x+9,y-4*k,K)
 }
 glow(92,22,80,74,A,.29)
})
pen(58,'turn@2.2 wood@4.9',(t,s)=>{
 stripeWall(0x805267,K)
 rim(10,18,134,89,7,BR);rim(14,24,125,75,6,I)
 rim(21,29,110,60,9,LT)
 const a=R(sin(t*PI/3))
 for(let i=6;i>=0;i--){
  paper(43-i*2,36+i*3+a,75,27,IV);strokes(48,39+i*3+a,54,4,B)
 }
 poly(B,17,65,70,70,113,53,135,43,135,94,17,94)
 poly(C,17,63,77,68,126,47,134,82,29,86)
 path(ICE,21,66,78,71,128,48)
 for(let i=0;i<9;i++){let x=21+i*13;box(x,82,4,17,BR);box(x,82,1,17,G)}
 box(13,78,126,7,BR);box(14,78,125,2,OR)
})
pen(59,'pour@2.2 glass@4',(t,s)=>{
 marketTiles(SL);oval(75,61,69,49,I);oval(75,60,68,48,LT)
 oval(75,60,62,41,SB);oval(75,61,59,39,IV);oval(75,60,52,32,0xdbc6ad)
 for(let [x,y,c] of [[29,42,SK],[75,39,0xb0c9db]]){
  paper(x,y,42,33,c);box(x+2,y+2,38,2,L);box(x+2,y+29,38,1,P)
  for(let i=-1;i<=1;i++)oval(x+11+5*i,y+11+4*abs(i),3,5,IV)
  oval(x+11,y+16,3,2,RO);line(x+10,y+19,x+15,y+26,teal)
  type(x+23,y+9,'兰',K)
 }
 for(let j=0;j<6;j++)box(ri(24,118)+R(sin(j+t*PI)),73+j,ri(1,7),1,ICE)
})
