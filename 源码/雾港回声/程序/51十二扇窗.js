// 从对街看向他们的开关。十二扇窗口顺着风一扇一扇地闭上。
fadeReel.shade=t=>{
 skyRoad(3,t,394,20,120,20)
 seed=553
 const navy=0x21182d,brown=0x622d38,rose=0xa74837,coral=0xff7852,gold=0xffc06d
 box(47,-1,333,160,navy)
 for(let y=0;y<151;y+=5){
  box(50,y,326,4,0x74393e)
  for(let x=50+(y%2?4:0);x<365;x+=11){
   box(x,y,10,4,pick([0x7f403e,0x6f3437,0x8b403c,0x763538]))
   if(ri(0,6)===1)box(x,y,6,1,0xb25743)
  }
 }
 for(let x of [48,369]){
  box(x,0,10,153,0x482436)
  box(x,0,2,150,rose);box(x+8,0,1,150,coral)
 }
 box(57,0,6,151,navy);box(59,0,1,144,0xff9553)
 for(let j=4;j<=139;j+=30){box(56,j,8,4,brown);box(56,j,8,1,gold)}
 for(let j=0;j<12;j++){
  const x=73+(j%4)*74,y=2+floor(j/4)*47
  const c=[0xd36343,0x565079,0x8c3b48,0xbd6e43][(j+floor(j/4))%4],cold=mix(c,navy,.48)
  const a=R(34*sat((mod(t+1,15)-j*.47)*1.6)*(1-sat((mod(t+1,15)-12-.14*j)*2)))
  box(x-2,y,57,43,0x412338);box(x,y+2,51,38,0xc7774b);box(x+1,y+2,50,36,0x351f32)
  for(let w=0;w<2;w++){
   let l=x+3+w*24
   box(l,y+4,21,33,0xdf7d43)
   box(l,y+4,21,25,j%4===1||j===6?0xb74f3d:0xf6a453)
   poly(0xf6c26b,l,y+4,l+20,y+4,l+20,y+9,l+2,y+30,l,y+29)
   box(l,y+25,6,12,rose);box(l+7,y+31,15,6,cold)
   for(let p=0;p<2;p++)box(l+p*13,y+14+6*p,9,2,rose)
   box(l+1,y+4,4,33,cold);box(l+19,y+4,2,33,cold)
   if(a>0){
    box(l,y+4,21,a,cold)
    for(let u=2;u<a-1;u+=4){box(l,y+4+u,21,2,c);box(l,y+4+u,8,1,mix(c,gold,.24))}
    box(l,y+3+a,21,1,gold)
   }
  }
  box(x-4,y+38,59,4,0x4b2434);box(x-4,y+38,59,1,0xf89651)
  box(x-1,y+39,51,1,0xc1634d)
  if([0,2,5,8,11].includes(j)){
   const u=x+(j%2?13:36),v=y+38
   for(let q=0;q<11;q++){
    let xx=u+ri(-9,8),yy=v+ri(-18,-7)
    line(u,v-5,xx,yy,navy);oval(xx,yy,3,2,q%3?0x433248:0xec7554)
   }
   box(u-6,v-6,12,6,0x632438);box(u-7,v-7,14,2,0xb54c36);box(u-5,v-5,1,4,0xf78a53)
  }
 }
 for(let j=0;j<3;j++){
  const x=410+j*29
  box(x,83-j*12,4,96,navy);box(x+3,83-j*12,1,85,0xa94b3e)
  box(x-7,89-j*12,20,3,navy)
 }
 for(let q=0;q<2;q++){
  const at=x=>R(21+70*q-.057*x+24*sin(x/160)+5*sin(.62*t+x*.012))
  for(let x=0;x<480;x++){box(x,at(x),1,2,navy);p(x,at(x)-1,0xcb673d)}
  for(let j=0;j<5;j++){
   const x=4+j*85+(-30+q*23),y=at(x),c=[0xcf4136,0xe09262,0x6e5582,0x5c5374,0xf9c386][mod(j+q*2,5)]
   if(j===2||j===3||j===1&&q)continue
   const lean=R(sin(t*1.2+j)*6+2)
   poly(navy,x,y,x+22,at(x+22),x+26+lean,y+26,x+3+lean,y+24)
   poly(c,x+1,y+2,x+21,at(x+22)+2,x+24+lean,y+24,x+4+lean,y+22)
   for(let k=0;k<3;k++)line(x+k*7,y+4,x+5+lean+k*7,y+21,mix(navy,c,.72))
   for(let l of [2,19]){box(x+l,y-3,3,9,navy);box(x+l,y-2,1,6,gold)}
  }
 }
 catAt(343,143,t,navy,coral)
 lampBloom(440,31,96,135,0xffb442,.52)
}
// 一扇望孔里的反打镜头。被看的人成了正在收听的人。
fadeReel.aperture=t=>{
 seed=9714
 const sky=0xab5c4e,voids=0x150f21,brown=0x3d2538,steel=0x775058,brass=0xd39257,lit=0xffcd83
 skyRoad(4,t,267,53,118,19)
 for(let i=0;i<2;i++){
  let x=108+209*i
  box(x,0,57,145,brown);box(x,0,3,145,sky);box(x+51,0,3,145,brass)
 }
 box(163,0,4,120,voids);box(309,0,4,117,brown)
 box(158,28,157,4,brown);box(159,31,157,1,lit)
 endWood(104,t)
 const room=studio.familyMember(59,t,-1,0,0,1)
 for(let b=12;b<119;b++)for(let a=64;a<135;a++){
  let j=a+250*b,v=room[j]
  if(v)p(235+a-100,124+b-114,!room[j-1]||!room[j-250]?mix(v,0xffcd84,.58):v)
 }
 box(185,91,99,38,voids)
 panel(186,88,97,38,voids,0xe0a670,0x583744,0x3a2137)
 for(let i=0;i<19;i++){box(197+i*4,93,2,12,voids);box(197+i*4,93,1,11,steel)}
 box(202,125,66,4,brown);box(208,129,54,2,voids)
 box(225,114,18,5,0xa46648);micro(227,114,'048',lit)
 box(272,117,4,3,0xff683e)
 lampBloom(249,57,70,65,0xffbf76,.26)
 const aperture=R(95+8*sin(t*.63))
 for(let y=0;y<=151;y++){
  let b=abs(y-73),w=R(sqrt(aperture*aperture-b*b)),h=R(sqrt(116*116-b*b))
  for(let d of [-1,1]){
   let x=237+w*d
   box(d<0?0:x,y,d<0?x:480-x,1,voids)
   box(d<0?237-h:x+5,y,h-w-5,1,mix(brown,steel,(b+40)/190))
   box(237+(h-2)*d,y,2,1,brass);box(237+(w+3)*d,y,1,1,steel)
  }
 }
 for(let j=0;j<20;j++){
  let a=PI*j/10,x=237+109*cos(a),v=73+109*sin(a)
  if(v<2||v>139)continue
  oval(x,v,4,4,voids);oval(x,v-1,3,3,brass);line(x-2,v+1,x+2,v-3,brown)
 }
 for(let d of [-1,1]){
  let x=238+d*165
  for(let j=0;j<7;j++){
   let u=x+d*R(10*sin(t*.54+j*.36))
   box(u+9*d*j-6,0,12,148,brown)
   for(let k=0;k<3;k++)box(u+9*d*j-5+k*3,0,3,148,[0x5b2639,0x782837,0x942f39][k])
  }
 }
 endWood(133,t)
 const n=R(10*sat(1.2*cos(.67*t)))
 riceBowl(103+n,140,t,-1,1)
 riceBowl(381-n,140,t+.34,1,0)
 lampBloom(109,109,59,59,0xff9045,.32);lampBloom(351,99,70,64,lit,.23)
}

