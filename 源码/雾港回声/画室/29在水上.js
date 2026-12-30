 // 05 漏雨的露天戏院。银幕的白光扫到屋脊，把猫从深色瓦片里分出来。
 play[4]=(f,a,b,k,stay)=>{
  const beam=stay(14,6),fl=R(1.8*sin(f*.24))
  shore(f,115)
  for(let x of [15,132]){
   rod(x,19,x,136,4,D);q(x+1,23,2,96,B)
   path(D,x,22,x-17,117,x,86,x+18,114,x,29)
  }
  panel(8,15,128,78,D,B,T,D)
  q(13,20,118,68,mix(0x595878,U,beam))
  for(let j=0;j<7;j++){
   let x=28+j*14,h=ri(12,30)
   q(x,87-h,14,h,mix(T,0xce7759,beam))
   if(j%2)q(x+1,74-h,2,18,mix(T,0xce7759,beam))
  }
  let c=mix(B,G,beam)
  e(60,49,19,18,c);e(60,49,15,14,mix(N,J,beam))
  poly(mix(D,K,beam),38,65,58,38,77,65,58,58)
  signage(26,22,'雾港',D,1);signage(85,39,'夜航',D,2)
  if(beam>0){
   for(let x=128;x<245;x++){
    let h=R((x-126)*.36)+2
    shadeBox(x,72-h,1,2*h,U,.5*beam*(1-(x-128)*.005))
   }
  }
  e(186,95,67,26,D)
  poly(N,112,119,178,80,220,86,271,119,246,136,151,139)
  for(let j=0;j<7;j++){
   let x=119+j*12,y=122-j*6
   for(let t=0;t<5;t++)rod(x+t*12,y+t*4,x+9+t*12,y-5+t*4,2,j%2?T:B)
  }
  rod(117,116,177,80,3,I);line(117,113,179,77,mix(B,G,beam));rod(178,81,244,98,3,K);line(178,78,244,95,J)
  water(f,122)
  const cc=mix(I,A,beam),rim=mix(N,H,beam),cx=174+R(ramp(f,b,101)*(-17)),cy=73-R(sin(ramp(f,b,101)*PI)*5)
  // 橘白蜡纸，深灰尾巴。
  e(cx+8,cy-1,11,9,cc);e(cx-3,cy-4,8,7,cc)
  poly(cc,cx-11,cy-5,cx-10,cy-16,cx-4,cy-10,cx+2,cy-16,cx+4,cy-5)
  path(rim,cx-11,cy-3,cx-10,cy-16,cx-4,cy-10,cx+2,cy-16,cx+4,cy-8,cx+12,cy-10,cx+16,cy-7)
  q(cx-9,cy-5,2,2,G);q(cx-4,cy-5,2,2,G);q(cx-8,cy-1,3,1,D)
  rod(cx-16,cy+2,cx-6,cy+3,2,mix(T,U,beam));line(cx-12,cy+1,cx-13,cy+4,V)
  let px=cx+16,py=cy+3
  for(let j=1;j<11;j++){
   let x=R(cx+16+1.6*j+sin(j*.45+f*.1)*j*.47),y=R(cy+4-j*j*.23*beam+sin(j*.62)*2.5)
   rod(px,py,x,y,3,j%4<2?cc:mix(cc,T,.34))
   line(px-2,py-2,x-2,y-2,rim);px=x;py=y
  }
  e(px,py,2,2,rim)
  if(k)mist(px,py,29,26,G,.2)
  const x=R(-14+ramp(f,2,100)*117),y=138+fl
  for(let s of [1,0]){
   let u=x+s*31,y0=y-s*4
   e(u,y0-23,6,6,I);e(u+2,y0-22,4,4,S);q(u-4,y0-28,12,4,D)
   poly(s?K:D,u-11,y0,u-4,y0-22,u+3,y0-22,u+12,y0)
   rod(u,y0-14,u+11,y0-9,3,s?W:B)
   rod(u+6,y0-10,u+34+R(9*cos(f*.37)),y0+16+R(4*sin(f*.37)),2,W)
  }
  poly(I,x-42,y-6,x+20,y-2,x+65,y-9,x+48,y+8,x-30,y+9)
  path(J,x-42,y-6,x+20,y-2,x+65,y-9)
  rain(f,327);mist(45,51,127,98,J,.2*beam)
 }
 // 06 站台。只有一次，两只表的分针相差一分。
 play[5]=(f,a,b,k,stay)=>{
  shore(f,127)
  rain(f)
  const x=R(12-340*ramp(f,24,80))
  panel(x,78,304,85,I,J,V,D)
  for(let i=0;i<10;i++){
   let u=x+5+30*i
   panel(u,83,27,32,N,J,0xe47852,K)
   e(u+9,101,5,5,D);q(u+5,107,12,6,D);q(u+22,86,2,27,K)
  }
  q(x,129,304,6,G);q(x,140,304,2,W)
  for(let i=0;i<14;i++){
   q(14+i*18,151,8,22,N);line(0,158,249,158,N);line(0,164,249,164,A)
  }
  q(0,3,250,11,D)
  for(let i=0;i<15;i++){
   let x=i*19;path(T,x,12,x+9,4,x+19,12);q(x,13,14,2,B)
  }
  q(124,0,7,173,D);q(126,2,2,169,B)
  glyphPanel(105,136,44,23,T,'末班',G)
  for(let j of [0,1]){
   let x=j?181:74,y=84,v=j?25:58,move=ramp(f,v-3,v)
   q(x-3,10,7,35,D);q(x-1,12,2,34,A)
   panel(x-24,19,49,19,D,J,j?B:V,N);signage(x-12,22,j?'桥东':'桥西',U)
   ring(x+2,y+1,47,47,I,K,3);ring(x,y,45,45,j?A:J,K,2)
   ring(x,y,41,41,N,j?0xc7cbd0:0xffdea1,3)
   for(let h=0;h<60;h++){
    let ang=h*TAU/60,dx=sin(ang),dy=-cos(ang),r=h%5?34:31
    line(x+dx*r,y+dy*r,x+dx*36,y+dy*36,j?B:K)
   }
   const mark=(n,str)=>{
    let angle=TAU*n/12,r=24
    micro(x+r*sin(angle)-str.length*2,y-r*cos(angle)-2,str,D)
   }
   for(let t=1;t<=12;t++)mark(t,''+t)
   let r=(1-move)*TAU/60
   rod(x,y,x-sin(r)*31,y-cos(r)*31,1,D)
   rod(x,y,x-18,y+1,2,T)
   line(x,y,x+sin(f*.02)*26,y-cos(f*.02)*26,W)
   e(x,y,4,4,N);e(x,y,2,2,Rd)
   if(k&&j===0){q(x-6,51,2,5,V);glint(x-4,y-29,3)}
   for(let t0=0;t0<4;t0++)line(x-28+t0,y-19,x-15+t0,y-30,j?H:U)
  }
  mist(57,79,86,72,G,.11)
 }
 // 07 先紧一下，再松两回。绳头系着一枚蓝色工牌。
 play[6]=(f,a,b,k,stay)=>{
  bkg(N,B);q(18,16,216,104,I)
  shore(f,105);rain(f,192)
  for(let x of [2,93,197,246]){
   panel(x-4,-6,11,129,I,A,T,D);q(x+1,4,1,101,B)
  }
  q(0,103,250,19,N);q(0,104,250,3,A)
  for(let j of [0,1]){
   let x=j*61+2
   e(x+26,90,16,13,N);e(x+25,87,14,9,H)
   for(let z=0;z<2;z++)rod(x+6+49*z,91,x+6+49*z,150,2,D)
   q(x+4,93,53,16,A);q(x+5,101,51,2,H)
  }
  water(f,131)
  lamp(52,27,f)
  q(134,0,108,119,T)
  for(let j=0;j<14;j++)q(136,5+8*j,103,1,B)
  for(let j=0;j<3;j++)for(let u=0;u<2;u++){
   const x=153+u*33,y=14+j*34
   panel(x,y,27,25,D,A,B,N)
   q(x+4,y+2,19,18,u===j%2?0xf8cea3:0x936961);q(x+1,y+13,25,9,T)
   micro(x+9,y+15,'0'+(1+j*2+u),H)
  }
  panel(212,9,22,101,D,J,W,K);for(let j=0;j<4;j++)signage(217,18+21*j,'护理工牌'[j],U)
  q(102,88,112,4,K);q(102,88,112,2,Rd)
  const tug=R(123-33*stay(15,13)-ramp(f,81,100)*78+sin(f*.35)*2-14*(ramp(f,0,21)-ramp(f,21,34)))
  const swing=R(sin(f*.13)*2)
  rod(124,-7,124+swing,tug+42,5,D)
  rod(124,-5,124+swing,tug+42,4,S)
  for(let j=0;j<47;j++){
   let y=tug+44-j*6,x=124+R(swing*y/(tug+42))
   line(x-4,y,x+4,y-5,W);line(x-4,y-2,x+3,y-6,G)
  }
  for(let j=0;j<2;j++){
   let y=tug-68*j,x=124+swing
   for(let t=0;t<3;t++){e(x,y-7+6*t,10,5,K);e(x-1,y-8+6*t,9,4,t===1&&j===0?Rd:J);line(x-9,y-6+6*t,x+5,y-9+6*t,G)}
   line(x+7,y+4,x-6,y-5,W);e(x+7,y+4,2,1,K)
  }
  let tagY=tug+41
  panel(109+swing,tagY,32,40,D,A,B,I)
  q(113+swing,tagY+5,24,28,H)
  signage(119+swing,tagY+6,'伍',P.ink);signage(119+swing,tagY+19,'杏',P.ink)
  q(120+swing,tagY+1,8,4,D)
  const y=64+R(5*sin(f*.23)+min(0,tug-81)*.45)
  rod(8,66,59,89+y-64,15,D);rod(8,63,59,86+y-64,14,B)
  rod(55,y+22,100,y-1,12,I);rod(55,y+21,100,y-2,10,A)
  rod(98,y-2,115,y-6,7,S)
  for(let j=0;j<4;j++){rod(111,y-10+4*j,122+j,y-9+4*j,3,W);rod(112,y-11+4*j,122+j,y-10+4*j,2,J)}
  rod(99,y-1,117,y-13,4,S);q(112,y-16,6,3,G)
  if(k)glint(133,tug-4,3)
 }
 // 08 两块兰花皂留在高处，登记纸先被水冲走。
 play[7]=(f,a,b,k,stay)=>{
  timber(0,0,250,T)
  for(let y=0;y<158;y+=35)for(let x=0;x<250;x+=36)panel(x,y,36,35,D,B,0x42456b,T)
  e(49,52,43,39,D);e(48,49,42,38,H);e(48,49,36,33,A)
  for(let j=0;j<2;j++){
   let x=37+21*j,y=38+20*j
   e(x+1,y+2,21,14,T);e(x,y,20,14,0xb28da1);e(x,y-3,20,11,j?H:0xf6d6b3)
   for(let i=0;i<5;i++){
    let a=i*TAU/5
    e(x+sin(a)*6,y-3+cos(a)*5,3,3,j?B:W)
   }
   e(x,y-3,3,2,G)
  }
  const u=R(59*ramp(f,b,91)),v=R(109*ramp(f,b,87))
  poly(N,92+u,36+v,216+u,45+v,207+u,166+v,87+u,161+v)
  poly(0x94bbe0,93+u,33+v,212+u,41+v,205+u,164+v,85+u,158+v)
  for(let i=0;i<7;i++)line(95+u,61+v+14*i,202+u,68+v+14*i,0x678ab9)
  signage(102+u,43+v,'新生登记',0x2c355e)
  q(156+u,50+v,44,1,B);line(136+u,60+v,130+u,148+v,B)
  for(let j=0;j<5;j++)micro(100+u,69+14*j+v,'0'+j+'.',B)
  if(f>=a){
   const x=163+u,y=106+v
   e(x,y-3,16,12,0xc83643)
   e(x+7,y+6,9,11,0xc83643)
   e(x+6,y+16,11,10,0xc83643)
   for(let j=0;j<5;j++)e(x-16+j*8,y-21+floor((j-1)**2*.55),j?3:5,j?4:6,V)
   for(let n=0;n<36;n++){
    let u=x+ri(-13,11),v=y+ri(-13,21)
    if(u<250&&v<173&&read(u,v)===0xc83643)q(u,v,1,1,0xfda38d)
   }
  }
  if(f<25){
   const t=ramp(f,0,12)-ramp(f,17,25),x=R(207-t*42),y=R(-67+t*169)
   rod(241,-12,x+4,y+8,17,W);rod(236,-12,x+4,y+7,15,J)
   e(x,y,18,24,S);e(x,y-2,16,23,J)
   for(let i=0;i<5;i++)e(x-15+i*8,y-19+i,5-i*.43,6-i*.42,S)
   e(x-7,y,4,8,S)
  }
  const y=R(159-107*ramp(f,48,78)+sin(f*.3)*3)
  water(f,y)
  for(let i=0;i<60;i++){
   let x=ri(0,249),v=y+R(3*sin(f*.13+x*.1))+ri(-2,3)
   e(x,v,ri(2,7),ri(1,3),i%3?A:H)
  }
  for(let j=0;j<12;j++){
   let x=mod(j*27+floor(f*.22),250),y=ri(13,170),r=ri(2,7)
   if(x>=98&&x<199&&y>46&&y<129)continue
   e(x,y,r,r,A);e(x+1,y+1,r-1,r-1,B);q(x-2,y-r+1,3,1,H)
  }
  mist(155,66,113,97,0xffd594,.21)
 }
