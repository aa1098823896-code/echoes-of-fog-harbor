// 石桥。明信片的背角会被风翻开，邮车反复绕过同一扇亮窗。
function postage(x,y){
 box(x,y,26,32,IV)
 for(let j=2;j<32;j+=3)for(let i of [0,25])p(x+i,y+j,SB)
 for(let i=2;i<26;i+=3)for(let j of [0,31])p(x+i,y+j,SB)
 box(x+2,y+2,22,28,SB);box(x+4,y+4,18,18,C)
 poly(IV,x+7,y+18,x+15,y+6,x+15,y+18)
 line(x+6,y+19,x+20,y+19,IV);line(x+10,y+20,x+17,y+20,B)
 micro(x+5,y+24,'08',IV)
}
pen(84,'cloth@0.8 turn@4.9',(t,s)=>{
 desk();scraps(-23,48,88,73,5);postage(108,-8)
 paper(19,16,111,82,L)
 for(let j=0;j<5;j++){box(26+9*j,23,8,9,RU);box(27+9*j,24,6,7,L)}
 postage(97,21)
 type(29,41,'海',SB);type(51,46,'。',SB)
 for(let i=0;i<3;i++)box(28,61+i*9,67,1,G)
 for(let a=0;a<360;a+=3)p(91+19*cos(a*PI/180),37+19*sin(a*PI/180),V)
 micro(79,34,'07 20',V);box(78,32,26,1,K);box(78,41,26,1,K)
 const w=R(12+38*(ramp(t,.2,1.8)-ramp(t,4.2,5.8)))
 poly(P,130-w,97,129,98-w,129,97)
 if(w>36)micro(99,88,'104.8',K)
 poly(F,130-w,97,127,96-w,124-w,92-w)
 poly(IV,130-w,97,129,98-w,130-w,98-w)
 line(130-w,97,129,98-w,G)
})
pen(85,'metal@0.67 knock@3.3',(t,s)=>{
 stripeWall(BR,M)
 for(let j=0;j<4;j++)for(let i=0;i<3;i++){
  let x=8+i*45,y=1+j*28,v=j*3+i+1,blank=v===8,u=R(3*(ramp(t,.38,.62)-ramp(t,3,3.23)))
  rim(x,y,43,26,2,blank?0x623343:umber)
  if(!blank){oval(x+34,y+11,5,5,G);oval(x+34,y+11,2,2,I);box(x+33,y+11,3,5,I)}
  else {grain(x+26,y+3,14,15,RO,21);oval(x+34,y+11,3,3,K)}
  box(x+5,y+5,18,8,G);micro(x+8,y+7,String(v).padStart(2,'0'),EB)
  box(x+5,y+17,33,4,I);box(x+6,y+21,31,1,G)
  if(blank&&u){box(x+7,y+19,27,u*3,IV);line(x+9,y+21,x+19,y+20+2*u,F);line(x+19,y+20+2*u,x+30,y+21,F)}
 }
})
pen(86,'stamp@1.75 stamp@3.5',(t,s)=>{
 desk(K);paper(55,27,87,88,IV);strokes(73,72,58,4,NV)
 for(let [i,c] of [RD,SB,LT].entries()){
  let x=27+i*46,y=43-(i%2)*15
  oval(x,y+10,22,13,D);cylinder(x,y,20,9,B,ash,12)
  oval(x,y,17,10,I);oval(x,y,16,9,c)
  for(let k=0;k<54;k++)p(x+ri(-11,11),y+ri(-5,4),mix(c,IV,.27))
  if(i===0||i===1){
   let a=i*1.75+1.75,v=R(27*(1-ramp(t,a-.45,a)+ramp(t,a,a+.39)))
   cylinder(x,y-10-v,12,9,BR,K,5);cylinder(x,y-22-v,6,13,umber,P)
   oval(x,y-22-v,9,6,BR);box(x-5,y-25-v,6,2,RO)
  }
 }
 type(71,90,'急',RD);type(102,90,'挂',SB)
})
pen(87,'metal@0.7 tick@1.6',(t,s)=>{
 stripeWall(NV,K);planks(0,85,150,31)
 rim(19,85,112,19,5,0x48576f)
 let offset=R(3*sin(t*PI)*sin(t*PI/6)**2)
 rim(58,13,34,18,3,B);rim(7,8+offset,136,11,4,ash)
 circle(74,60,43,SB,L)
 for(let i=0;i<=50;i++){
  let a=(i-25)*PI/34,len=i%5?2:5
  line(74+36*sin(a),60-36*cos(a),74+(36-len)*sin(a),60-(36-len)*cos(a),K)
  if(i%10===0)micro(72+R(26*sin(a)),58-R(26*cos(a)),i/10,K)
 }
 let a=(.43+.06*sin(t*PI)+.02*cos(t*TAU*2))
 poly(RD,71,61,74+R(32*sin(a)),60-R(32*cos(a)),78,62)
 bolt(74,60,RU);micro(70,78,'KG',K)
 oval(117,43,4,6,EB);oval(117,42,3,5,IV);line(116,39,116,42,WH)
})
pen(88,'wood@1.32 turn@4.12',(t,s)=>{
 desk(EB)
 for(let j=0;j<2;j++)for(let i=0;i<3;i++){
  let shift=R((1-ramp(t,.13,1.48)+ramp(t,4,5.87))*8)
  let x=12+i*42+shift*(i-1),y=16+j*42+(j?1:-1)*shift*(i%2?1:.4)
  paper(x,y,41,41,P)
  for(let k=0;k<41;k++){
   const a=k+42*i
   for(let n=0;n<2;n++){
    let v=R(57-38*Math.exp(-(((a-27-n*47)/21)**2))-12*abs(sin(a*.19+n*2))+14*n)-j*42
    if(v<=40)box(x+k,y+max(1,v),1,min(40,41-v),n?0x71504c:0xb17455)
   }
   if(j){box(x+k,y+19,1,21,P);if(a%17<8)box(x+k,y+23+a%5,1,1,F)}
  }
  if(i===2&&j===0){box(x+20,y+5,15,16,RD);type(x+22,y+7,'茶',L)}
  if(j&&i===1){line(x+5,y+27,x+31,y+27,K);line(x+8,y+28,x+28,y+28,K);line(x+19,y+27,x+19,y+17,K)}
  for(let b=0;b<2;b++)box(x+8+b,y,1,40,b?mahog:IV)
 }
})
pen(89,'cloth@0.45 cloth@3.51',(t,s)=>{
 stripeWall(NV,I)
 poly(K,32,-4,117,-4,126,22,140,84,129,106,82,116,8,110,17,77)
 for(let i=13;i<133;i++){
  let x=i,v=R(2+29*Math.exp(-(((i-20)/15)**2))+18*Math.exp(-(((i-123)/11)**2)))
  box(x,v,1,106-v,mix(umber,P,.37+.12*sin(i*.31)+.09*cos(i*.11)))
 }
 for(let n=0;n<48;n++){let edge=R(max(0,18-n*2));line(ri(14,18)+edge,12+n*2,ri(126,132)-edge,12+n*2,mix(BR,G,.52))}
 dirt(21,16,105,85,EB,570)
 rim(37,32,73,57,7,0x2e4871,LT)
 for(let j=40;j<108;j+=5)for(let y of [35,85])box(j,y,3,1,LT)
 for(let j=40;j<85;j+=4)for(let x of [40,106])box(x,j,1,2,IV)
 poly(IV,57,48,73,40,89,48,89,65,73,79,57,65)
 poly(SB,60,50,73,43,86,50,86,63,73,74,60,63)
 type(67,51,'港',IV)
 cord(108,84,122+R(4*sin(t*PI/3)),102,9,L)
})
function yarn(x,y,r,c){
 oval(x+1,y+3,r+1,r+1,I);oval(x,y,r,r,mix(c,I,.39))
 for(let k=0;k<3;k++)for(let j=-r;j<r;j+=2){
  let b=R(sqrt(r*r-j*j)),a=k*PI*.34
  let u=x+j*cos(a),v=y+j*sin(a),l=R((.48+.22*k)*b)
  line(u+l*sin(a),v-l*cos(a),u-l*sin(a),v+l*cos(a),mix(c,j>=0?K:IV,.14+.21*rng()))
 }
}
pen(90,'cloth@1.5 glass@4.8',(t,s)=>{
 desk()
 poly(I,15,19,125,7,137,48,123,54,137,64,131,92,37,108,13,77)
 poly(0x1c4173,16,19,124,8,135,46,120,52,133,65,129,90,39,106,14,76)
 poly(0x2377a7,19,21,122,11,131,44,116,51,129,66,126,87,40,102,17,76)
 poly(C,19,58,58,17,82,16,24,81);poly(C,89,18,96,18,31,89,28,85)
 path(ICE,20,21,121,11,131,45,116,51,129,66);path(IV,20,74,41,101,107,90)
 for(let i=0;i<14;i++){
  let h=R(3*sin(t*PI+i*.28))
  cord(115,51+i%4,129+i,36+i*2+h,6, i%3?LT:C)
 }
 cord(118,51,85,91,-13,LT)
 glow(62+R(31*sin(t*PI/3)),49,36,62,LT,.4)
})
pen(91,'tick@0.5 tick@1.5 tick@2.5 tick@3.5 tick@4.5 tick@5.5',(t,s)=>{
 stripeWall(BR,K)
 for(let x of [4,132])rim(x,-1,14,115,2,umber)
 rim(14,10,122,12,3,G)
 for(let j=0;j<21;j++){
  let x=23+j*5,y=R(35-14*(.5+.5*cos(t*PI+(j-10)*.57))*Math.exp(-(((j-10)/6)**2)))
  box(x,2,1,101,j%3?P:RO)
  box(x-1,y,3,29,NV);box(x,y,1,28,LT);oval(x,y,1,2,SL)
  box(x-1,y-1,2,2,IV)
 }
 rim(10,54,130,11,2,BR)
 for(let j=0;j<14;j++)for(let k=0;k<33;k++){
  let x=24+3*k,y=62+3*j
  box(x,y,3,3,j%5===0?G:SB);box(x+(j%2),y,2,1,j%5===0?L:C)
 }
 box(60,75,26,21,RD)
 for(let x=61;x<85;x+=4)for(let y of [76,94])box(x,y,2,1,IV)
 for(let y=77;y<94;y+=4)for(let x of [61,84])box(x,y,1,2,IV)
 rim(11,104,128,9,3,umber)
})
pen(92,'cloth@0.45 turn@2.98',(t,s)=>{
 desk(mahog)
 oval(74,60,66,43,umber);oval(74,54,64,38,I)
 yarn(39,46,23,SB);yarn(103,52,29,RU);yarn(68,33,24,rose);yarn(55,65,21,G)
 for(let i=0;i<7;i++)cord(11+i*2,59+i*5,137-i*2,59+i*5,i<4?8:12,i%2?umber:G,5)
 let y=R(44+sin(t*PI/3)*2)
 paper(39,y,78,25,IV);type(47,y+6,'晚饭在锅里',K)
 for(let i=0;i<3;i++)cord(31,32+i*2,47,79+i,4,SB)
 cord(114,y-2,150,82,18,RO,2)
})
pen(93,'motor@0.4 brake@4.2',(t,s)=>{
 band(0,0,150,114,0x161932,0x754156,NV)
 let x=R(mod(t*60+83,180))
 for(let j=-1;j<2;j++){
  let a=34+j*180-x
  box(a-12,26,133,67,K);box(a-15,24,139,5,BR)
  for(let i=0;i<3;i++){
   let u=a+35*i
   glow(u+13,52,39,39,RO,.34)
   rim(u,35,26,33,1,G)
   box(u+3,38,20,26,i===1?OR:A);box(u+12,38,2,26,EB);box(u+3,48,20,2,EB)
  }
 }
 for(let y of [75,86])box(0,y,150,4,I)
 for(let j=-1;j<=2;j++)for(let a of [6,19])box(R(a+j*180-x),0,7,98,NV)
 for(let i of [0,1,2,3]){
  box(i,5-i,150-2*i,2,B);box(2+i,96+i,150,2,SL)
 }
 for(let x of [0,139])rim(x,-5,11,120,3,B)
 rim(-5,99,161,16,4,mahog)
 poly(0x4b4c65,15,12,26,12,11,31,11,19)
})
pen(94,'motor@0.2 cloth@3.25',(t,s)=>{
 stripeWall(NV,B);rim(-5,67,163,57,5,0x61436b)
 for(let y=72;y<114;y+=8)box(0,y,150,1,M)
 let y=29+R(2*sin(2*t*PI/3))
 for(let j=0;j<20;j++)oval(64,y+29-j,53,22,j<8?SL:LT)
 for(let j=0;j<7;j++)line(94,y-6+j,101,y+37+j,j%3===0?LT:SB)
 paper(77,y+5,59,42,L)
 for(let i=0;i<5;i++){path(i%2?G:F,79,y+10+i*7,92,y+17+i*6,114,y+10+i*7,134,y+11+i*6)}
 poly(C,130,y+6,136,y+6,136,y+46,108,y+46,123,y+35,121,y+30)
 path(RD,82,y+33,97,y+24,94,y+17,107,y+10,116,y+18)
 tack(116,y+18,RD)
 poly(IV,77,y+29,93,y+47,77,y+47)
 poly(ash,77,y+29,93,y+47,93,y+29)
 poly(LT,40,y-7,91,y-12,68,y+30,81,y+43,29,y+43)
 line(68,y+28,90,y-10,IV)
})
pen(95,'metal@0.15 tick@3.28',(t,s)=>{
 planks(0,0,150,114,0x703544,19)
 for(let x of [28,105]){
  rim(x,-12,17,67,5,B);bolt(x+8,33)
 }
 cable(20,2,77,54,8,SL);cable(75,53,126,-6,12,SL)
 for(let i=0;i<5;i++)oval(74,65-i,38,36,i<3?I:SL)
 circle(74,56,33,ash,B)
 circle(74,56,25,SL,ash)
 type(59,46,'夜邮',B,3);micro(64,63,'42',NV)
 box(84,32,4,2,B);p(84,32,IV);p(85,33,D)
 path(SL,86,34,89,39,87,44)
 glow(77+R(18*sin(t*PI/3)),32,24,14,IV,.49)
})

