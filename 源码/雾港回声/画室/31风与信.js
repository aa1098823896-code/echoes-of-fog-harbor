 // 13 长波台，左带轮仍在收带，右轮停了二十七格。窗上的雨迹继续走。
 play[12]=(f,a,b,k,stay)=>{
  shore(f,128);rain(f,400)
  q(26,-1,7,77,D);q(199,-1,6,71,D);q(0,30,250,3,T);timber(142)
  lamp(10,42,f)
  panel(23,18,204,145,I,S,K,D)
  panel(28,22,194,136,I,A,T,N)
  for(let j of [0,1])for(let v of [0,1])bolt(34+j*181,28+123*v,3)
  q(48,100,158,9,I)
  const angle=f=>k?0:f<a?(a-f)*.277:(b-f)*.31
  for(let i=0;i<2;i++){
   const x=i?178:74,y=69,t=i?angle(f):f*.29
   e(x,y+2,43,43,D);e(x,y,41,41,A);e(x,y,39,39,K)
   ring(x,y,i?35:27,i?35:27,0xaf574a,0x713449,3)
   ring(x,y,35,35,H,T,2)
   for(let j=0;j<3;j++){
    let r=t+j*TAU/3
    rod(x+cos(r)*10,y+sin(r)*10,x+cos(r)*27,y+sin(r)*27,6,A)
    line(x+cos(r)*8,y+sin(r)*8,x+cos(r)*32,y+sin(r)*32,H)
    e(x+cos(r)*22,y+sin(r)*22,4,4,N)
   }
   ring(x,y,13,13,D,A,3);ring(x,y,8,8,H,B)
   bolt(x,y,4)
   if(i){
    let dx=sin(t),dy=-cos(t),u=x+dx*33,v=y+dy*33
    rod(u-dy*7,v+dx*7,u+dy*7,v-dx*7,4,I)
    rod(u-dy*7,v+dx*7,u+dy*7,v-dx*7,3,U)
    line(u,v,u+dx*4,v+dy*4,Rd)
    if(k)glint(u+6,v-3,4)
   }
  }
  path(D,51,90,78,115,167,115,206,92);path(W,52,91,79,117,168,117,207,93)
  for(let x of [79,167]){e(x,115,7,7,I);bolt(x,114)}
  panel(112,40,27,58,D,A,N,B)
  for(let j=0;j<9;j++)q(117,47+5*j,17,2,j===6?Rd:I)
  panel(38,125,57,25,D,A,G,W)
  for(let t=0;t<13;t++)q(43+4*t,128,1,t%3===0?7:3,K)
  line(67,145,68+R(sin(f*.75)*19*(k?.15:1)),130,V)
  e(67,145,3,2,D);micro(76,139,'08',K)
  for(let i=0;i<7;i++)panel(104+i*11,127,10,25,I,S,i===1?V:A,T)
  ring(199,139,13,13,D,B,3);q(198,128,2,9,H)
  e(124,104,3,3,k?U:V);mist(124,104,37,29,V,.27)
  for(let j=0;j<6;j++){
   let x=j*43+7,y=mod(j*64+R(f*.49),152)
   if(x<24||x>230)path(A,x-1,y-38,x+1,y-25,x,y,x+1,y+2,x-1,y-1)
  }
 }
 // 14 山背风杯。三只杯有前后，鸽子起飞时纸页跟它走。
 play[13]=(f,a,b,k,stay)=>{
  bkg(0x655f95,0xf9bd93)
  e(48,55,22,22,U)
  for(let j=0;j<18;j++){
   let x=mod(ri(0,300)+f*(.1+.02*j),310)-48,y=ri(8,93)
   q(x,y,ri(18,98),ri(1,5),mix(read(23,y),G,.22))
  }
  for(let i=0;i<4;i++)for(let x=0;x<250;x++){
   let y=R(122+i*16-24*abs(sin(i*1.2+x*.023))+.94*sin(x+f*.03))
   q(x,y,1,93,[0xa47078,0x895270,0x564266,N][i])
  }
  for(let j=0;j<21;j++){
   let x=ri(8,248),y=ri(122,166),w=ri(4,10)
   poly(N,x-w,y,x,y-3*w,x+w,y)
   q(x-1,y,2,17,D)
  }
  for(let i of [0,1]){
   let u=44+i*188
   q(u,86,3,74,N);q(u-7,96,16,3,N)
   for(let j=0;j<3&&!i;j++)path(N,u-66,75+j*3,u,96+j*3,u+60,121+j*2,u+127,121+j*2,u+189,98+j*3,u+236,102)
  }
  q(116,84,13,89,D);q(117,89,9,90,B);q(118,91,2,78,H)
  panel(112,114,21,10,D,A,N,T);q(121,119,9,1,A)
  const t=k?0:f<a?(f-a)*.39:(f-b)*.31
  const wheel=[0,1,2].map(i=>({i,x:123+R(cos(t+TAU*i/3)*62),y:75+R(sin(t+TAU*i/3)*17)})).sort((a,b)=>a.y-b.y)
  const cup=({i,x,y})=>{
   const lit=[H,J,W][i]
   rod(123,75,x,y,3,N);line(123,73,x,y-2,A)
   e(x,y,22,16,D);e(x-1,y-2,21,15,lit)
   e(x-1,y-5,20,12,i===0?U:lit)
   e(x+4,y-3,17,12,i===0?B:K)
   e(x+4,y-5,13,8,i===0?T:N)
   path(i===0?A:W,x-18,y+2,x-10,y+8,x+7,y+11,x+17,y+5)
  }
  for(let r of wheel)if(r.y<75)cup(r)
  e(123,72,11,15,T);e(123,62,10,6,B);bolt(123,60,4)
  for(let r of wheel)if(r.y>=75)cup(r)
  e(123,75,6,6,D);bolt(123,75)
  const z=ramp(f,49,83),l=ramp(f,7,23)*(1-z)
  let x=R(173+4*l-165*z),y=R(74-29*l-102*z)
  if(f>=a&&f<85){
   poly(K,x-4,y+23,x,y,x+20,y+7,x+16,y+26)
   poly(U,x-2,y+22,x,y+1,x+19,y+7,x+15,y+25)
   for(let j=0;j<4;j++)line(x+1,y+6+j*4,x+15,y+11+j*4,A)
   for(let j=0;j<4;j++)line(x+2+j*4,y+3+j,x-2+j*4,y+20+j,A)
   q(x+11,y+10,3,2,V)
  }
  if(f<81){
   let bx=k||f>=a?x-6:170+R(67*(1-l)),by=k||f>=a?y-3:81-R(34*l)
   const flap=R(sin(f*.57)*(k?3:13))
   rod(bx-30,by+8,bx-52,by+9,4,N)
   e(bx-27,by+6,18,10,0x584569);e(bx-14,by+2,8,11,A);e(bx-6,by,7,7,A)
   poly(J,bx,by-2,bx+9,by+3,bx,by+2)
   e(bx-3,by-1,2,2,U);q(bx-3,by-1,1,1,I)
   poly(N,bx-12,by+1,bx-38,by-12+flap,bx-58,by-20+flap,bx-46,by+2,bx-23,by+7)
   for(let j=0;j<3;j++)line(bx-43,by-7+j*3+flap*.55,bx-26,by+j*2,B)
   path(W,bx-19,by+13,bx-21,by+18,bx-13,by+17)
   if(k)glint(x+15,y+6,3)
  }
  mist(42,52,85,80,G,.27)
 }
 // 15 水线以上，白漆底下，有一枚刀刻的青字。
 play[14]=(f,a,b,k,stay)=>{
  shore(f,146)
  for(let x of [23,141,232])q(x,0,3,48,N)
  q(32,18,92,27,T);q(35,20,86,26,S)
  for(let i=0;i<4;i++)q(44+17*i,22,13,20,G)
  lamp(183,16,f)
  const dy=R(2*sin(f*.16))
  poly(D,-3,26+dy,86,41+dy,254,38+dy,250,165,29,160)
  poly(K,0,35+dy,118,50+dy,254,43+dy,250,135,27,143)
  for(let j=0;j<5;j++){
   let y=47+j*18+dy
   poly(j%2?0x763944:0x884042,3+5*j,y-6,120,y+2,254,y-3,254,y+13,118,y+17,7+5*j,y+10)
   for(let i=0;i<75;i++)q(ri(22+4*j,251),y+ri(1,13),ri(2,17),1,i%3?K:0xb95a4b)
   for(let x=41;x<248;x+=39)bolt(x,y+6,2)
  }
  path(G,0,30+dy,101,42+dy,250,39+dy)
  for(let j=0;j<2;j++){
   const pen=(x,y,u,v)=>rod(x+j,y+j+dy,u+j,v+j+dy,2,j?G:D)
   pen(106,74,143,74);pen(109,82,140,82);pen(124,68,124,89);pen(102,90,146,90)
   pen(111,97,138,97);pen(111,97,111,119);pen(138,97,138,119);pen(131,119,138,119)
   pen(111,104,138,104);pen(111,111,138,111)
  }
  // 第一把刷子横过去，第二把错开，一小段名字正好见光。
  const l=R(12+96*ramp(f,0,46)),r=R(233-91*ramp(f,17,46)-120*ramp(f,76,95))
  for(let j=0;j<34;j++){
   const y=58+2*j+dy,x=R(18+j*.4)
   const c=pick([0xcea993,0xf7d899,0xecba8d,0xf3c997])
   q(x,y,max(0,l-x-ri(8,17)),2,c);q(r+ri(4,15),y,156,2,c)
  }
  for(let x of [45,62,74,175,193,207])if(x<l-7||x>r+9)q(x,126+dy,2,ri(3,12),G)
  if(f<a){
   // 罩住原本的刻痕，刷毛分开才看得清。
   for(let j=0;j<61;j++){
    let col=j%17===0?K:j%3?0x783640:0x854249
    shadeBox(99,65+j+dy,51,1,col,1-ramp(f,36,a))
   }
  }
  for(let i=0;i<2;i++){
   const x=R(i?r+29*stay(17,8):l-28*stay(17,8)),y=R(58+(i?5:-4)+dy+(k?27*sin((f-a)*.11):14*cos(f*.22)))
   const pos=x+(i?19:-19)
   rod(pos,y-1,pos+(i?33:-42),y-25,5,K);rod(pos,y-2,pos+(i?33:-42),y-26,3,S)
   path(D,pos,y+1,pos,y-14,x,y-14,x,y-6)
   path(H,pos+1,y,pos+1,y-15,x+1,y-15,x+1,y-6)
   const hand=pos+(i?25:-32)
   rod(hand,y-22,hand+(i?41:-48),y-(i?41:53),9,D)
   rod(hand,y-23,hand+(i?41:-48),y-(i?41:53),7,i?A:T)
   for(let t=0;t<4;t++){
    let hx=hand+(i?-1:1)*t*3
    rod(hx,y-17,hx-5,y-24,3,K);rod(hx,y-18,hx-5,y-25,2,J)
   }
   panel(x-13,y-8,26,68,I,A,H,T)
   q(x-11,y-6,22,60,G)
   for(let j=0;j<42;j++)q(x+ri(-10,7),y+ri(-7,52),ri(2,3),ri(2,9),pick([U,J,0xf7daaf]))
   q(x-6,y-13,13,6,B);q(x-5,y-13,8,3,H)
  }
  water(f,137+dy)
  for(let i=0;i<61;i++){
   let x=ri(0,248),y=136+dy+R(sin(x*.2+f*.1)*3)
   q(x,y,ri(1,9),1,i%2?A:H)
  }
  if(k)glint(125,75+dy,3)
  rain(f,88)
 }
 // 16 夜邮车。钳封孔里穿着的不是铜丝。
 play[15]=(f,a,b,k,stay)=>{
  bkg(T,S)
  for(let j=0;j<5;j++){
   let x=R(mod(j*61-f*4,302))-38
   panel(x,9,58,87,I,W,N,D)
   for(let i=0;i<9;i++)q(x+4,22+7*i,ri(16,51),1,i%3?B:S)
   for(let u=0;u<3;u++)q(x+7+10*u,36,7,12,G)
  }
  q(0,93,250,80,K)
  for(let i=0;i<9;i++){
   let x=ri(0,210),y=ri(97,135)
   panel(x,y,75,48,K,J,0xb87b60,W)
   path(K,x+2,y+3,x+39,y+28,x+72,y+2)
   q(x+54,y+4,15,12,V);q(x+57,y+5,8,5,G)
  }
  const d=stay(49,8),dx=R(184-58*d),by=R(28+55*d)
  lamp(dx,by-9,f)
  e(dx,by+1,11,14,U);mist(dx,by+3,96,80,G,.6)
  for(let j=0;j<8;j++){
   let x=-14+j*32,y=R(155+sin(j)*10)
   rod(38+21*j,166,x,y,24,T)
  }
  poly(D,49,-2,85,-2,114,55,173,-2,203,0,149,78,193,152,179,174,84,174,59,150,98,81)
  for(let j=0;j<3;j++){
   const x=99+j*24,c=j===0?B:j===1?A:T
   rod(66+60*j,-8,x,74,14,D);rod(65+60*j,-8,x,74,11,c)
   rod(x,70,71+53*j,166,18,D);rod(x,70,71+53*j,166,15,c)
   line(x-7,69,76+53*j,164,H)
  }
  for(let j=0;j<2;j++){
   rod(85,59+12*j,170,62+12*j,5,K);rod(86,58+12*j,170,61+12*j,3,J)
   for(let n=0;n<15;n++)line(86+6*n,55+12*j,83+6*n,61+12*j,W)
  }
  ring(125,88,34,32,D,A,4);ring(124,87,30,28,H,B,2)
  for(let j=0;j<36;j++){
   let r=TAU*j/36;line(125+23*sin(r),87+22*cos(r),125+26*sin(r),87+25*cos(r),A)
  }
  signage(113,69,'夜邮',N);micro(114,100,'16-03',D)
  ring(125,87,9,8,D,T,2);e(125,87,5,5,mix(I,U,k?1:d*.27))
  const drop=R(121*ramp(f,91,99))
  path(I,27,37+drop,56,38+drop,82,47+drop,102,77+drop,124,87+drop,139,115+drop,181,147+drop,230,154+drop)
  if(k){
   for(let j=0;j<6;j++){let t=f*.08+j*.93;line(125+6*cos(t),87+6*sin(t),125+23*cos(t),87+23*sin(t),G)}
   glint(125,87,9);mist(125,87,50,52,G,.48)
   line(120,84,129,89,K)
  }
  panel(60,133,56,31,K,J,0xd5a37b,W);signage(65,138,'退回原处',K);q(67,156,40,1,K)
  e(91,136,2,2,D);line(88,135,109,110,D)
 }
 // 17 最后一张纸。十七扇暗窗，只有火焰没有倒向两边的一刻，能看到背面的名字。
 play[16]=(f,a,b,k,stay)=>{
  shore(f,120);shadeBox(0,0,250,145,N,.6)
  for(let j=0;j<17;j++){
   let x=16+floor(j%7)*33,y=8+24*floor(j/7)
   q(x,y,23,18,D);q(x+1,y+1,19,14,W)
   if(j<=f/5+3)q(x+2,y+2,17,12,G)
   q(x+4,y,3,15,K);q(x+13,y,2,15,K)
  }
  q(0,70,250,5,I);timber(101,0,250,K)
  const d=stay(18,18)
  e(64,153,42,11,I);e(63,149,33,9,J);e(63,146,27,7,W)
  panel(49,83,30,66,D,S,J,K);q(53,87,10,56,G)
  for(let i=0;i<6;i++)rod(53+4*i,84,53+4*i,ri(91,112),2,i%2?G:U)
  e(63,84,14,4,G);q(62,75,2,10,D)
  const lean=k?0:R((1-d)*(f<a?1:-1)*(25+5*sin(.4*f))),tip=43+R(6*sin(f*.51)*(1-d))
  poly(Rd,62,79,52,73,53+lean*.5,61,64+lean,tip,71+lean*.6,62,74,72,69,80)
  poly(G,62,79,54,73,65+lean,tip+6,69,73,66,80);e(63,75,4,6,U)
  mist(64+R(lean*.5),67,84,100,J,.5)
  const x=R(98+3*sin(f*.11)*(1-d)),y=R(43+4*sin(.19*f)*(1-d))
  poly(D,x+1,y+4,x+131,y+10,x+128,y+119,x-3,y+111)
  poly(0xd69869,x,y,x+129,y+6,x+125,y+114,x-4,y+107)
  poly(0xffda98,x+1,y,x+121,y+5,x+118,y+110,x-4,y+107)
  for(let i=0;i<8;i++)line(x+12,y+17+10*i,x+108,y+21+10*i,0xb07967)
  for(let t=0;t<3;t++)q(x+14,y+11+18*t,ri(47,76),3,0xb17b5d)
  q(x+13,y+86,45,2,W)
  if(k){
   mist(155,101,68,56,U,.79)
   for(let j=0;j<2;j++){
    const x0=132+j*3,y0=84+j*3,w=48-j*6,h=36-j*6
    q(x0,y0,w,1,V);q(x0,y0+h-1,w,1,V);q(x0,y0,1,h,V);q(x0+w-1,y0,1,h,V)
   }
   signage(142,96,'小满',V,4);signage(143,96,'小满',V,4)
   q(132,93,4,2,G);q(172,117,3,1,G)
  }else mist(135,104,74,68,J,d*.42)
  rod(254,157,x+117,y+76,14,K);rod(250,155,x+117,y+76,12,S)
  rod(x+120,y+76,x+102,y+57,8,K);rod(x+120,y+74,x+102,y+56,7,J)
  q(x+98,y+51,8,5,0xffc48b)
  for(let j=0;j<3;j++)rod(x+123,y+47+7*j,x+136,y+54+7*j,4,j%2?W:S)
  mist(99,105,68,78,G,.09)
 }
