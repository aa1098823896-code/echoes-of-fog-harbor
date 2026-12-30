// 不经监视器，整幅屏幕变成一扇有木框的车窗。行车、制动、灯影与吊环摆角共用车速。
const nightRail=0x19142a,poleRail=0x493047
function lineOfTram(i,t,clock,v=0,brake=0){
 let d=clock/60,glow=clamp(0,(d-16)/2.9,1),night=clamp(0,(d-18.4)/1.8,1)
 const shift=(a,b,c)=>mix(mix(a,b,glow),c,night)
 const sky=shift(0x605575,0x6b3a68,0x201f40),low=shift(0xffe2b2,0xffa464,0xbe5463)
 seed=451+i*325
 for(let y=0;y<141;y++)box(0,y,W,1,gradient([[0,sky],[40,mix(sky,low,.32)],[82,low],[121,shift(0xffcd86,0xff7e56,0x733c61)],[145,0x3e2846]],y))
 let sunX=R(315+62*sin(i*.94)-mod(t*.9,85)),sunY=R(54+glow*29-night*34)
 oval(sunX,sunY,22,22,night>.7?0xffefc9:0xffea8c)
 if(night>.7)oval(sunX-9,sunY-7,20,20,mix(sky,low,.33))
 lampBloom(sunX,sunY,87,63,0xffc96d,night>.7?.18:.62)
 for(let j=0;j<83;j++){
  let x=ri(0,548),y=ri(26,107),n=ri(9,57),c=mix(read(11,y),0xffcfac,ri(8,33)/100)
  x=mod(x-R(t*1.25),548)-58
  box(x,y,n,2,c);box(x+6,y-2,n*.47,2,c);box(x-9,y+3,n*.75,1,c)
 }
 if(night>.7)for(let j=0;j<27;j++)p(ri(12,469),ri(14,49),0xffefce)
 for(let x=0;x<480;x++){
  const a=x+i*237+t*2
  let h=R(97+10*sin(a*.027)+8*sin(a*.053)+2*cos(a*.179))+ri(-1,0)
  box(x,h,1,133-h,shift(0xb7847a,0xb45655,0x543357))
 }
 const far=shift(0x985a62,0x8a4353,0x432644),mid=shift(0x663955,0x65304d,0x342244)
 for(let j=0;j<34;j++){
  let u=R(mod(j*18-t*4,612)-21),h=ri(75,125),w=ri(11,24),col=j%2?mid:far
  box(u,h,w,146-h,col);box(u-2,h,w+4,3,col)
  if((i+j)%4===0){box(u+3,h-13,1,13,col);box(u,h-10,8,1,col)}
  if((i+j)%7===1){box(u+w-5,h-12,4,15,col);box(u+w-6,h-14,6,2,col)}
  for(let v=h+4;v<127;v+=7)for(let k=3;k<w-2;k+=5)if(rng()<.54)box(u+k,v,2,3,rng()<.43?0xffbe76:0xaa6262)
 }
 // 各街的高处一晃而过，停车时能看清山线或海线。
 for(let k=0;k<2;k++){
  let x=R(mod(235+k*328+i*37-t*9,656))-40
  if(k===1){
   if(i===3||i===6||i===11)gantry(x,77,56,130)
   else if(i===4||i===7){box(x,63,20,72,far);box(x+8,45,4,18,far);box(x+3,51,15,4,far)}
   else{box(x,71,33,57,far);poly(mid,x-4,71,x+16,48,x+37,71);box(x+15,38,2,13,far);box(x+15,38,12,6,0xd64227)}
  }else if(i===0||i===10||i===5){
   poly(mid,x-12,124,x-6,58,x+7,58,x+12,124)
   box(x-9,76,18,15,0x9b4e56);box(x-10,58,21,5,nightRail)
   box(x-7,46,15,12,nightRail);box(x-5,48,10,7,0xffd778)
   poly(nightRail,x-11,46,x,36,x+12,46);box(x,32,1,11,nightRail)
   lampBloom(x,51,30,12,0xffbb53,.51+.21*sin(t*1.9))
  }else if(i===1||i===8){
   for(let l=0;l<82;l++)for(let n of [-1,1])p(x+R(n*l/6),33+l,mid)
   for(let l=0;l<6;l++)line(x-l,34+l*12,x+l*2+1,39+l*12,mid)
   box(x,23,1,87,mid);p(x,25,0xff4d29);lampBloom(x,25,7,7,0xff3542,.45)
  }else{
   for(let n=0;n<3;n++){
    let h=56+n*9
    box(x+15*n,h,9,123-h,mid);box(x+15*n-1,h,11,4,nightRail);box(x+15*n,h+10,8,5,0xcb6c54)
    for(let j=1;j<7;j++)oval(x+15*n+3-j*6,h-4-3*j+R(sin(t+j)*2),4+j*2,2+j,blendRail(far,low,.3+.08*j))
   }
  }
 }
 const water=shift(0xbb806d,0xba5c58,0x482444)
 box(0,127,480,59,water)
 for(let j=0;j<380;j++){
  const u=R(mod(ri(1,520)-t*13,520))-20,y=ri(127,182)
  box(u,y,ri(2,20),1,abs(u-sunX)<ri(10,44)?0xffc973:rng()<.5?mid:0xd37c6a)
 }
 for(let j=0;j<6;j++){
  let u=R(mod(t*14+j*59+i*2,555))-32,y=R(50+12*sin(j*9+t*.32)),h=R(2.2*sin(j+t*4))
  path(mid,u-5,y+h,u-2,y+1,u,y+2,u+2,y,u+5,y+h)
 }
 for(let j=0;j<10;j++){
  const u=R(mod(j*70-t*29,700))-22
  box(u,146,4,20,nightRail);box(u-2,145,8,3,poleRail)
 }
 box(0,149,480,2,poleRail);box(0,159,480,3,poleRail)
 if(!brake){
  for(let j=0;j<2;j++){
   let u=R(mod(550+j*473-t*106,946))-25
   path(nightRail,u-44,77,u,36,u+27,56);box(u-2,0,6,174,nightRail)
   box(u+3,0,2,174,mid);box(u-8,29,22,4,nightRail)
   box(u-4,67,9,26,0xad5443);box(u-4,71,9,3,0xf7b567)
  }
  for(let i=0;i<3;i++){
   let dx=R(mod(t*146+i*92,935)),x=480-dx
   if(x<-100)continue
   box(x,110,4,64,nightRail);box(x-4,105,12,14,nightRail);box(x-2,107,8,9,0xffde82)
   lampBloom(x+2,111,38,37,0xff9b46,.41)
  }
 }
}
function blendRail(a,b,k){return mix(a,b,k)}
function tramFrames(t,car,ride,shade=false){
 const bronze=0xb96640,dark=0x211527,amber=0xeea95d
 // 玻璃色、铝合金滑轨和核桃木护板。
 for(let j=0;j<480;j++)for(let k=0;k<165;k++){
  const h=j+floor(k*.38)
  if(h%159<15||h%159>142&&h%159<147)glaze(j,k,0xffe0ba,.093)
 }
 for(let x of [3,195,425]){
  box(x-8,0,17,169,dark);box(x-6,0,12,169,0x643644)
  box(x-4,0,3,169,0x8b4941);box(x-5,0,1,169,0xd88554)
  box(x+3,0,2,169,0x452335);box(x+6,0,2,169,0x181729)
  for(let y of [46,138]){box(x-8,y,17,8,dark);box(x-7,y+1,15,5,bronze);box(x-6,y+2,13,1,amber);screwAt(x,y+3)}
 }
 box(0,0,480,21,0x241324);box(0,1,480,4,0x74323b)
 box(0,5,480,9,0x482038);box(0,15,480,2,0x8e4345)
 box(0,21,480,3,bronze);box(0,23,480,1,0xffbb68);box(0,24,480,3,0x412030)
 box(0,27,480,2,0x1d192d)
 box(0,163,480,91,nightRail)
 for(let j=0;j<6;j++){
  box(0,166+j*10,480,9,j%2?0x813533:0x702837);box(0,166+j*10,480,1,0xb54e35)
 }
 box(0,160,480,10,0x281426);box(0,162,480,3,0x9a5142);box(0,162,480,1,amber)
 box(0,165,480,2,0x593141);box(0,170,480,2,0xf0994a)
 box(432,0,48,204,0x48243c);box(431,0,3,204,0x8e4942);box(434,0,1,204,0xf89f5e)
 for(let x=442;x<480;x+=15){box(x,0,12,204,0x54253a);box(x+1,14,1,172,0x6f3341);box(x+12,0,1,198,0x3b2133)}
 // 吊环、铰链。
 for(let x of [28,174,230,393]){
  let dy=x<190?17:9,h=ui.dim?1:R((ride?.8:1.45)*sin(t*3+x/23)),dx=x+h*2
  box(x-4,13,9,11,nightRail);box(x-2,15,5,5,0xffaf64)
  for(let n=-2;n<=2;n++)line(x+n,18,dx+n,18+dy,n===-1?0xe29555:n===0?0x804142:0x452436)
  const k=26+dy
  for(let a=0;a<41;a++){
   let u=R(dx+8*sin(TAU*a/40)),v=R(k+8*cos(TAU*a/40))
   box(u-1,v-1,3,3,0x3f2335)
  }
  for(let a=0;a<41;a++){
   let u=R(dx+8*sin(TAU*a/40)),v=R(k+8*cos(TAU*a/40))
   p(u,v,a>18?0xf6d39b:0xcd936d)
  }
  box(dx-1,k-11,4,5,dark);box(dx,k-11,2,4,amber)
 }
 if(!shade){
  for(let j=0;j<47;j++){
   const x=R(mod(j*187,427)),y=R(30+mod(j*29+t*(j%3?2:14),121))
   if(x>207&&car>2)continue
   glaze(x,y,0xffdfa5,.4);glaze(x,y+1,nightRail,.27)
  }
 }
 // 前排皮椅
 chamfer(-15,112,190,126,11,0x190e1d);chamfer(-13,114,186,116,9,0x673142)
 chamfer(-12,117,181,115,8,0x9f3c39);box(-6,118,169,2,0xdf5d38)
 for(let j=0;j<7;j++){
  let x=j*25
  box(x,124,1,106,0x551f31);box(x+1,127,2,104,0x7c2430)
  box(x+3,128,1,103,0xc54b39)
  box(x+3,122,17,2,0xb8493c)
  oval(x+14,141,3,2,0x541c32);box(x+12,142,4,1,0xde5431)
 }
 box(0,159,164,3,0x461933)
}
