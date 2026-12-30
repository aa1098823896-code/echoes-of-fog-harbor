// 南市。铁器上的盐霜、面摊油烟、冬天来早时的报纸。
function marketTiles(col=0x597790){
 for(let y=-8,j=0;y<114;y+=18,j++)for(let x=-13*j%27;x<150;x+=27){
  let c=mix(col,SL,rng()*.44)
  box(x,y,27,18,I);box(x+1,y+1,26,17,c);box(x+2,y+1,24,1,mix(col,LT,.5));box(x+1,y+2,1,15,mix(col,L,.3));box(x+1,y+17,26,1,B)
  for(let i=0;i<4;i++)p(x+ri(2,19),y+ri(2,12),mix(col,C,.54))
 }
}
pen(24,'metal@2.1 glass@4.2',(t,s)=>{
 marketTiles()
 for(let x of [40,112])cable(x,0,73,21,1,V)
 circle(74,37,32,NV,P)
 for(let i=0;i<21;i++){
  let b=.79*PI+i*.071*PI,u=cos(b),v=sin(b)
  line(74+u*24,37+v*24,74+u*(i%5?22:19),37+v*(i%5?22:19),i===10?RD:I)
 }
 box(73,14,3,20,RD);oval(74,37,4,4,BR);type(63,43,'半斤',K)
 rim(67,67,16,10,3,SL)
 path(D,74,76,74,82,81,88,80,94,74,96,67,93,65,88)
 path(ash,75,76,75,82,82,88,81,94,74,97,66,94,66,88)
 planks(0,101,150,16)
 for(let [x,y,c] of [[41,85,RD],[83,90,SB]]){
  let a=R(sin(t*PI/3))
  poly(I,x,y,x+16,y,x+16,y+9,x+30+a,y+11,x+31,y+19,x+3,y+19,x,y+16)
  poly(c,x+1,y+1,x+15,y+1,x+15,y+10,x+29+a,y+12,x+29,y+17,x+3,y+17,x+1,y+16)
  box(x+2,y+4,13,2,IV);box(x+2,y+8,13,1,P);box(x+23,y+12,5,6,L)
 }
 for(let j=0;j<5;j++)box(125,5+j*10,12,1,ash)
 pourDrop(28,39,103,t,3,0,C)
})
pen(25,'metal@2.5 glass@4.75',(t,s)=>{
 desk(NV)
 for(let [x,y,w,h] of [[-9,9,55,31],[31,20,57,23],[13,48,52,45],[80,59,80,45]]){
  poly(SB,x,y+3,x+7,y,x+w,y,x+w+4,y+h,x,y+h)
  poly(C,x,y+4,x+w-6,y,x+w-3,y+h-7,x+7,y+h-2)
  poly(LT,x+4,y+4,x+w-4,y,x+w-21,y+5,x+6,y+7)
  path(ICE,x+13,y+9,x+23,y+11,x+19,y+22,x+31,y+14)
 }
 poly(I,8,86,63,48,93,53,30,98)
 poly(SL,10,86,72,49,88,54,30,96)
 poly(ICE,10,86,72,50,72,54,26,91)
 line(12,87,26,95,LT)
 poly(EB,64,41,115,9,132,28,84,66)
 poly(umber,68,43,115,12,129,28,84,62);line(69,44,116,14,G)
 for(let j=0;j<6;j++)line(99+j*3,23-j*2,111+j*3,41-j*2,j%2?rose:RD)
 const b=R(4*sin(t*PI/3))
 cable(115,20,93+b,68,24,RD)
 cable(93+b,68,140,74,30,RD)
 cable(140,74,119,24,-7,RD)
 for(let i=0;i<8;i++)spark(ri(0,149),ri(10,109),R(.6+.6*sin(t*PI+i)),ICE)
})
pen(26,'rain@1.55 wave@5.1',(t,s)=>{
 masonry(B,SL,47,16)
 for(let i=0;i<7;i++)micro(26,5+16*i,7-i,IV)
 rim(40,20,31,102,3,RD)
 for(let j=0;j<18;j++)box(42,25+j*5,j%3===0?16:8,1,L)
 for(let k=0;k<5;k++){micro(62,36+k*15,5-k,IV);bolt(44,27+k*19)}
 for(let i=0;i<50;i++){
  let u=ri(44,73);box(u,ri(12,27),ri(1,3),ri(1,6),pick([BR,umber,RU]))
 }
 box(64,17,29,3,BR);box(73,18,9,1,OR)
 path(LT,76,24,105,24,99,20);line(99,28,105,24,LT)
 for(let k=0;k<18;k++){
  const x=k*9,y=103+R(2.1*sin(k*.45+t*PI))
  box(x,y,9,16,NV);box(x,y,9,1,C);box(x+3,y+3,9,1,SB)
 }
})
function riceLamp(x,y,t,num=0){
 const v=.14+.06*sin(t*TAU)
 box(x-2,0,5,18,I)
 oval(x,y,39,46,I);oval(x,y,37,45,RD)
 for(let i=-3;i<=3;i++)oval(x+6*i,y,15,43-2*abs(i),mix(RO,OR,(3-abs(i))*.25))
 for(let j=-37;j<=37;j+=5){
  let n=R(37*sqrt(1-(j/45)**2))
  box(x-n,y+j,2*n,1,0xd64629)
 }
 glow(x,y,41,55,A,.58+v)
 rim(x-14,y-47,28,7,2,K);rim(x-15,y+40,30,8,2,K)
 for(let j=0;j<6;j++)box(x-4+j*2+R(1.8*sin(t*PI/3)),y+47,1,11,j%2?OR:RD)
}
pen(27,'fuse@2.75 cloth@4.34',(t,s)=>{
 stripeWall(NV,I)
 box(0,4,150,7,M);box(0,5,150,1,G)
 for(let j=0;j<10;j++)box(ri(4,148),ri(31,109),3,5,RU)
 riceLamp(74,54,t)
 for(let [x,y,h] of [[49,32,39],[66,23,38],[83,46,32]]){
  box(x,y,15,h,0xb3482a);box(x,y,14,h-1,0xee8851)
  box(x+2,y+4,9,2,RD)
  for(let j=0;j<6;j++)box(x+2,y+10+j*3,ri(3,11),1,0xbb4e28)
  oval(x+7,y+1,1,1,K)
 }
 glow(67,53,97,72,OR,.21+.43*(1-ramp(t,2.76,4.51)+ramp(t,5,6)))
})
pen(28,'bubbles@0.38 bubbles@3.38',(t,s)=>{
 marketTiles(K);planks(0,87,150,27,0x5c2a32)
 cylinder(75,55,49,43,B,IV,15)
 oval(75,56,47,13,BR);oval(75,57,46,11,0xae4324)
 for(let i=0;i<27;i++){
  let x=ri(38,112),y=ri(52,61),a=R(mod(t*2+i*.37,2))
  oval(x+R(sin(t*PI+i)),y,ri(1,3),a,pick([RO,A,F,teal]))
 }
 for(let [x,u,c] of [[47,8,RU],[91,138,RD]]){
  box(x-4,67,8,6,D);box(x-4,70,8,2,ash)
  for(let j=0;j<4;j++)line(x+j-2,70,u+j-2,12+j,c)
  line(x,70,u,12,P)
  box(u-2,11,5,3,L)
 }
 for(let x of [19,129])rim(x-5,62,10,14,4,V)
 box(29,78,94,1,LT);box(33,91,77,1,SL)
 mist(67,53,t,49,7,IV,.46)
})
pen(29,'wood@1.6 step@4.8',(t,s)=>{
 stripeWall(0x633445,I);planks(0,66,150,48,EB,12)
 box(0,0,150,29,V);box(0,23,150,4,RU);box(0,23,150,1,G)
 for(let [x,y,h] of [[105,48,59],[44,62,33]]){
  oval(x,y+h,36,4,D)
  for(let d of [-1,1]){
   let u=x+19*d
   poly(K,u-5,y,u+4,y,u+6+d*5,y+h,u-5+d*5,y+h)
   line(u-2,y,u-1+d*5,y+h-2,RU)
  }
  rim(x-18,y+R(h*.55),36,6,2,BR)
  rim(x-30,y-6,60,11,4,0xab5030)
  line(x-23,y-3,x+21,y-3,RO)
 }
 planks(10,95,66,16,0xb36b46,16);bolt(15,103);bolt(69,103)
 for(let j=0;j<18;j++)p(ri(10,89),ri(28,91)+R(3*sin(t*PI+j)),F)
 glow(47,83,54,45,OR,.14+.06*sin(t*PI))
})
pen(30,'bird@1.21 wood@2.46 bird@4.19',(t,s)=>{
 bay(s,t,72)
 plant(18,106);plant(129,107)
 oval(72,93,52,9,I);oval(72,91,51,9,BR)
 box(22,22,100,4,G);box(22,85,100,5,umber)
 let n=ramp(t,1.2,2.45)-ramp(t,4.35,5.45)
 box(29,71,92,3,umber)
 oval(69,54,15,18,SB);oval(73,40,12,11,C)
 oval(76,41,8,7,IV);p(78,39,I);poly(A,83,39,92,41,83,44)
 poly(NV,55,53,68,48,66,61,49,72);line(61,71,69,67,OR)
 for(let j=0;j<11;j++){
  const x=22+10*j
  if(x>=92&&x<122)continue
  box(x,24,3,61,EB);box(x,24,1,61,A)
 }
 const x=R(92+19*n)
 rim(x,25,121-x+3,60,2,G)
 box(x+3,28,119-x,54,B)
 for(let j=x+6;j<120;j+=6)box(j,28,2,54,A)
 paper(34,27,15,34,IV);micro(40,31,'3',K);strokes(37,42,8,5,M)
 path(RD,38,17,40,28,44,17)
 box(22,22,102,2,A)
})
pen(31,'cloth@0.7 glass@4.05',(t,s)=>{
 planks(0,0,150,114,umber)
 oval(62,70,46,24,I);oval(62,67,46,23,LT);oval(62,65,41,19,SB)
 oval(62,65,39,18,IV);oval(62,64,36,15,0xe9c594)
 oval(43,64,11,8,SB);oval(39,63,2,2,I)
 line(49,64,91,63,IV)
 for(let j=0;j<6;j++){let a=54+j*5;line(a-2,58,a+2,63,L);line(a+2,63,a,69,IV)}
 box(0,19,150,16,EB);box(0,20,150,5,G)
 for(let j=0;j<21;j++){
  let a=111+ri(-15,11),b=ri(25,30)
  line(a,b,a+ri(4,13),b+R(sin(t*PI+j)*4)+ri(1,8),pick([SL,C,ash,LT]))
 }
})
pen(32,'cloth@1 bird@3',(t,s)=>{
 stripeWall(SB,NV)
 cylinder(72,62,38,39,BR,I,6)
 for(let i=0;i<12;i++){
  let a=42+ri(3,58),b=ri(13,48),x=R(a+2*sin(t*PI/3+i*.22))
  line(70,69,x,b,teal)
  poly(0x628a44,x+1,b+6,x-5,b+15,x-13,b+11,x-3,b+10)
  for(let j=0;j<6;j++)oval(x+4*sin(j),b+4*cos(j),3,3,i%2?A:L)
  oval(x,b,3,3,RU)
 }
 poly(P,20,59,42,66,84,57,126,69,108,106,27,101)
 box(44,68,56,15,EB);type(48,69,'今日有雪',IV)
 for(let j of [36,70,94])strokes(j,86,j===36?30:18,4,BR,3)
 line(69,87,68,101,K);line(93,87,92,101,K)
})
pen(33,'wood@1.46 wood@3.1',(t,s)=>{
 desk(M)
 panel(11,11,127,92,I,G,EB,D)
 box(15,15,119,84,RU);box(19,17,111,80,I)
 for(let j=0;j<7;j++){
  let x=26+j*16
  box(x-1,17,3,78,G)
  let y=R(4*sin(t*PI/3)*Number(j===3))
  for(let k=0;k<(j===6?3:7);k++){
   let a=k<2?25+k*8:89-(k-2)*8
   if(k===0)a+=y
   oval(x,a,7,4,EB);oval(x,a-1,7,3,j%2?F:RU);box(x-4,a-3,5,1,A)
  }
 }
 box(13,40,119,8,D);box(13,41,119,5,BR);box(14,41,119,1,A)
 for(let i of [34,82,114])oval(i,43,1,1,IV)
})
pen(34,'wood@1.24 bell@3.67',(t,s)=>{
 stripeWall(0x4a2539,0x702e37)
 const a=R(2*sin(t*PI/3))
 cable(73,2,25+a,30,4,I);cable(73,2,120+a,30,4,I)
 rim(9+a,27,131,59,5,EB);panel(14+a,32,121,49,G,BR,0x8b332e,K)
 box(20+a,39,108,34,BR)
 for(let [j,ch] of [...'白术丹参'].entries()){
  const u=glyph(ch)
  for(let i=0;i<u.pts.length;i+=2)p(114-22*j+a-u.pts[i],50+u.pts[i+1],L)
 }
 for(let x of [21,127])for(let y of [36,76])bolt(x+a,y)
 glow(60,33,88,56,OR,.23)
})
pen(35,'cloth@0.5 cloth@4.8',(t,s)=>{
 stripeWall(0x4c2938,I,12);box(0,15,150,4,D);box(0,15,150,1,G)
 for(let j=0;j<3;j++){
  let x=26+j*49+R(1.9*sin(t*PI/3+j)),y=34+13*(j%2)
  paper(x-19,y,37,47,[G,P,0xdd9a67][j])
  poly(F,x-18,y,x,y+17,x+17,y);path(K,x-18,y,x,y+17,x+17,y)
  line(x,16,x,y+46,BR);box(x-20,y+19,39,2,RD)
  for(let k=0;k<=j;k++){oval(x-1+3*k,y+19,3,4,BR);box(x-1+3*k,y+17,1,4,OR)}
  cord(x,y+19,x+10,y+18,6,RD)
  box(x-15,y+31,30,10,L)
  if(j===1)micro(x-10,y+33,'100.2',K);else strokes(x-10,y+34,19,2,M)
  tack(x,16)
 }
})
