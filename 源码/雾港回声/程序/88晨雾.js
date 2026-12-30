// 雾港早讯。早班开始前天刚亮，放下报纸便能看清卖报的那只窗。
// 近处在报亭下，前一天接过的电话会改变窗台上的东西和来买报的人说的话。
const sunrisePaint=[
 [0x533664,0xee7858,0xffd67c,0x6e3551,0x2e1c37,0xc64130,0xffb257],
 [0x332e61,0xe47975,0xffd38d,0x693650,0x24182f,0xa42d43,0xff955e],
 [0x3a5a8b,0xf4926a,0xffe5a2,0x965267,0x2a2342,0xc8443d,0xf6883e],
 [0x46345e,0xe76752,0xffdc84,0x713348,0x301c38,0xc04038,0xffaf4f],
 [0x556699,0xf1a585,0xffecbb,0x895771,0x322544,0xd45244,0xffc368],
 [0x592c51,0xef7257,0xffce68,0x72304e,0x31152c,0xb72d39,0xff913a],
 [0x562c51,0xf06a35,0xffb751,0x7a344c,0x211730,0xb23b2c,0xff8d43],
 [0x444179,0xe69384,0xffe49d,0x7f465f,0x2a203f,0xa6383b,0xff9b61],
 [0x34376d,0xd85d69,0xffbb68,0x653752,0x231732,0xad2d3b,0xff9847],
 [0x6b71a3,0xfab881,0xffedbf,0x985c6b,0x291c35,0xb73735,0xf9954c],
 [0x354378,0xd47368,0xffd786,0x603757,0x20152b,0xb62640,0xffae58],
 [0x573575,0xe86765,0xffdf8f,0x843455,0x281833,0xcc4234,0xff984d]
]
function mornBanner(d,c,folded=false,origin=d-1,report=g.decisions[origin]){
 const z=district(d),t=ui.dim?2.3:ui.t,L=daylight(7,d),{rain,wind,fog,clouds}=L
 const damp=sat(.3*clouds+.37*fog+.63*rain)
 const [sky,flare,gilt,far,dark,red,orange]=sunrisePaint[z].map((v,j)=>mix(v,[0x384675,0x9496b1,0xf9d9b8,0x5f5873,0x29253e,0xa44850,0xffab53][j],damp))
 const navy=0x180f24,pearl=0xfff0b8,hot=0xffb750
 const sun=(z===2||z===7?69:166)+R(17*sin(d*2)),height=71+R(7*sin(.78*d))
 const paint={z,t,L,sky,flare,gilt,far,dark,red,orange,navy,pearl,hot,sun,height}
 seed=6017+d*73
 const col=[[0,sky],[68,flare],[124,gilt],[149,orange],[169,far]]
 for(let y=0;y<270;y++)box(0,y,480,1,gradient(col,y))
 lampBloom(sun,height,138,108,pearl,.39*(1-damp))
 if(damp<.8){
  oval(sun,height,26,26,mix(pearl,gilt,damp))
  lampBloom(sun,height,46,46,0xffebab,.59*(1-damp))
  for(let i=0;i<7;i++)box(sun-32,height+13+i*3,65,i>4?2:1,mix(gilt,flare,.57))
 }
 for(let j=0;j<49+R(26*clouds);j++){
  const a=R(mod(ri(0,635)+t*(.28+j%5*.071)*wind,643))-127,b=ri(0,118),u=ri(10,89)
  const fl=mix(gradient(col,b),gilt,.27+.13*clouds)
  const body=mix(fl,sky,.19+rng()*.36)
  box(a,b,u,1,fl);box(a+3,b+3,u*.39,1,fl)
  let k=a,n=0
  while(k<a+u-5){
   n=max(1,min(R(17*(1-abs((k-a)/u-.5)*1.6)),n+ri(-2,4)))
   const m=ri(5,15)
   box(k,b-n,m,n,body);box(k,b-n,m,1,mix(body,flare,.58))
   k+=m-1
  }
 }
 // 山、码头、水面各留一层空气，换天色时绝不重排同一个街区的房子。
 seed=1738+z*13
 for(let j=0;j<2;j++){
  let tone=mix(far,gilt,.68-.22*j)
  for(let i=0;i<480;i++){
   const u=R((z===9?77:112)+j*16+8*sin(i*.045+z+j)+10*cos(i*.031+j)+3*sin(i*.121+2*j)+sin(i*.47))+ri(-1,0)
   box(i,u,1,171-u,tone)
   if(z===9&&i%4===1)poly(tone,i-3,u+2,i,u-ri(4,9),i+2,u+2)
  }
 }
 seed=223+z
 for(let j=0;j<2;j++)for(let a=-12;a<480;){
  const y=ri(104,133)+j*13,w=ri(8,18),face=mix(far,gilt,.32-.26*j),edge=mix(face,dark,.42)
  box(a,y,w,169-y,face);box(a+w-4,y,4,169-y,edge);box(a,y,w,1,gilt)
  if(w>12){
   box(a+3,y-4,w-7,5,face);box(a+4,y-9,1,7,edge)
   if(j)wire(a+4,y-7,a+37,y-7,5,edge)
  }
  for(let v=y+3;v<145;v+=5)for(let u=a+2;u<a+w-4;u+=4)box(u,v,2,3,rng()>.52?edge:mix(orange,face,.42))
  a+=w+ri(-1,3)
 }
 harborLandmark(z,207,125,t,L,[far,gilt,red,pearl,mix(far,dark,.22)])
 for(let i=0;i<6;i++){
  const x=R(mod(159+21*i-t*(wind>0?6:-6),560))-37,y=R(40+12*sin(i*.41+z)+sin(t*.9+i)*3)
  const b=R(2.4*sin(t*4+i))
  if(rain<.52)path(far,x-4,y-b,x-1,y,x,y+1,x+1,y,x+4,y-b)
 }
 morningPort(paint)
 seaFog(0,37,480,124,L,t,.84)
 if([0,3,4,6,7,8,11].includes(z))morningWater(paint)
 else morningStreet(paint)
 seed=801+z
 if(rain>.01){
  for(let k=0;k<floor(640*rain);k++){
   let x=ri(0,480),y=floor(mod(ri(0,220)+t*ri(90,157),231))
   for(let j=0;j<6;j++)glaze(x+R(j*wind*.09),y+j,0xffebd6,rain*(j===0?.15:.32))
  }
 }
 box(0,208,480,5,navy);box(0,208,480,1,red)
 for(let j=-4;j<480;j+=29){box(j,212,3,16,navy);p(j,212,orange)}
 wire(-8,-5,278,4,25,navy,2);wire(-3,6,281,2,19,dark)
 // 灯头压住左边沿。铜线绕过窗角，留出完整的街区轮廓。
 box(8,0,6,224,navy);box(13,0,1,224,far)
 for(let i=0;i<4;i++){box(0,10+i*4,17,2,dark);p(12,11+i*4,orange)}
 line(13,59,38,32,navy);box(5,32,37,3,navy)
 box(32,34,2,7,navy);poly(navy,22,44,29,39,36,39,43,44)
 oval(33,45,6,2,pearl);lampBloom(32,46,22,24,hot,.46)
 for(let j=0;j<2;j++){
  let a=157+j*9,b=20-1*j
  if(rain>.37)continue
  oval(a,b,4,2,navy);oval(a-2,b-3,2,2,navy);box(a-5,b-3,2,1,orange)
  line(a+1,b,a+5,b+3,navy);p(a-2,b-3,gilt)
 }
 box(0,222,480,48,navy);box(0,222,480,1,0x92515a);box(0,224,480,2,0x3d1b30)
 catAt(214,218,t,0x151021,0xf48d58)
 if(folded){
  kioskScene(paint,origin,report)
 }else{
  type(14,240,date(d)+'　'+c.spot,C.gold)
  box(160,235,1,23,0x663044);angle(218,243,1,C.red)
 }
}
function morningWater(o){
 const {L,t,dark,far,sky,orange,gilt,red,pearl,sun,navy,z}=o
 const mark=R(154-4*L.tide)
 for(let y=mark;y<223;y++){
  let f=(y-mark)/70,col=mix(mix(sky,far,.54),dark,.11+.66*f)
  box(0,y,480,1,col)
  for(let i=0;i<74;i++){
   const x=ri(0,479),x0=R(x+sin(.71*t+y*.45+i)*4),w=ri(1,12)
   let k=R((y-mark)*(.37+.16*sin(i+t)))
   const v=read(x,mark-1-k)
   box(x0,y,w,1,mix(col,v,.31+.45*rng()))
  }
  const glare=(1-.7*L.rain-.45*L.fog)
  for(let j=0;j<5;j++){
   const x=sun+R((4+10*f)*sin(t*1.6+j*5+y*.74))+ri(-5,5)
   box(x,y,ri(1,19),1,mix(col,j%3?gilt:orange,glare*(.38+.53*sin(j+y+t*.77))))
  }
 }
 for(let k=0;k<3;k++){
  const d=k%2===0?1:-1,a=R(mod(d*t*(4+k*2)+55+k*76+z*31,695))-58,b=mark+9+k*15+R(sin(t*1.7+k))
  const c=k>0?navy:dark
  for(let j=0;j<7;j++)box(a-d*(18+j*5),b+4+ri(0,2),ri(2,11),1,mix(gilt,far,.4))
  poly(c,a-28,b,a+27,b,a+19,b+6,a-22,b+6)
  box(a-19,b-6,38,7,c);box(a-17,b-5,35,3,red)
  box(a-11,b-13,20,7,c);box(a-10,b-12,17,4,orange)
  for(let i=-9;i<8;i+=5)box(a+i,b-12,2,4,c)
  box(a-12*d,b-18,4,12,c);box(a-12*d,b-18,4,2,gilt);box(a+5*d,b-24,1,13,c)
  line(a,b-11,a+5*d,b-24,c)
  for(let j=0;j<9;j++)box(a+ri(-18,14),b+7+ri(0,5),ri(2,8),1,j%3?dark:orange)
  p(a+d*22,b,pearl)
 }
}
function morningStreet(o){
 const {L,t,far,red,sky,gilt,orange,pearl,navy,dark,sun,z}=o
 box(0,154,480,66,dark)
 for(let y=158;y<223;y++){
  const col=mix(far,dark,.18+.009*(y-158))
  box(0,y,480,1,col)
  for(let i=0;i<28;i++){
   const x=ri(0,477),a=read(x,157-R((y-158)*.55))
   box(x,y,ri(3,24),1,mix(col,a,.12+.63*L.wet))
  }
  if(L.rain>.1){
   let x=mod(ri(1,462)+floor(t*25),460)
   box(x,y,4,1,gilt);p(x+2,y-1,orange)
  }
 }
 box(0,170,480,2,dark);box(0,172,480,1,orange)
 for(let j=0;j<5;j++){
  let d=j%2?-1:1,a=R(mod(29+j*91+t*d*(9+3*j)+z*40,565))-32,b=160+j*2,f=t*5+j
  const hero=j%2?navy:dark,coat=j%3?dark:red
  for(let i of [-1,1]){let foot=a+i*R(4*sin(f));line(a,b-12,foot,b,hero);box(foot-1,b,4,1,hero)}
  b-=R(abs(sin(f)))
  oval(a,b-23,3,4,hero);oval(a,b-16,4,6,coat);box(a-4,b-12,9,3,coat)
  box(a+2*d,b-23,2,3,orange);line(a,b-17,a+R(4*sin(f)),b-11,hero)
  if(L.rain>.1){
   box(a+d*3,b-29,1,16,hero)
   oval(a,b-28,11,4,j%2?red:pearl);box(a-11,b-28,23,2,dark)
  }else if(j%3===1){line(a,b-16,a+5*d,b-12,dark);box(a+5*d-3,b-12,7,6,red)}
 }
 let a=R(542-mod(391+z*87+t*36,686)),b=188
 for(let i of [-1,1]){
  const x=a+14*i
  for(let j=0;j<48;j++){
   let e=j*TAU/48;p(x+9*cos(e),b+9*sin(e),navy);p(x+8*cos(e),b+8*sin(e),navy)
  }
  for(let j=0;j<4;j++){const e=j*PI*.5-t*4;line(x,b,x+7*cos(e),b+7*sin(e),dark)}
 }
 path(navy,a-14,b,a-16,b-16,a-11,b-16,a-14,b-14,a+2,b,a+14,b,a+7,b-13,a-14,b-13)
 box(a+5,b-16,6,4,navy);box(a+9,b-19,13,7,red);box(a+9,b-20,13,2,gilt)
 for(let j of [1,-1])path(navy,a+6,b-15,a-1+R(j*cos(t*5)*3),b-9,a+R(j*6*cos(t*5)),b+R(j*4*sin(t*5)))
 poly(navy,a+3,b-15,a-4,b-26,a,b-29,a+10,b-17)
 oval(a-4,b-30,4,4,navy);line(a,b-25,a-12,b-16,navy);box(a-6,b-29,2,2,gilt)
}
