// 中台。玻璃、黄铜和嘴边停了一下的逗号。
pen(120,'step@0.42 step@1.11 knock@3.47',(t,s)=>{
 stripeWall(0x6a3532,umber,16)
 let c=sin(t*PI/3)**4
 for(let y=0;y<114;y++){
  let gap=R(62-5*c*sin(y*PI/114)),h=R(14+8*c)
  box(gap-12,y,12,1,G);box(gap-10,y,8,1,BR);box(gap-2,y,2,1,P)
  box(gap,y,h,1,I);box(gap+3,y,h-3,1,RO);box(gap+5,y,h-5,1,L)
  box(gap+h,y,20,1,mahog);box(gap+h+3,y,1,1,G)
  const foot=mod(t*75-y*.11,99)
  if(y>46)for(let i=0;i<h;i++)if(Math.abs(foot-i-30)<9||Math.abs(foot-i-50)<8)p(gap+i,y,V)
 }
 rim(18,6,29,96,6,umber);circle(32,44,12,G,BR);rim(-5,35,43,13,5,G)
 circle(31,74,10,BR,G);oval(31,72,2,2,EB);box(30,72,3,6,I)
 for(let j=0;j<3;j++)box(110+5*j,0,2,114,BR)
 glow(78,40,46,94,A,.42+c*.2)
})
pen(121,'wood@0.68 coin@2.37',(t,s)=>{
 stripeWall(NV,K);planks(0,54,150,60,0x6a3130,12)
 for(let i=0;i<2;i++){
  let x=7+102*i
  for(let j=0;j<2;j++){
   let a=x+15-j*11,v=55+29*j
   rim(a,-19,17,v+19,2,0x5b2e32)
   rim(a-1,v-1,19,7,2,I)
   box(a+2,v-1,13,1,F);bolt(a+10,v+2)
  }
 }
 rim(-4,21,159,14,1,mahog)
 let phase=ramp(t,1.13,2.33)-ramp(t,4.6,5.8),x=R(81-15*phase),y=R(85-2*sin(phase*PI))
 oval(x,y,18,9,I);oval(x,y-2,17,9,umber);oval(x,y-5,17,9,G)
 type(x-6,y-11,'车',umber)
 glow(x-4,y-9,16,13,A,.2+.47*phase)
 if(t>2.26&&t<2.66)spark(x-11,y-11,3)
})
pen(122,'glass@0.18 turn@4.16',(t,s)=>{
 desk(umber);paper(68,10,100,62,IV);strokes(83,17,51,10,I)
 oval(68,79,53,25,I);oval(66,74,53,25,SL);oval(66,71,53,25,LT);oval(66,70,44,17,IV)
 oval(98,54,22,19,SL);oval(98,53,21,17,IV);oval(98,53,15,11,BR)
 cylinder(64,36,33,36,IV,LT,13)
 oval(64,36,29,11,0xb3a8a3);oval(64,38,27,9,0xdcd8ba);oval(66,43,15,3,0x995335)
 for(let i=0;i<36;i++){
  let u=.58+i*.028
  oval(63+R(31*cos(u)),36+R(12*sin(u)),1,i<28?2:1,i%4?RD:rose)
 }
 box(72,60,20,1,SB);box(72,63,20,1,SB)
 mist(53,34,t,24,4,WH,.29)
})
pen(123,'print@0.93 turn@3.4',(t,s)=>{
 desk(K);scraps(13,17,119,99,5)
 let y=R(11+2*sin(PI*t/3))
 paper(15,y,120,95,IV)
 type(22,y+4,'校样',K);micro(102,y+10,'106.3',SB)
 box(20,y+19,108,1,RD)
 strokes(22,y+25,99,2,K)
 for(let j=0;j<23;j++){box(23+j*3,36+y,2,3,K);p(22+j*3,37+y,K)}
 box(21,y+43,107,2,SB);box(21,y+60,107,2,SB)
 strokes(22,y+67,101,5,B)
 let x=R(21+102*(ramp(t,.3,2.4)-ramp(t,3.8,5.58)))
 poly(RD,x,y+53,x+4,y+51,x+23,y+89,x+17,y+91)
 poly(P,x,y+52,x+3,y+60,x+8,y+57)
 box(x,y+52,2,2,EB)
})
pen(124,'turn@0.79 turn@4.92',(t,s)=>{
 desk()
 rim(12,13,126,92,5,0xb65f39)
 scraps(27,13,102,86,4)
 paper(26,15,100,79,0xbfb4a7)
 type(35,20,'雾港早讯',K);box(32,34,87,1,I)
 for(let x of [33,61,90])strokes(x,39,24,12,I)
 box(36,43,77,38,0xdad4bc)
 type(43,47,'球赛转播',I);strokes(44,65,60,3,V)
 let w=R(86-79*(ramp(t,.3,1.27)-ramp(t,4.6,5.45)))
 if(w>9){
  box(24,15,w,80,P);box(23+w,15,3,80,BR)
  if(w>22)strokes(31,23,w-16,9,K)
 }
 for(let y of [33,77]){rim(16,y,16,6,2,G);bolt(21,y)}
})
pen(125,'tick@0.67 tick@0.95 tick@1.58 tick@4.6',(t,s)=>{
 band(0,0,150,114,V,K,D)
 rim(6,4,138,18,4,EB)
 for(let i=0;i<4;i++)for(let j=0;j<6;j++){
  let n=i*6+j,c=n===14,down=R(4*(Number((c&&t>1.59&&t<2.36)||(n===7&&t>.66&&t<.96)||(n===17&&t>.96&&t<1.4)||(n===9&&t>4.58&&t<4.94))))
  let x=16+23*j+(i%2)*5,y=23+22*i+down
  oval(x,y+5,10,10,D)
  circle(x,y,10,c?G:SL,c?IV:NV)
  if(!c)micro(x-2,y-2,'ASDFGHJKLZXCVBNM01234567'[n],P)
  else {oval(x,y,2,2,I);line(x+1,y+1,x-2,y+5,I);glow(x,y,26,24,A,.26)}
 }
})

pen(126,'brake@0.56 motor@1.34 metal@4.32',(t,s)=>{
 bay(s,t,69)
 box(0,74,150,40,B);box(0,76,150,3,SL)
 for(let x=8;x<145;x+=27)box(x,95,15,2,G)
 rim(10,65,24,56,4,RD);rim(8,54,28,22,3,B)
 const a=.48*PI*(ramp(t,.52,1.94)-ramp(t,3,4.55))*.63
 const loc=(u,v)=>[R(21+u*cos(a)+v*sin(a)),R(73-u*sin(a)+v*cos(a))]
 for(let j=0;j<133;j++){
  let r=j%34>16
  for(let i=0;i<21;i++){
   const [x,y]=loc(j,i-10),col=i===0||i===20?I:i>18?M:r?IV:RD
   box(x,y,2,2,col)
  }
 }
 for(let k=0;k<3;k++){
  let x=24+34*k
  for(let i of [-3,3])oval(...loc(x+i,-2+k%2),1,1,BR)
  for(let i=-5;i<6;i++)p(...loc(x+i,4-R(i*i/(k+6))),BR)
 }
 circle(21,73,9,G,BR)
})
pen(127,'metal@1.6 knock@3.34',(t,s)=>{
 masonry(umber,K)
 rim(58,-15,30,48,2,B);bolt(73,7)
 let x=74+R(2*sin(t*PI/3))
 circle(x,60,50,ash,SB)
 oval(x,61,41,41,B)
 for(let i=0;i<3;i++){
  const y=79-i*14
  rim(x-28+i*2,y-5,54-i*6,18,5,i===1?G:ash)
  rim(x-28+i*2,y-5,54-i*6,6,2,i===1?P:LT)
  box(x-7,y,13,5,K);box(x-5,y,9,3,BR)
 }
 box(x-36,42,72,5,V);box(x-35,42,70,1,P)
 for(let i=0;i<5;i++)line(x+10+i*2,26,x-27+i*2,69,mix(LT,B,.26))
 glow(x-16,32,31,30,WH,.25)
})
pen(128,'stamp@1.33 turn@3.35',(t,s)=>{
 desk(BR)
 paper(15,22,116,80,L)
 type(20,32,'红枣糕',BR);box(24,47,95,1,RD)
 strokes(25,53,79,3,umber)
 type(25,74,'等孩子回来再放糖',K)
 let y=R(56-43*(ramp(t,.28,1.48)-ramp(t,4.51,5.54)))
 rim(57,y,79,35,4,NV);rim(58,y-3,77,31,4,SB)
 rim(66,y+2,61,20,3,B)
 cylinder(97,y+1,19,7,mahog,M,7)
 cylinder(97,y-16,10,18,umber,BR,5)
 oval(96,y-16,12,6,RU);box(93,y-18,8,2,RO)
 for(let i=0;i<3;i++){oval(21+i*9,16+i*2,5,7,mahog);oval(21+i*9,15+i*2,4,6,RD);p(20+i*9,14+i*2,OR)}
})
function tinBlock(x,y,h,c,light=0){
 let w=30
 box(x+2,y-h,w,h,I)
 poly(K,x,y-h,x+8,y-7-h,x+38,y-7-h,x+38,y-8,x+30,y,x,y)
 poly(mix(c,I,.35),x+30,y-h,x+37,y-h-6,x+37,y-8,x+30,y-1)
 box(x+1,y-h+1,28,h-1,c)
 poly(P,x+1,y-h,x+8,y-6-h,x+37,y-6-h,x+30,y-h)
 for(let j=0;j<floor(h/12);j++){
  let v=y-h+3+j*12
  box(x+3,v,24,9,LT);box(x+4,v+1,22,7,C)
  for(let i=0;i<3;i++){box(x+6+i*7,v+1,5,8,EB);box(x+7+i*7,v+2,4,6,light===1+j*3+i?A:umber);p(x+7+i*7,v+5,G)}
  line(x+6,v+1,x+4,v+4,IV)
 }
}
pen(129,'tick@1.42 metal@4.6',(t,s)=>{
 desk(EB)
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const u=7+41*j+(i%2)*10,v=33+i*36
  tinBlock(u,v,27+(i+j)%2*10,j%2?M:BR,(1+floor(t*3)+i*7+j)%9)
 }
})
pen(130,'wood@0.28 wood@4.63',(t,s)=>{
 planks(0,0,150,114,mahog)
 rim(13,8,122,98,3,umber)
 planks(20,12,108,88,0x864038,11)
 box(31,49,84,1,G);type(33,34,'第十七号',P)
 box(31,84,84,1,G);type(33,69,'小满',L)
 let y=R(60*(ramp(t,.28,1.76)-ramp(t,4,5.64)))
 rim(8,54+y,133,73,3,BR)
 rim(11,52+y,127,34,2,G);rim(13,57+y,123,23,3,umber)
 oval(76,68+y,11,5,K);oval(76,65+y,9,5,G)
 for(let x of [12,136]){rim(x-3,4,8,101,2,K);bolt(x,11)}
 glow(61,81,79,31,OR,.14)
})
pen(131,'coin@0.34 coin@3.37',(t,s)=>{
 stripeWall(B,K);deskEdge()
 for(let i=0;i<2;i++)cable(9+i,2,62,61,14,V)
 rim(46,30,89,48,5,SL);rim(50,33,81,39,4,B)
 for(let x of [69,104]){
  rim(x-13,40,28,9,3,ash)
  box(x-10,44,21,3,I)
  let z=mod(t+(x===69?0:3)+.2,6),y=z>3.5?R(-12+22*ramp(z,3.5,4.75)):R(10+39*ramp(z,0,.54))
  if(y<47){
   for(let i=-9;i<=9;i++){
    let w=R(sqrt(81-i*i)),b=min(44,y+w)
    if(y-w<=b)line(x+i,y-w,x+i,b,i<-3?A:G)
   }
  }
  box(x-10,53,21,11,SL);micro(x-6,56,'10',IV)
 }
 for(let x of [53,128])bolt(x,69)
})

