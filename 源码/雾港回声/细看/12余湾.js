// 余湾。一个生日，一次开饭。两把留在电话机旁的木椅。
pen(132,'wave@0.1 gull@3.4',(t,s)=>{
 bay(s,t,68)
 band(0,86,150,28,LT,ash,0xe8cfae)
 for(let x of [32,101])poly(V,x-2,94,x+5,34,x+14,35,x+9,94)
 const y=x=>R(49+x*.085+sin(.046*x+t*PI/3)*4.5)
 for(let x=0;x<150;x++){
  let v=y(x)
  box(x,v,1,6,I);box(x,v+1,1,4,x%4?G:P);p(x,v+1,L)
  if(x%32===7){
   oval(x,v+3,8,7,K);oval(x,v+2,7,5,umber)
   for(let i=0;i<3;i++)line(x-6+i*4,v+5,x-3+i*4,v-2,P)
   for(let j=0;j<7;j++)line(x+1,v+7,x-11+j+R(sin(t*TAU)*3),v+12+j,j%2?G:F)
  }
 }
 birdSalt(t)
})
function birdSalt(t){gull(-21+t*33,17+R(8*sin(t*PI/3)),t,1)}
pen(133,'wave@0.3 cloth@3.1',(t,s)=>{
 bay(s,t,56)
 band(0,64,150,50,0xa7aebe,IV,L)
 for(let x=0;x<150;x++){
  let y=R(13+abs(77-x)*.92+.9*sin(.3*x)+ri(0,2))
  box(x,y,1,98-y,x<61?ash:x<83?LT:IV)
  box(x,y,1,3,WH)
 }
 dirt(52,32,56,55,LT,222);grain(10,85,128,13,F,99)
 oval(75,74,25,22,SL);oval(76,76,21,21,B);oval(80,78,17,16,NV)
 let q=ramp(t,.25,2)-ramp(t,3.4,5.83)
 oval(84,78,3+R(7*q),3+R(6*q),mix(B,WH,q))
 glow(84,78,52,47,OR,q*.51);glow(85,78,26,27,WH,q*.73)
 for(let i=0;i<5;i++)spark(ri(58,93),ri(26,54),R(1.5+1.3*cos(t*PI+i)),WH)
})
function straw(x,y,r,color){
 oval(x,y+2,r,R(r*.43),K)
 oval(x,y,r,R(r*.43),color)
 for(let j=0;j<r-2;j+=3){
  for(let a=0;a<46;a++){
   let b=a*TAU/46
   p(x+j*cos(b),y+j*.41*sin(b),umber)
  }
 }
 let w=R(r*.56)
 for(let i=0;i<w;i++)oval(x,y-i,w,7,i===0?K:i<w*.39?RD:color)
 oval(x,y-w,w,7,mix(color,L,.34))
 for(let j=0;j<3;j++)line(x-w+4,y-w+3+j,x-5,y-w+3+j,mix(color,umber,.2))
}
pen(134,'cloth@1.12 pour@4.8',(t,s)=>{
 bay(s,t,52)
 for(let i=0;i<12;i++)cord(4+i,57+4*i,146-i,57+4*i,13,i%2?umber:G,5)
 for(let i=0;i<11;i++)line(15+i*12,56,23+i*10,112,BR)
 oval(74,59,72,22,G);oval(74,59,68,20,mahog)
 straw(47,57,38,0xb16a3b);straw(103,57,30,A)
 pourDrop(37,72,102,t,3,.08,LT)
 glow(111,31,58,56,IV,.2+.04*cos(t*PI/3))
})
function waxFlame(x,y,t,h=15){
 let a=R(3*sin(t*TAU)+sin(t*6*PI))
 poly(RO,x-6,y,x+a,y-h,x+6,y)
 oval(x,y-2,6,6,OR);oval(x,y-2,3,6,L);box(x-1,y,2,5,IV)
 glow(x,y-4,27,28,OR,.47+.16*sin(t*PI))
}
pen(135,'wood@0.75 fuse@2.33',(t,s)=>{
 stripeWall(0x5a202a,K,22)
 let w=R(19-11*(ramp(t,.99,2.47)-ramp(t,3.55,5.47)))
 glow(75,49,81,86,RO,.66+.06*sin(t*PI))
 for(let r of [-1,1]){
  let x=75+w*r
  oval(x,37,11,11,EB);oval(x-9*r,38,3,3,EB)
  poly(EB,x-5,45,x+6,45,x+11,74,x-13,74)
  for(let j=0;j<5;j++)line(x,51+j,x-17*r,54+j,EB)
  for(let j of [-1,1])box(x+j*5,72,4,11,EB)
  if(r>0)oval(x+9*r,30,6,5,EB)
 }
 rim(6,84,139,21,4,0x894431)
 rim(23,82,104,21,4,V)
 for(let j=0;j<2;j++){rim(27+85*j,69,11,26,2,BR);bolt(32+86*j,82)}
 if(w>11)line(74,44,74,101,EB)
 cylinder(73,89,11,12,RU,A)
 waxFlame(73,87,t,12)
})
pen(136,'turn@0.55 fuse@4.97',(t,s)=>{
 planks(0,0,150,114,0x763839)
 rim(12,12,125,85,5,M)
 rim(15,44,119,51,4,0xa34b43)
 rim(19,47,111,42,3,F);box(22,50,105,36,P)
 rim(12,11,126,35,3,RD);rim(18,15,114,25,2,0xa93136)
 type(53,21,'十九岁',L,2)
 for(let x of [34,110])spark(x,27,3,A)
 oval(77,72,10,5,F)
 cylinder(75,67,6,5,IV,WH)
 box(74,62,2,6,EB);p(75,62,RU)
 for(let i=0;i<5;i++)oval(ri(30,61),ri(61,80),1,1,IV)
 mist(76,63,t,17,2,WH,.35);glow(74,66,40,29,OR,.22)
})
pen(137,'bubbles@0.8 pour@1.52 pour@4.52',(t,s)=>{
 desk(K);cylinder(74,52,64,20,SL,ash,29)
 oval(74,53,58,25,M)
 for(let i=0;i<100;i++){
  let x=ri(24,124),y=ri(35,70)
  if(((x-74)/55)**2+((y-53)/21)**2<.92)oval(x,y,ri(2,7),ri(2,5),pick([IV,SK,RU,P,rose]))
 }
 cylinder(74,54,22,12,SB,LT,9);oval(74,54,19,7,C)
 oval(74,55,17,6,LT);line(60,55,70,53,WH)
 pourDrop(78,22,55,t,3,.9,IV)
 let q=mod(t+.9,3)
 if(q>2.5){let w=R((q-2.5)*22);oval(78,55,w,R(w*.36),C);oval(78,55,max(0,w-2),R(w*.28),LT)}
})

pen(138,'bubbles@0.3 wave@3.6',(t,s)=>{
 planks(0,0,150,114,mahog,15)
 circle(75,56,51,G,SB)
 for(let j=0;j<10;j++){
  let a=TAU*j/10
  bolt(75+R(49*cos(a)),56+R(49*sin(a)),ash)
 }
 circle(75,56,45,B,0x244475)
 for(let y=0;y<79;y++){
  let w=R(sqrt(40*40-(y-39)**2))
  box(75-w,17+y,2*w,1,mix(C,NV,y/84))
 }
 for(let j=0;j<14;j++){
  let x=ri(45,105),y=R(79-mod(j*4+t*9,54))
  oval(x,y,1,1,C);p(x,y-1,ICE)
 }
 let a=t*TAU/3,x=75+R(20*sin(a)),y=54+R(21*cos(a)),r=cos(a)>0?1:-1
 poly(OR,x-10*r,y,x-18*r,y-8,x-18*r,y+7);oval(x,y,12,7,RU)
 poly(RO,x-6,y-5,x-4,y-11,x+3,y-5)
 oval(x+5*r,y,8,6,OR);oval(x+8*r,y-1,3,3,L);p(x+9*r,y-1,I)
 line(x+2*r,y-2,x+1*r,y+4,IV);line(x-4*r,y-6,x-6*r,y+5,IV)
 glow(57,25,41,31,IV,.21)
})
pen(139,'chalk@1.14 wood@4.1',(t,s)=>{
 desk()
 let t0=R(3*sin(t*PI/3))
 paper(34,11,77,92,IV)
 type(48,20,'今日船饭',K)
 box(42,35,60,1,RD);type(46,41,'粥　两碗',K);type(46,57,'虾　半斤',K)
 type(47,74,'葱',F);type(46,74,'葱',I)
 if(t>.79&&t<5.94)type(63,75,'？',B)
 tack(71,14)
 for(let j=0;j<7;j++)line(77+j+t0,82,136+j+t0,21,j<=1?L:j>5?EB:RO)
 poly(G,77+t0,82,83+t0,84,72+t0,91);box(72+t0,89,3,2,NV)
})
pen(140,'wood@1.3 wood@2.7',(t,s)=>{
 stripeWall(NV,K);deskEdge()
 for(let i=0;i<2;i++){
  let x=43+i*64
  for(let j=0;j<7;j++){
   let a=x-19+j*5+ri(-1,2),y=ri(10,24)
   for(let k=0;k<2;k++){
    let b=j===6?(i?(1-ramp(t,1.91,2.78)):(ramp(t,.58,1.46))):0
    if(t>5.57&&j===6)b=1-b
    let v=y-R(b*77)
    for(let d=0;d<2;d++)line(a+k*3+d,v,x+(j-3)*4+3*k+d,v+57,j%2?G:OR)
    box(a+k*3,v,2,7,i?RD:BR)
   }
  }
  cylinder(x,49,21,44,umber,BR,6)
  for(let j=-19;j<21;j+=5)box(x+j,54,4,37,j<1?G:0xa86233)
  for(let y of [58,82])cord(x-21,y,x+21,y,4,K,4)
  cord(x-19,50,x+19,50,5,P,2)
 }
})
pen(141,'cloth@0.48 fuse@4.22',(t,s)=>{
 band(0,0,150,114,NV,B,V)
 for(let x=0;x<150;x+=34)for(let y=8;y<120;y+=27)circle(x+7,y,9,G,I)
 for(let j=0;j<8;j++)cord(-9,j+5,167,j+69,30,I)
 for(let j=0;j<12;j++)cord(-9,j+4,167,j+68,28,j<2?RO:j>9?BR:RD)
 for(let j=0;j<9;j++)path(j%2===0?P:F,70+j,53,69+j,60,62+j,71)
 let a=R(3*sin(t*PI/3))
 cord(66,68,32,91+a,4,P,3);cord(68,68,98,102-a,9,SK,3)
 oval(31,92+a,4,2,I);oval(97,102-a,3,3,K);p(31,91+a,RU)
 glow(77,54,81,52,RO,.23)
})
pen(142,'wave@0.5 glass@2.5',(t,s)=>{
 bay(s,t,65)
 planks(0,93,150,21,0x764447,10)
 rim(35,5,79,105,4,RD)
 rim(41,10,66,13,2,L);type(62,11,'电话',BR)
 box(40,26,68,79,I)
 rim(45,30,41,71,2,B);box(50,34,31,62,SB)
 rim(54,34,23,25,2,K)
 for(let j=0;j<3;j++)for(let k=0;k<3;k++)box(63+4*j,45+4*k,3,2,ash)
 cable(57,37,54,55,4,RD)
 cord(54,54,73,57,18,I,2)
 let a=R(3*sin(t*PI/3))
 for(let j=0;j<3;j++){
  let x=82+j*10
  poly(0x6389a4,x,29+j*3,x+10,32+j*3,x+10+R(a/2),106+j*2,x,105+j*2)
 }
 poly(C,84,36,93,39,84,66)
 for(let j=0;j<4;j++)path(j===1?RO:BR,81+j,26,81+j,104,117+j+a,112,117+j+a,36,81+j,26)
 for(let k=0;k<2;k++)line(89+k*8,64,98+k*8,46,IV)
 box(111+a,68,4,13,G)
 glow(70,19,48,31,OR,.22)
})
pen(143,'wood@1.9 wave@3.4',(t,s)=>{
 bay(s,t,56);planks(0,84,150,30,mahog)
 for(let j=0;j<2;j++){
  let x=9+j*70
  for(let k of [2,42]){
   rim(x+k,28,7,71,2,umber)
   rim(x+k+7,73,7,36,2,BR)
  }
  rim(x,29,52,21,3,j?0x7e3728:0x9e5837)
  if(j===0){box(x+4,31,41,1,P);micro(x+17,37,'96.2',L)}
  else for(let i=0;i<5;i++)line(x+4+8*i,31,x+7+8*i,ri(22,27),i%2?BR:G)
  poly(umber,x+1,68,x+47,68,x+59,79,x+9,79)
  rim(x+8,77,52,8,2,BR)
  const wind=R((1+sin(t*PI/3))*1.42)
  poly(ash,x+5,66,x+44,66,x+52,76,x+12,76)
  poly(LT,x+6,65-wind,x+44,65,x+52,74,x+12,74)
  for(let b=0;b<3;b++)line(x+12,67+b*2,x+30,67+b*2,SL)
  box(x+34,67,9,6,B)
 }
 for(let q of [0,136])box(q,0,9,87,EB)
 box(0,7,150,4,BR)
})

