// 9 月 3 日。灯脚有一道被指腹磨亮的刻度。
pen(0,'cloth@2.1 tick@4.5',(t,s)=>{
 stripeWall(0x3b3452,0x24253b)
 panel(103,-8,54,82,I,G,V,D);band(106,0,44,69,SB,0xb07a8d,mix(0x7b5776,SK,s.L.day))
 box(106,46,45,22,B)
 for(let i=0;i<18;i++)box(ri(107,148),ri(49,65),2,3,pick([SB,A,NV]))
 for(let x of [116,143])box(x,0,3,69,EB)
 box(105,28,45,3,EB)
 for(let i=0;i<3;i++){
  const x=R(91+i*6+2*sin(t*PI/3+i*.16))
  poly(i%2?0x824258:0xbb5b55,x,0,x+7,0,x+5,62,x,68,x-3,36)
  line(x+1,0,x+2,62,SK)
 }
 planks(0,85,150,30,0x703342,14)
 oval(55,94,36,7,EB)
 rim(14,74,23,13,2,RD);box(16,77,19,7,P)
 oval(59,90,26,6,I);oval(59,88,24,6,RU);oval(59,86,22,5,A);oval(59,86,18,4,BR)
 box(53,26,11,60,I);box(55,26,5,60,G);box(56,26,1,60,L)
 for(let j of [64,69,83])oval(58,j,6,2,G)
 box(40,90,34,9,I);box(41,91,32,7,G);micro(49,92,'92.1',K)
 let x=R(81+1.8*sin(t*TAU/3))
 line(81,44,x,72,K);for(let i=52;i<72;i+=4)oval(R(lerp(81,x,(i-44)/28)),i,1,1,L)
 oval(x,74,2,4,BR);p(x-1,73,IV)
 poly(I,17,57,34,11,80,11,99,57)
 poly(RO,20,56,35,13,79,13,96,56)
 oval(57,14,23,4,BR);oval(57,14,19,2,A)
 for(let i=0;i<13;i++){
  let u=i/12
  let a=34+u*45,b=19+u*77
  poly(mix(RU,L,.14+.48*sin(u*PI)),a,15,a+3,15,b+4,54,b,54)
  line(a,16,b,54,i===11?K:(i%3?0xf68b4b:0xffb85d))
 }
 oval(58,55,40,5,RU);oval(58,55,38,4,A);oval(56,55,16,4,WH)
 oval(57,10,4,3,I);p(56,9,P)
 glow(59,54,82,75,OR,.47+sin(t*PI)*.013)
 glow(55,56,35,27,WH,.76)
 for(let j=0;j<9;j++)p(ri(5,126),ri(54,82)-R(2*sin(t*PI/3+j)),A)
 poly(D,101,88,118,76,150,70,150,114,76,114)
 poly(NV,104,88,126,75,150,71,150,114,86,114)
 poly(B,106,88,125,77,150,73,138,80,132,93,112,99,88,112)
 path(LT,91,108,115,95,132,92)
 path(0x9c8691,104,87,121,85,140,76)


})
pen(1,'cloth@1.9 bird@4',(t,s)=>{
 bay(s,t,76)
 for(let [x,y,w,h] of [[-7,29,41,42],[13,53,53,45],[122,39,45,48]]){
  band(x,y,w,h,grape,NV)
  box(x-1,y-2,w+2,3,F)
  for(let u=x+5;u<x+w-7;u+=11)for(let b=y+6;b<y+h-7;b+=14){
   box(u,b,6,9,NV);box(u,b,5,6,pick([K,F,A,SB]));box(u+2,b,1,7,V)
  }
 }
 box(45,62,104,52,K);box(47,64,103,50,BR)
 for(let x of [49,78,107,136]){
  box(x,68,24,42,EB);box(x+1,69,21,28,B)
  for(let v=0;v<4;v++){box(x+3,70+v*6,17,3,v%2?SL:F);box(x+3,73+v*6,17,2,BR)}
 }
 for(let x of [50,131]){
  box(x,15,3,53,I);box(x,16,1,48,G);box(x-3,18,10,3,K);box(x-2,18,7,1,P)
 }
 cord(51,19,131,19,6,I)
 let k=ramp(t,1,2.2)-ramp(t,2.5,3.4)+ramp(t,4.25,4.96)-ramp(t,5.17,5.86)
 let u=102+R(2*sin(t*PI)),v=R(42-4*k)
 oval(u,v,6,6,I);oval(u+4,v+2,3,4,F);box(u+1,v-1,5,2,EB)
 box(u+1,v+5,2,4,P)
 poly(I,u-7,61,u-5,v+7,u+3,v+6,u+7,61)
 poly(C,u-5,60,u-4,v+8,u+1,v+7,u+5,60)
 let w=R(100+17*k),h=R(50-29*k)
 const drop=R(28*(ramp(t,2.48,3.32)-ramp(t,4.16,4.98)))
 for(let i of [58,77,114]){
  let y=R(19+6*sin((i-48)*PI/80))+(i===114?drop:0),b=R(3*sin(t*TAU/3+i)),c=i===58?ICE:i===77?G:RD
  poly(c,i,y,i+11,y,i+13+b,y+17,i+b,y+18);box(i,y,2,2,EB)
  line(i+2,y+2,i+2+b,y+15,mix(c,V,.23));line(i+4,y+17,i+11+b,y+17,L)
  if(i!==114||drop===0)box(i+1,y-2,1,4,OR)
 }
 path(I,u+2,v+8,u+10,v+6-k*11,w,h);path(LT,u+2,v+7,u+9,v+5-k*11,w,h)
 oval(w,h,2,2,P)
 for(let i=43;i<148;i+=11)box(i,54,2,11,NV)
 box(41,52,109,2,I);box(41,52,109,1,F);box(40,61,110,4,I);box(40,61,110,1,L)
 gull(123-9*t,7+R(3*sin(t*PI/3)),t,-1)
 box(0,109,150,6,I);box(0,0,7,114,V);box(145,0,5,114,V)
})
pen(2,'turn@1.5 tick@3.26',(t,s)=>{
 band(0,0,150,114,B,SB,NV)
 band(0,3,141,111,0x95939e,0x84919d,0x64697e)
 for(let x of [8,129,130])box(x,0,1,114,LT)
 box(0,14,139,5,I);box(0,18,139,1,SK)
 grain(0,0,150,114,D,95)
 paper(16,26,50,46,L);box(19,30,44,2,RD);type(20,35,'两人份',BR)
 oval(31,58,10,7,M);oval(31,57,9,5,IV)
 for(let k=0;k<2;k++){oval(28+k*6,57,3,3,P);oval(28+k*6,57,2,2,OR)}
 strokes(44,52,17,4,BR,3)
 paper(62,24,52,46,0xe8d9b2);type(67,30,'鱼汤',I);micro(94,34,'X2',RD)
 for(let i=0;i<2;i++){oval(76+i*22,52,9,5,B);oval(76+i*22,51,8,4,IV);oval(76+i*22,51,6,3,G)}
 strokes(66,59,42,2,BR)
 const y=R(65-3*(ramp(t,1.28,1.72)-ramp(t,1.72,2.68))-sin(t*PI)*.65)
 paper(37,y,74,44,LT);box(40,y+3,68,14,SB);type(42,y+4,'渡船时刻',IV)
 for(let j=0;j<3;j++){micro(43,y+19+j*7,['07:40','13:10','23:20'][j],B);strokes(68,y+20+j*7,33,1,B)}
 for(let [x,y,c] of [[25,26,RD],[81,25,SB],[101,66,RO]])tack(x,y,c)
 rim(117,31,18,66,6,B);rim(121,33,11,60,5,ash)
 box(122,36,2,52,LT);box(131,32,1,57,V)
 for(let j=0;j<6;j++)glaze(123,36+R(mod(t*10+j,52)),IV,.55)

})
// 守塔人房内。橙漆、海事收音机、靠岸信号。
pen(3,'tick@0 tick@1 tick@2 tick@3 tick@4 tick@5',(t,s)=>{
 stripeWall(0x304059,NV,12)
 cable(-7,25,157,11,16,BR);box(2,92,146,7,I)
 box(0,93,150,2,RU)
 for(let x of [6,134]){rim(x,10,9,94,3,G);box(x+1,27,7,7,B);box(x+3,32,1,48,EB)}
 clockface(73,54,48,s.d>=3?1300:s.m,0xf27837,0xffdf9a,t)
 for(let x of [37,109])for(let y of [18,90])bolt(x,y,RO)
 micro(64,70,'G 716',M)
 line(37,43,61,16,0xf2dbad)
 for(let k=0;k<4;k++)line(41+k,45,65+k,17,0xffe6aa)
 glow(45,33,36,37,WH,.34)
 for(let i=0;i<6;i++)box(18+i*17,106,14,6,EB)
})
pen(4,'motor@0.5 metal@1.44 glass@3.15',(t,s)=>{
 stripeWall(0x2e3650,I);planks(0,90,150,24)
 cable(4,12,113,35,34,V)
 rim(7,24,137,74,8,BR);rim(12,29,126,64,4,0xab6841)
 rim(16,34,117,24,3,K)
 box(20,37,109,16,0x24182b)
 for(let j=0;j<36;j++)box(21+j*3,38,1,j%5?3:7,A)
 micro(24,46,'75  88  96  102  108  115',P)
 box(67,37,1,15,RD);glow(68,44,35,18,OR,.31+.07*sin(t*TAU))
 for(let i=0;i<13;i++)box(18+i*4,64,2,22,I)
 for(let j=0;j<4;j++)box(17,67+j*5,51,1,G)
 for(let x of [85,117]){
  circle(x,76,12,ash,K)
  for(let j=0;j<4;j++)box(x-5,72+j*3,11,1,M)
 }
 line(85,76,79,82,A);line(117,76,120,68,L)
 type(74,10,'音量',P)
 for(let j=0;j<7;j++)box(71+3*j,62,1,2,P)
 line(22,24,65,-5,C);line(23,25,66,-4,I)
 p(127,61,RD)

})
pen(5,'wave@1.25 bell@4.9',(t,s)=>{
 bay(s,t,56);shadeBox(0,0,150,114,0x09132f,.5)
 let x=R(35-10*cos(t*PI/3)),y=R(89+2*sin(t*TAU/3))
 let flash=t>2.5&&t<2.87||t>3.35&&t<3.5
 boat(x,y,RD,flash);boat(149-x,y-18,SB,t>3&&t<3.23||t>3.79&&t<4.15)
 if(flash)for(let j=0;j<3;j++)box(x-4+j,y+4+j*3,ri(3,8),1,A)
 box(0,0,150,4,EB);box(0,105,150,9,D);box(0,105,150,1,SL)
 for(let u of [12,135]){box(u,0,5,110,I);box(u+1,0,1,106,M)}
 for(let j=0;j<4;j++)line(16,33+j*5,49,5+j*5,mix(NV,SB,.54))
})

// 检票钳与逆水的船。
pen(6,'metal@1.4 cloth@3.15',(t,s)=>{
 desk(0x633338)
 ticket(15,19,44,78,0x8ebed3,18);type(19,40,'单程',NV)
 for(let j=0;j<4;j++)oval(24,57+j*7,2,2,I)
 // 旧压钳的青铜牙口、弹簧和两根缠在活动铆钉上的头发。
 poly(I,41,26,67,19,83,41,142,67,137,83,73,60,58,60,38,41)
 poly(0xc89455,42,27,65,21,80,41,73,54,50,49)
 poly(EB,40,28,54,32,69,44,60,49,45,40)
 poly(G,70,44,136,67,134,76,72,56)
 poly(I,40,49,50,47,76,57,133,97,127,105,56,75,34,59)
 poly(F,41,50,51,49,74,59,130,98,126,102,55,72,37,59)
 poly(0xb94631,89,77,97,78,131,95,127,105,83,84)
 poly(RD,93,49,141,65,137,83,90,62)
 line(94,52,137,66,RO);line(90,77,125,95,OR)
 for(let i=0;i<6;i++){let x=80+i*2;line(x,59+i*.4,x-3,63+i*.95,ash)}
 circle(68,52,10,0xe8ab61,BR);bolt(68,52,ash)
 box(47,40,11,9,I);box(49,43,2,6,SL);box(54,43,2,6,SL);box(44,49,14,2,L)
 cord(51,48,90,14,-5,D)
 const dy=R(3*sin(t*TAU/3))
 cord(90,14,120,18+dy,-7,D);cord(52,48,34,78-dy,5,K)
 spark(68,43,1+R(1+sin(t*TAU/3)))
})
pen(7,'wave@0.18 wood@3.5',(t,s)=>{
 bay(s,t,48)
 const x=R(53-18*cos(t*PI/3)),y=R(77+2*sin(t*PI))
 poly(I,x-34,y-6,x+31,y-6,x+25,y+6,x-25,y+6)
 poly(RU,x-31,y-4,x+27,y-4,x+24,y+1,x-26,y+1)
 box(x-19,y-23,36,18,V);box(x-18,y-21,34,15,IV)
 for(let i=0;i<4;i++)box(x-15+i*8,y-19,6,9,B)
 box(x-23,y-25,43,4,RD);box(x-13,y-31,6,6,V);box(x-14,y-33,8,3,G)
 for(let i=0;i<2;i++)circle(x-18+i*26,y-4,5,OR,B)
 for(let i=0;i<10;i++)box(x-36+R(mod(41*i+t*12,72)),y+7+i%4,ri(2,7),1,ICE)
 planks(103,86,53,30,BR,9)
 for(let i of [106,142])cylinder(i,70,5,41,BR,P)
 const a=R(127+sin(t*PI)*4)
 oval(a,55,5,6,I);box(a-5,54,4,5,P);box(a-9,50,16,3,OR)
 poly(NV,a-6,62,a+4,59,132,77,122,77)
 path(I,126,74,120,80,115,87,121,87);path(I,129,74,135,78,136,87,141,87)
 path(LT,a,62,119,68,110,65)
 cord(x+24,y-6,119,62,1+3*sin(t*PI),I,2);cord(x+24,y-6,119,62,1+3*sin(t*PI),L)
 box(108,64,5,3,SK)
})
pen(8,'metal@2.84 wave@4.25',(t,s)=>{
 stripeWall(0x405269,B,13);panel(17,5,117,123,I,IV,0x2c587a,NV)
 rim(21,10,109,110,8,0x386788,LT)
 for(let i=0;i<4;i++)bolt(29+i%2*92,21+floor(i/2)*81,ash)
 panel(36,19,78,15,D,0x385174,V,C);box(38,21,73,8,I)
 box(35,17,79,6,D);box(36,18,77,3,SB);box(38,18,72,1,LT)
 grain(29,40,90,58,I,149,6)
 grain(32,42,83,55,LT,125,3)
 let y=R(2*sin(t*PI/3))
 box(49,24,46,7+y,L);box(50,25,40,1,RD)
 for(let [q,c] of [[1,NV],[0,ash]]){
  path(c,42,50+q,99,46+q,101,82+q,45,86+q,42,49+q)
  path(c,42,50+q,74,68+q,99,46+q)
  line(45,85+q,64,64+q,c);line(101,81+q,82,61+q,c)
 }
 for(let i of [1,7,11,32,44])p(46+i,86-R(i*.08),IV)
 circle(117,75,6,ash,I);box(116,76,2,4,I)
 let u=R(49+43*ramp(t,1,3.3));if(t>1&&t<3.2)spark(u,85-R((u-45)*.075),1)
 for(let i=0;i<5;i++)box(26+i*2,42+3*i,ri(1,4),2,G)
})
// 那个常被拿走的「人」字刻反了，纸上才是正的。
pen(9,'print@1.75 metal@4.1',(t,s)=>{
 desk(BR)
 const glyphs='港航汐讯雨船晚报今晚留灯平潮旧路有客渡口'
 let n=0
 for(let j=0;j<4;j++)for(let i=0;i<5;i++){
  const x=9+27*i,y=7+26*j,star=j===3&&i===2
  let c=star?G:pick([SL,B,ash,0x655566])
  if(star)c=mix(c,P,.28*(1+sin(t*PI/3)))
  box(x-1,y-1,26,25,D)
  panel(x,y,24,24,I,ash,mix(c,I,.48),NV);box(x+2,y+2,19,16,c)
  const ch=glyph(star?'人':glyphs[n++])
  for(let i=0;i<ch.pts.length;i+=2){
   p(x+17-ch.pts[i],y+15-ch.pts[i+1],I)
   p(x+17-ch.pts[i],y+14-ch.pts[i+1],L)
  }
  box(x+3,y+19,4,2,B);box(x+15,y+19,5,1,star?P:SL)
  if(star){line(x+2,y+17,x+10,y+17,IV);p(x+6,y+9,c)}
 }
 glow(76,92,28,21,OR,.22)
})
pen(10,'wave@0.4 glass@3.17',(t,s)=>{
 bay(s,t,96)
 for(let i=0;i<3;i++){
  let x=i*74-6
  box(x,0,8,114,I);box(x+1,0,3,114,BR);box(x+4,0,1,114,G)
 }
 box(0,49,150,6,K);box(0,53,150,2,P)
 for(let j=0;j<64;j++){
  let x=ri(2,144),y=ri(2,99);box(x,y,1,2,LT);p(x+1,y+2,NV)
 }
 // 半开的窗扇；苍蝇在右框上清理前脚。
 poly(V,0,3,94,16,94,23,0,16);poly(M,0,4,94,17,90,19,0,9)
 box(85,17,10,90,K);box(86,17,3,90,BR);box(89,18,1,89,P)
 poly(EB,0,104,94,87,94,96,0,114);line(0,104,94,87,G)
 for(let j=0;j<4;j++)line(13+j*7,58,45+j*7,21,mix(IV,C,.54))
 const k=R(1+sin(t*TAU*3))
 for(let d of [-1,1]){
  path(D,85,51,85+d*4,48-k,86+d*2,45+k)
  path(D,85,54,85+d*7,54,86+d*8,52)
  path(D,85,57,85+d*8,61,86+d*8,66)
 }
 oval(85,57,3,5,I);oval(85,51,3,3,D)
 for(let d of [-1,1]){
  oval(85+d*2,50,1,1,RD)
  poly(B,85,55,85+d*4,55,85+d*(6+k),64,85+d*4,64)
  line(85+d,56,85+d*(6+k),64,LT)
 }
})
pen(11,'glass@1 pour@4.1',(t,s)=>{
 desk(mahog)
 paper(10,8,89,58,0xcc9973);type(20,11,'晚报',K)
 strokes(15,28,68,8,V)
 for(let [x,y,c] of [[35,64,NV],[113,63,SB],[73,88,RD]]){
  oval(x+3,y+5,24,6,D)
  rim(x-20,y-35,41,38,6,mix(c,I,.4),c)
  cylinder(x,y-39,15,7,c,I,5)
  oval(x,y-38,13,3,mix(c,I,.42));box(x-11,y-40,9,1,P)
  for(let j=0;j<3;j++)line(x-14,y-36+j*2,x+14,y-38+j*2,mix(c,L,.42))
  box(x-18,y-23,36,14,P);box(x-17,y-21,34,10,c);micro(x-7,y-18,'INK',IV)
  box(x-15,y-28,2,8,ash);p(x+8,y-27,P)
 }
 const h=R(ramp(mod(t,3),.2,2.9)*27)
 box(78,54,4,h,RD);box(79,54,1,h,RO);oval(80,55+h,2,2,0xc52225);p(79,55+h,P)
 cylinder(114,87,19,11,K,RD,5);oval(114,87,16,4,BR);box(106,85,15,1,RO)
 cord(74,54,119,62,4,RD,2)
 for(let j=0;j<7;j++)oval(ri(43,86),ri(98,110),ri(1,3),1,RD)
})
