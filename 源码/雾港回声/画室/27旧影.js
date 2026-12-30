// 十七段口述旧影。镜头和当前街区同规格，灯光、机械和人物的相位来自同一格号。
// 旧影的墨色偏酒红，室外用雨蓝。每格从底开始画，可反向、跳格和在纸上裁出底片。
const recollect=(()=>{
 const D=0x171226,N=0x29213c,T=0x41334c,B=0x484c77,A=0x7988aa,H=0xbed2da,
  K=0x5c2f3c,W=0x8f4744,S=0xc1694b,J=0xec995e,G=0xffcf79,U=0xfff0b5,
  V=0xc03b33,Rd=0xf35637,I=0x0d0c1c
 const play=[]
 const q=(x,y,w,h,c)=>box(x,y,w,h,c),dot=(x,y,c)=>p(x,y,c)
 const e=(x,y,a,b,c)=>oval(x,y,a,b,c)
 const ring=(x,y,rx,ry,c,inside,t=1)=>{e(x,y,rx,ry,c);e(x,y,rx-t,ry-t,inside)}
 function rod(x,y,u,v,r,c){
  const l=hypot(u-x,v-y)||1,dx=(v-y)*r/l,dy=(x-u)*r/l
  poly(c,x+dx,y+dy,x-dx,y-dy,u-dx,v-dy,u+dx,v+dy);e(x,y,r,r,c);e(u,v,r,r,c)
 }
 function mist(x,y,w,h,c,a){
  x=R(x);y=R(y);let t=max(0,y-h),b=min(173,y+h),l=max(0,x-w),r=min(250,x+w)
  for(let v=t;v<b;v++){
   const p=1-((v-y)/h)**2
   for(let u=l;u<r;u++){
    const d=p-((u-x)/w)**2;if(d<=0)continue
    const i=u+250*v;frame[i]=mix(frame[i],c,a*d*d)
   }
  }
 }
 function glint(x,y,r,c=U){
  mist(x,y,r*3,r*3,G,.34);line(x-r,y,x+r,y,c);line(x,y-r-1,x,y+r+1,c)
  if(r>2)e(x,y,1,1,c)
 }
 function bkg(a,b,k=0){
  for(let y=0;y<173;y++)q(0,y,250,1,mix(a,b,y/172))
  for(let i=0;i<200;i++){let x=ri(0,246),y=ri(0,172);q(x,y,ri(2,13),1,mix(read(x,y),i%2?G:D,k||.045))}
 }
 function timber(y,a=0,b=250,col=W){
  for(let j=y;j<173;j+=22){
   q(a,j,b-a,22,col);q(a,j,b-a,2,D);q(a,j+2,b-a,1,mix(col,U,.26))
   for(let k=0;k<(b-a)*.32;k++){
    let x=ri(a,b-7),v=ri(j+3,j+20)
    q(x,v,min(b-x,ri(3,51)),1,mix(col,k%3?N:J,rng()*.31))
   }
  }
 }
 function shore(f,y=115){
  bkg(0x202442,0xd99283)
  for(let i=0;i<18;i++){
   let x=ri(-20,230),v=ri(8,68)
   q(x,v,ri(40,80),3,mix(read(112,v),0xeac9ad,.1))
  }
  for(let j=0;j<3;j++){
   let col=[0x55527b,0x393554,0x211d39][j]
   for(let x=-10;x<250;){
    let w=ri(11,27),v=y-ri(16,51)+j*7
    q(x,v,w,y-v,col)
    if(rng()<.48)poly(col,x-2,v,x+w/2,v-9,x+w+3,v)
    if(rng()<.4)q(x+4,v-13,2,14,col)
    for(let u=3;u<w-3;u+=5)for(let k=v+3;k<y-3;k+=7)
     if(rng()>.63)q(x+u,k,2,3,pick([J,G,S,A]))
    x+=w-1
   }
  }
  water(f,y)
 }
 function water(f,y=133){
  if(y>=173)return
  q(0,y,250,173-y,0x34385f)
  for(let k=0;k<(173-y)*6;k++){
   let x=mod(ri(0,269)+R(sin(f*.16+k)*3),270)-14,b=ri(y,172)
   const t=abs(x-180)<ri(6,28)?[0xe59a7c,G,S,0xa66d76]:[B,A,T,N,0x595f85]
   q(x,b,ri(1,16),1,pick(t))
  }
 }
 function rain(f,a=65){
  let save=seed;seed=1838
  for(let j=0;j<a;j++){
   let z=ri(1,4),y=mod(ri(1,206)+floor(f*(z+1)*.92),208)-20,x=mod(ri(1,276)-floor(f*z*.31),276)
   for(let i=0;i<z*2;i++)glaze(x-floor(i/3),y+i,H,.19+z*.05)
  }
  seed=save
 }
 function glyphPanel(x,y,w,h,col,word,pen=U){
  panel(x,y,w,h,D,J,col,K);signage(x+R((w-12*word.length)/2),y+R((h-12)/2),word,pen)
 }
 function bolt(x,y,r=3){
  e(x+1,y+2,r+1,r+1,I);e(x,y,r,r,A);e(x-1,y-1,r-1,r-1,H);line(x-r+1,y+1,x+r-1,y-1,T)
 }
 function lamp(x,y,f,col=G){
  q(x-1,-2,3,y+1,D)
  e(x,y+6,8,10,col);e(x-2,y+6,5,8,U)
  poly(D,x-14,y+3,x-7,y-6,x-4,y-12,x+4,y-12,x+8,y-6,x+14,y+3)
  q(x-14,y+2,29,2,W);q(x-11,y+4,21,1,U)
  mist(x,y+9,63,53,col,.35+sin(f*.15)*.045)
 }
 function board1979(z,f){
  windowTo();board=frame;seed=1743+z.i*571
  const [a,b]=z.mark,k=f>=a&&f<=b,stay=(rise=14,fall=14)=>ramp(f,a-rise,a)*(1-ramp(f,b,b+fall))
  play[z.i](f,a,b,k,stay)
  windowTo()
  // 遮幅在最外三格，片上划痕随片走，不另作放大。
  for(let y=0;y<173;y++){
   let d=((y-85)/109)**2
   for(let x=0;x<250;x++){
    let n=((x-125)/154)**2+d,v=x+250*y
    if(n>.49)frame[v]=mix(frame[v],I,(n-.49)*.62)
   }
  }
  seed=1979+f*231+z.i*79
  for(let i=0;i<123;i++)glaze(ri(2,248),ri(1,171),i%3?U:D,.13)
  if(f%19<3){
   const x=ri(28,234)
   for(let j=0;j<172;j++)if(rng()>.3)glaze(x,j,G,.14)
  }
  for(let x of [0,249])for(let y of [0,172]){
   let a=x?-1:1,b=y?-1:1
   poly(I,x,y,x+7*a,y,x,y+7*b)
  }
  return frame
 }
