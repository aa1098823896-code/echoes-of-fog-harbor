// 港湾朝南的窗。图层内部只依赖这卷底片的日期、时间和拍摄地点。
// 旧地点把这两个值隐含在镜头里，离开镜头时复原画笔，天气不得改动桌上物件的纹理。
let airDay=1,airRoom=0
function weatherPane(x,y,w,h,L,t){
 const {rain,wind}=L,keep=seed
 seaFog(x,y+R(h*.19),w,R(h*.8),L,t)
 if(rain>.01){
  seed=939+airRoom
  for(let i=0;i<floor(w*h*rain/110);i++){
   const f=ri(41,89),drift=wind*.073
   const u=x+floor(mod(ri(0,w)+t*f*drift,w+3))-1,v=y+floor(mod(ri(0,h)+t*f,h+3))-2
   const length=ri(2,4)
   for(let j=0;j<length;j++)glaze(u+R(j*drift),v+j,0xf2f1e4,.16+.2*rain)
  }
 }
 if(w<246&&L.wet>.08){
  seed=682+airRoom
  for(let k=0;k<floor(w*h/403);k++){
   const u=x+ri(1,w-2),v=y+R(mod(ri(0,h)+t*pick([.58,0,0,2.37]),h))
   glaze(u,v,0x211633,L.wet*.53);glaze(u,v+1,0xffebb4,L.wet*.86)
  }
 }
 seed=keep
}
function horizon(x,y,w,h,m,t,kind){
 const old=seed,L=daylight(m/60,airDay),{rain,day,warm,wind,clouds,tide}=L,n=(1-day)*(1-.49*warm)
 const tone=(sun,gold,night,gray=0x75839c)=>mix(mix(mix(night,sun,day),gold,warm),gray,(.28+.46*day)*(.36*clouds+.51*rain+.22*L.fog))
 const zen=tone(0x477cb7,0x774071,0x171733,0x5b6081),mid=tone(0x94d0e8,0xec6e59,0x41375f,0x8794ab),dusk=tone(0xffefc9,0xffd772,0xae5c72,0xf8d8c1)
 const far=tone(0x8995b1,0xc65e55,0x593866),near=tone(0x486582,0x803e52,0x292346),dark=tone(0x263e5b,0x452442,0x191832,0x384359)
 const lit=tone(0xffe2a6,0xffb755,0x9387a0),light=tone(0xe8e0bc,0xffc16b,0xffb861,0xffdc93),red=tone(0xb2403a,0xb43e2e,0x913942)
 const z=floor(airRoom/4),expanse=w>=246,water=y+R(h*(expanse?.71:.7)+2-4*tide)
 const sun=x+R(w*(.13+.7*ramp(m,369,1160))),sy=y+R((water-y)*(.91-.86*sin(PI*sat((m-336)/850))))
 const moon=x+R(w*(.24+.61*(L.moon/11))),my=y+R((water-y)*(.82-.51*sin(L.moon/11*PI)))
 const lineSky=[[y,zen],[y+R(h*.38),mid],[water-3,dusk],[water+1,dusk]]
 windowTo(x,y,w,h)
 for(let j=y;j<=water;j++){
  const col=gradient(lineSky,j)
  box(x,j,w,1,col)
  if(warm>.14&&day>.08)for(let i=max(x,sun-42);i<min(x+w,sun+42);i++){
   const hot=max(0,1-((i-sun)/42)**2-((j-sy)/36)**2)
   if(hot>0)p(i,j,mix(col,0xffffb2,warm*hot*hot*.64))
  }
 }
 seed=65+airRoom*8
 if(n>.28){
  for(let i=0;i<w*.51;i++){
   const a=ri(x,x+w),b=ri(y,water-7)
   glaze(a,b,0xfff5ca,n*(1-clouds)*(.56+.33*sin(i+t*1.77)))
  }
  paintMoon(moon,my,expanse?8:5,L,0xffe5ac,n)
 }
 if(day>.22&&clouds<.86&&warm>.11)oval(sun,sy,expanse?10:6,expanse?10:6,mix(0xfffac0,0xe8d2b4,clouds))
 seed=523+airDay*7+airRoom
 for(let j=0;j<w*(.15+clouds*.27);j++){
  const a=x-46+floor(mod(ri(0,w+40)+t*wind*(.13+.05*(j%4)),w+48)),b=ri(y,water-5)
  const body=mix(gradient(lineSky,b),tone(0xdad6da,0xb45964,0x242343,0x4d546b),.37+clouds*.51)
  const rim=mix(body,dusk,.55)
  const len=ri(4,36),high=ri(0,4)
  box(a,b,len,1,rim);box(a+ri(0,3),b+2,len/2,1,rim)
  for(let u=1;u<4;u++){
   const size=max(1,R(high*(u===2?1:.6)))
   box(a+len*(u-1)*.22,b-size,ri(4,R(len*.51)+3),size,body)
  }
 }
 // 外堤与内堤。朝水的一边把窗口的暖光接到浪上。
 seed=281+z*74
 for(let j=0;j<w;j++){
  const height=R(h*(.117+.059*sin(j*.074+z)+.03*sin(.19*j)))+ri(0,1)
  box(x+j,water-height,1,height,far)
 }
 for(let i=x;i<x+w;){
  const u=ri(4,11),high=ri(3,expanse?20:10),b=water-high
  box(i,b,u,high,near);box(i,b,u,1,mix(near,dusk,.28))
  if(ri(0,1))box(i+2,b-2,u-3,2,near)
  for(let v=1;v<u-1;v+=3)for(let j=2;j<high-1;j+=4){
   const b1=ri(1,10)
   if(b1<=6)p(i+v,b+j,mix(near,b1<3?light:lit,.28+n*.72))
  }
  i+=u+ri(0,2)
 }
 const cols=airRoom===2?4:stagePlan(airRoom)?.window?.[4]||3
 let center=x+R(w*(expanse?.61:cols%2?.5:.5+.5/cols))
 if(expanse)center=({10:191,18:78,33:61,44:189})[airRoom]||center
 else center=({12:216,15:71,16:117,17:74,19:17,25:224,26:59,29:207,35:64,41:89,43:152,47:108})[airRoom]??center
 // 带窗格时让主体立在一块玻璃中间。
 harborLandmark(z,center,water,t,L,[dark,lit,red,light,mix(dark,near,.63)])
 if(expanse){
  for(let i=0;i<4;i++){
   let a=x+30+i*61
   if(abs(a-center)<35)continue
   box(a,water-20,2,20,dark);line(a-4,water-18,a+5,water-18,dark)
   path(dark,a+1,water-10,a+6,water-20,a+24,water-22)
   box(a+19,water-22,3,2,light)
  }
 }
 if(day>.26&&rain<.34){
  for(let j=0;j<3;j++){
   const u=x+R(mod(t*(wind>0?5:-5)+j*8+23,w+57))-12,b=y+R(h*(.26+.06*sin(t*.83+j*.35)))+j*3,k=R(1.5*sin(t*4+j))
   path(near,u-2,b-k,u,b,u+2,b-k)
  }
 }
 const sea0=tone(0x64a5bd,0xe67754,0x39365b),sea1=tone(0x356084,0x8b4558,0x161e3b)
 for(let j=water;j<y+h;j++){
  const f=(j-water)/(y+h-water),a=mix(sea0,sea1,f)
  box(x,j,w,1,a)
  for(let i=0;i<w*.12;i++){
   let xx=x+ri(0,w-1),loc=xx+R(2*cos(j+t+i)),len=ri(1,7)
   let shade=read(xx,water-1-ri(0,13)),k=.38+.17*sin(t*1.6+j+i)
   if(abs(loc-(n>.42?moon:sun))<9+f*11){shade=0xffefaa;k=(.44+.43*sin(i+t*3))*(n>.42?.37*(1-cos(TAU*L.phase)):warm)*(1-rain)}
   box(loc,j,len,1,mix(a,shade,k))
  }
 }
 const u=x+R(mod(-t*1.44+airRoom*17+67,w+61))-28,b=water+R(6+.5*sin(t*2.9))
 for(let j=0;j<4;j++)box(u+12+j*3,b+2+j%2,4,1,mix(sea0,lit,.72))
 poly(dark,u-3,b-1,u+15,b-1,u+13,b+1,u+1,b+1)
 box(u+1,b-4,9,3,lit);box(u+2,b-3,7,1,dark);box(u+3,b-6,2,2,red);p(u+9,b-2,light)
 if(airRoom===1||airRoom===2)boatsOnHorizon(m,t,L,water,dark,lit,red,light)
 weatherPane(x,y,w,h,L,t)
 seed=old;windowTo()
}
