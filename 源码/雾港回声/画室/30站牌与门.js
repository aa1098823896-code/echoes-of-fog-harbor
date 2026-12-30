 // 09 风把站牌掀过来。背面石榴花朝下。
 play[8]=(f,a,b,k,stay)=>{
  shore(f,132)
  poly(D,167,173,335,173,72,72,53,72)
  for(let t of [0,1]){
   const x=177+t*114
   for(let i=0;i<3;i++)line(x+i,173,63+t*5,73,i===2?A:0xa07570)
  }
  for(let j=0;j<5;j++){
   let x=26+j*41
   if(j%2===0){q(x,32,3,96,D);q(x-7,31,19,3,N)}
   path(D,x-48,27,x-15,33,x+32,33,x+46,41,x+74,48)
  }
  lamp(213,32,f)
  function car(x,y){
   panel(x,y,161,77,D,H,J,N)
   q(x+2,y+44,157,29,V);q(x+3,y+62,156,2,S)
   q(x-3,y-3,167,6,I);q(x+4,y-5,153,2,B)
   for(let j=0;j<6;j++){
    let u=x+6+j*25
    panel(u,y+6,22,35,D,W,G,K);q(u+2,y+11,17,3,J)
    e(u+9,y+24,5,6,T);e(u+11,y+36,9,8,T)
    q(u+1,y+40,20,3,D)
   }
   for(let x0 of [x+15,x+135]){e(x0,y+74,12,11,D);bolt(x0,y+76,5)}
   ring(x+5,y+47,6,6,K,U);mist(x,y+48,63,54,G,.7)
   path(N,x+55,y-4,x+86,y-19,x+41,y-33,x+116,y-33)
  }
  car(R(262-227*ramp(f,66,102)),70)
  rain(f,216)
  rod(124,28,124,162,6,I);q(120,28,3,131,B);q(124,123,1,36,A)
  e(124,156,19,5,N);q(109,144,31,12,D);e(124,144,15,6,B);e(124,144,10,4,N)
  const w=R(52*(1-stay(24,22))),front=w>=26,width=max(4,abs(w-26)*2),x=125-width
  rod(59,75,59,91,3,D);rod(191,75,191,91,3,D)
  rod(56,76,194,76,3,I);line(55,74,194,74,A)
  panel(x-3,29,width*2+7,88,I,S,W,D)
  for(let u=0;u<5;u++)q(x-1,31+u*17,width*2+3,1,S)
  windowTo(x,32,width*2,82)
  panel(125-width,32,width*2+1,82,D,J,front?0x363451:0xdeb278,K)
  q(x+2,35,2,74,front?B:G);q(121+width,35,2,74,front?B:K)
  if(front){
   q(88,50,75,1,A);q(88,91,75,1,A)
   for(let u=0;u<2;u++){
    ring(109+32*u,71,14,14,A,N,2)
    signage(103+32*u,65,'桥东'[u],U)
   }
   micro(103,40,'28  >  07',G);signage(117,96,'站',H)
  }else{
   for(let j=0;j<60;j++)q(ri(78,170),ri(39,109),ri(2,13),1,0xd29965)
   rod(162,39,138,46,3,K);rod(138,46,124,64,2,K)
   poly(0x4e434c,135,51,112,39,91,43,111,53,123,54)
   line(96,43,131,52,S)
   poly(T,138,52,157,51,175,61,156,64);line(139,53,169,60,B)
   for(let j=0;j<6;j++)e(124+R(sin(j*TAU/6)*14),74+R(cos(j*TAU/6)*10),10,12,j%2?V:0x9e2a30)
   poly(V,102,75,110,63,136,61,146,79,140,90,144,97,132,94,126,102,119,94,105,98,112,88)
   e(124,76,14,13,Rd);e(124,80,10,9,K)
   for(let j=0;j<6;j++){
    let u=R(115+j*4)
    line(123,80,u,89+j%3,W);e(u,89+j%3,1,1,G)
   }
   path(J,101,73,106,64,111,66,119,57,130,59)
  }
  for(let u of [x+7,117+width])for(let y of [40,105])bolt(u,y,2)
  windowTo()
  if(k)glint(116,92,3)
  for(let j=0;j<7;j++){
   let x=mod(77*j+f*(j%4+1)*2,289)-15,y=58+R(48*sin(j*7+f*.11))
   poly(j%2?V:J,x,y,x+4,y-4,x+12,y-1,x+6,y+1)
  }
 }
 // 10 戏偶工坊。每节木指用两根铰链收合，发条跟手掌一起抬起。
 play[9]=(f,a,b,k,stay)=>{
  timber(0)
  for(let j=0;j<3;j++){
   const x=20+j*92
   q(x-16,16,51,105,K)
   for(let t=0;t<8;t++){q(x-14+6*t,16,2,102,D);q(x-13+6*t,20,1,79,W)}
   e(x+8,52,15,18,0x5d3441);e(x+8,50,13,14,0xbb6553)
   e(x+4,50,2,3,D);e(x+13,50,2,3,D);q(x+4,59,9,1,K)
   poly(T,x-11,90,x,68,x+17,66,x+24,90);poly(V,x-6,40,x+3,20,x+21,41);q(x-7,40,31,3,J)
   q(x-11,91,34,4,W)
  }
  shadeBox(0,0,250,134,N,.49)
  timber(126,0,250,0x613343)
  lamp(204,25,f)
  for(let u of [41,210]){
   let a=R(sin(f*.14+u)*2)
   rod(u-10,158,u+6,113+a,3,D);rod(u-10,158,u+6,113+a,1,S)
   rod(u+4,113+a,u+12,95+a,4,N);rod(u+4,113+a,u+12,95+a,2,J)
  }
  const lift=stay(26,14)
  const turn=R(11*sin(f*.1)*lift),v=R(24*(1-lift))
  const px=125+turn,py=88+v
  const joint=(x,y,x2,y2,r)=>{
   rod(x,y,x2,y2,r+1,D);rod(x,y,x2,y2,r,W);rod(x-1,y-1,x2-2,y2-1,r-2,J)
   line(x-3,y-3,x2-2,y2-3,G);e(x,y,4,4,K);bolt(x,y,2)
  }
  rod(122,167,px,105+v,24,D);rod(122,166,px,106+v,21,W);rod(119,166,px-4,112+v,15,S)
  q(96,145,56,28,T);panel(96,140,56,13,D,H,B,N);for(let j=0;j<5;j++)q(100+j*10,143,4,6,A)
  poly(K,px-24,py+8,px-29,py-20,px-17,py-29,px+22,py-22,px+26,py,px+15,py+21,px-9,py+21)
  poly(J,px-22,py+7,px-27,py-19,px-17,py-27,px+20,py-20,px+21,py-1,px+11,py+17,px-9,py+15)
  for(let j=-3;j<4;j++)line(px+j*5,py-16,px+j*4,py+6,0xc16a46)
  path(K,px-21,py-7,px-8,py-4,px+14,py-9);path(S,px-12,py-1,px,py+6,px+9,py+10)
  joint(px-19,py+7,px-32-12*lift,py-3,8);joint(px-32-12*lift,py-3,px-17-36*lift,py-22,7)
  for(let j=0;j<4;j++){
   const x=px-20+13*j,y=py-17+abs(j-1)*2,t=lift*(j===3?.94:1)
   const a=(j-1)*.12*t+(1-t)*.38,dx=sin(a),dy=-cos(a),l=j===1?24:j===0?22:j===2?21:15
   const ux=x+dx*l,v0=y+dy*l
   const b=2.75*(1-t)+a,x1=ux+sin(b)*l*.83,y1=v0-cos(b)*l*.83
   const c=PI*(1-t)+a,x2=x1+sin(c)*l*.52,y2=y1-cos(c)*l*.52
   joint(x,y,ux,v0,6);joint(ux,v0,x1,y1,6);joint(x1,y1,x2,y2,5)
  }
  if(lift>.22){
   const x=px-3,y=py+21+R(lift*5),rx=R(6+abs(sin(f*.19))*3)
   ring(x,y,10,8,I,W,2);rod(x,y-2,x,y+12,4,K);rod(x,y-1,x,y+12,2,G)
   for(let j of [-1,1]){
    ring(x+j*rx,y+14,rx+2,8,D,J,2)
    ring(x+j*rx,y+12,rx,7,G,K,3)
   }
   if(k)glint(x+rx,y+5,5)
  }
  mist(120,71,91,91,G,.1)
 }
 // 11 平铺的门板成了桥。活页沿着门槛转，原位留下孩子的身高线。
 play[10]=(f,a,b,k,stay)=>{
  shore(f,84)
  for(let x of [7,192]){
   panel(x,-4,58,154,D,V,W,K)
   for(let j=0;j<5;j++)q(x+4+j*11,0,4,142,K)
  }
  rain(f,188)
  q(45,0,153,10,D)
  for(let x of [46,185]){q(x,0,15,143,N);q(x+6,0,3,143,S)}
  for(let j=0;j<14;j++)q(186,38+j*6,7+3*(j%3),1,j%4?H:Rd)
  let y=R(8+133*ramp(f,62,86)),u=R(39*ramp(f,70,96))
  if(y<141){
   windowTo(58,y,127,144-y)
   for(let j=0;j<5;j++){
    const x=58+j*26
    panel(x,y,26,143,D,S,W,K)
    for(let i=0;i<31;i++)q(x+ri(2,23),y+ri(3,133),1,ri(4,30),i%2?0x6e3741:0xa85843)
   }
   for(let t of [y+21,y+96]){
    panel(59,t,124,21,D,S,0xb45e43,K)
    for(let l=0;l<53;l++)q(ri(64,163),ri(t+1,t+19),ri(1,19),1,l%3?W:J)
   }
   glyphPanel(101,y+7,35,21,K,'十七')
   panel(145,y+54,23,59,D,W,K,N);e(157,y+68,10,11,D);e(156,y+68,9,9,A)
   rod(157,y+68,126,y+67,5,I);rod(156,y+67,126,y+66,4,A);line(126,y+64,157,y+65,H)
   e(156,y+80,3,3,D);q(155,y+80,3,7,D)
   if(f<=62){
    e(156,111,7,7,D);bolt(156,110,5);if(k)glint(153,106,3)
   }
   windowTo()
  }
  if(y>103){
   for(let j=0;j<6;j++){
    let a=60+21*j
    poly(j%2?W:0xa25e4a,a,142,a+20,142,a+20+u*(j-2)/2,142+u,a+u*(j-3)/2,142+u)
    line(a,142,a+u*(j-3)/2,142+u,K)
   }
   line(62,143,184,143,J)
   for(let j=0;j<3;j++)q(57+j*13,147+j*9,127-j*15,2,S)
   if(f>86){
    let u=(f-87)/13,x=R(9+u*238)
    for(let t=0;t<2;t++){
     let xx=x+11*t,dy=R(sin(u*PI*3+t*PI)*21),hh=142-7*max(0,cos(u*PI*3+t*PI))
     const coat=t?N:D
     rod(xx,43,xx+dy*.6+6,94,10,coat);rod(xx+dy*.6+6,94,xx+dy,hh-4,8,coat)
     line(xx+6,61,xx+dy*.6+13,95,T);line(xx+dy*.6+13,95,xx+dy+6,hh-11,T)
     e(xx+dy+5,hh,12,6,I);line(xx+dy-7,hh+5,xx+dy+16,hh+5,W)
    }
    poly(N,x-14,-1,x+25,-1,x+30,63,x+1,67,x-26,61)
    path(B,x+22,1,x+18,26,x+28,60,x-5,64,x-23,59)
    line(x,12,x-9,60,T);line(x+6,29,x+10,65,T)
    rod(x-12,-7,x-4,30,6,D);e(x-4,35,5,7,S)
    path(K,x-5,33,x-16,50,x+13,50,x+1,34)
    panel(x-19,45,39,25,D,S,W,K);bolt(x-2,50,3)
   }
  }
  for(let j=0;j<7;j++){
   let d=ramp(f,j===6?62:j*4,j===6?78:j*4+10)
   let x=[73,113,171,85,128,177,157][j],v=[38,38,38,114,114,114,111][j]
   if(!d&&j<6)bolt(x,v,4)
   else if(d>0){
    let h=R(v+(158-v)*d-33*sin(d*PI)),r=x+R((j%2?-1:1)*d*(34+j*3))
    rod(r,h,r+10*d,h+4,1,A);bolt(r,h,3)
   }
  }
  mist(153,101,53,62,G,.1)
 }
 // 12 一双筷子分别由两个人握着。豆腐在交叉处摇晃，落汤时溅起一圈油点。
 play[11]=(f,a,b,k,stay)=>{
  bkg(T,W)
  for(let j=0;j<15;j++){let x=j*18;q(x,0,12,91,T);if(j%3===0)q(x+3,0,3,94,A)}
  lamp(125,19,f)
  timber(85)
  for(let j of [-1,1]){
   const x=125+j*111
   e(x,65,27,34,D);e(x-j*5,65,22,29,j<0?J:S)
   e(x-j*22,70,7,5,S);e(x-j*15,61,2,3,I)
   poly(N,x-24,57,x-14,33,x+12,32,x+24,45,x+26,59,x+9,51,x+2,56,x-11,50)
   line(x-j*20,80,x-j*13,78,K)
   if(f>78){e(x-j*18,78,6,4,K);q(x-j*18-2,75,5,2,U);line(x-j*16,63,x-j*12,60,D)}
   e(x,104,37,19,j===1?B:K)
   q(x-j*11,118,19,22,H)
  }
  e(122,157,78,9,K)
  poly(D,49,130,202,130,170,160,80,160)
  e(125,128,78,24,A);e(125,130,74,21,H)
  e(125,126,70,19,W);e(125,130,69,17,S)
  for(let n=0;n<30;n++){
   let j=ri(-51,51)
   e(125+j,129+ri(-11,11),ri(1,4),1,n%2?G:V)
  }
  for(let j of [-1,1])for(let t=0;t<24;t++){
   let x=125+22*j+R(5*sin(f*.12+.18*t+j)),y=114-3*t+R(sin(f*.18))
   for(let u=0;u<6;u++)glaze(x+u,y,H,.19)
  }
  const d=stay(18,9),y=R(125-23*d+(k?2*sin(f*.29):0)),x=125+R(sin(f*.32)*2*d)
  for(let j of [-1,1]){
   let u=R(125+(d*10-24)*j+R(8*sin(f*.35+j)*(1-d))),v=R(y-1+sin(f*.2+j)*(1-d)*8)
   let a=125-j*85,b=R(27+12*d)
   rod(a,b,u,v,3,D);rod(a,b,u,v,2,W);line(a,b-1,u,v-1,G)
   let hx=a+j*12,hy=b+14
   rod(a-j*21,103,a-j*8,b+49,13,N)
   rod(a-j*8,b+49,hx,hy,9,D);rod(a-j*8,b+48,hx,hy,8,S)
   rod(a-j*22,101,a-j*7,b+45,11,j<0?B:0x994947)
   line(a-j*17,108,a-j*3,b+54,j<0?A:W)
   rod(a-j*12,b+36,a+j*3,b+46,4,N)
   for(let i=0;i<4;i++){
    rod(hx+i*3*j,hy+i*3,hx+i*3*j+7*j,hy+i*3-10,4,K)
    rod(hx+i*3*j,hy+i*3,hx+i*3*j+7*j,hy+i*3-10,3,J)
   }
   rod(hx-j*3,hy+7,hx+j*15,hy+4,4,S)
  }
  poly(K,x-13,y-5,x+7,y-11,x+13,y-4,x+13,y+9,x-6,y+14,x-13,y+8)
  poly(G,x-11,y-4,x+11,y-4,x+11,y+8,x-6,y+12,x-11,y+7)
  poly(U,x-12,y-5,x+5,y-10,x+11,y-4,x-5,y+1)
  poly(J,x-11,y-4,x-5,y+1,x-6,y+11,x-11,y+6);q(x+3,y+3,3,2,J)
  if(f>70&&f<91)for(let n=0;n<19;n++){
   let t=ramp(f,73,89)
   e(126+R((8+3*n)*(n%2?1:-1)*t),129-33*sin(PI*t)*abs(sin(n)),2,2,G)
  }
  if(k)glint(x+6,y-8,3)
 }
