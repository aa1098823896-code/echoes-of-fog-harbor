function earthenBeach(){
 const coast=[[0,150],[64,139],[101,149],[154,143],[185,150],[200,164],[170,172],[90,177],[34,181],[0,176]]
 quay(coast,O,3)
 path(stone,0,148,64,137,121,148,176,148)
 avenue([[0,149],[63,147],[113,157],[157,155],[194,163]],4)
 for(let i=0;i<5;i++)house(4+i*16,ri(145,152),ri(11,18),ri(8,12),i)
 house(97,147,17,9,11);house(119,149,23,9,2)
 for(let x of [16,56,82,91,134,149,187]){
  crown(x,149+ri(-4,5),ri(4,8))
 }
 for(let [x,y] of [[7,162],[63,160],[123,154],[180,157],[287,159],[312,160],[466,146]])lamp(x,y,7)
 const points=[[287,137],[325,132],[350,143],[340,165],[304,166],[267,155]]
 quay(points,O,3)
 avenue([[326,138],[313,155],[292,166],[286,179]],3)
 for(let j=0;j<4;j++){crown(296+j*6,ri(145,156),ri(5,10))}
 for(let j=0;j<7;j++)house(228+j*11,149+ri(-4,2),ri(9,14),ri(6,8),ri(1,8))
}
function moorings(){
 for(let [x,y] of [[116,177],[62,182],[156,181],[101,185],[401,165],[413,165],[270,192],[324,191]]){
  box(x,y,6,5,S);box(x,y,4,4,A);box(x,y-1,5,2,E)
  line(x,y+1,x+3,y+3,O);p(x+4,y-1,L)
 }
 for(let i=0;i<160;i++){
  let x=ri(0,203),y=ri(147,206)
  if([O,stone,buff].includes(read(x,y)))box(x,y,ri(1,4),1,rng()>.66?E:M)
 }
 lamp(44,184,7);lamp(191,165,9)
 for(let j of [71,144,372,454]){
  let v=j<250?188:173
  for(let n=0;n<4;n++)p(j+n*3,v+j%4,T)
 }
 box(350,183,17,1,S);box(357,176,1,9,S)
 for(let v=0;v<4;v++){box(349+v*4,181,3,4,v%2?Rd:U);p(349+v*4,181,L)}
 path(M,98,180,127,177,143,179);box(98,180,1,8,S);box(143,177,1,6,S)
}
function glow(x,y,w,h,c,k){
 if(!k)return
 for(let j=-h;j<=h;j++)for(let u=-w;u<=w;u++){
  let r=1-u*u/(w*w)-j*j/(h*h)
  if(r>0)glaze(x+u,y+j,c,k*r*r)
 }
}
function lightWash(){
 const dust=color(0xfcbd87,0xff9356,0x592b5a),air=color(0xb3d8ec,0xe69787,0x5a588a)
 for(let y=0;y<238;y++){
  let haze=(.21+.33*fog+.12*rain)*ramp(y,159,32)
  for(let x=0;x<480;x++){
   let f=sat(1-abs(x-178)/180)*ramp(y,188,42)
   p(x,y,mix(mix(read(x,y),air,haze),dust,evening*.28*f))
  }
 }
 let strength=sat(night*1.5+evening*.32)
 for(let [x,y,r] of [[45,115,22],[120,154,10],[144,154,10],[266,128,18],[216,120,12],[266,152,12],[244,69,14],[85,175,11],[326,178,13],[319,82,15]]){
  glow(x,y,r,r,F,.33*strength)
 }
 for(let [x,y] of [[13,156],[62,176],[36,140],[54,112],[239,45],[190,115],[207,125],[354,151],[18,64]]){
  glow(x,y,7,8,I,.27*strength)
 }
}
function passingTrain(t){
 const z=mod(t,31),nose=R(lerp(249,515,z/15))
 if(z>=15)return
 windowTo(259,53,221,50)
 for(let n=0;n<2;n++){
  let x=nose-19*n-17
  const y=railY(x+8)-1
  box(x+2,y-2,14,3,T);box(x+1,y-8,16,7,S);box(x,y-7,17,5,Rd)
  box(x+1,y-7,15,3,E);box(x+2,y-8,13,1,L)
  for(let i=0;i<4;i++)box(x+2+4*i,y-7,2,2,i%2?G:T)
  line(x+7,y-9,x+10,y-11,S);line(x+10,y-11,x+12,y-8,S)
  box(x+16,y-4,2,1,n?Rd:I)
 }
 windowTo()
}
function ferry(t){
 let z=mod(t,59),dir=z<29.5?1:-1
 let pos=R(dir>0?lerp(-72,550,z/29.5):lerp(550,-72,(z-29.5)/29.5))
 const y=225+R(2*sin(t*1.7)+weather.tide*3)
 const x=pos,u=dir===1?x-19:x+19
 for(let b=0;b<23;b++){
  let v=mod(7*b+floor(t*11),55),p=u-dir*v
  box(p,y+2+R(3*sin(v+b)),ri(2,6),1,b%2?WB:L)
 }
 barge(u,y,38,dir,true)
 box(x-8,y-11,18,5,L);box(x-9,y-12,19,1,T)
 for(let b=0;b<4;b++)box(x-7+b*4,y-11,3,3,b===0?K:G)
 for(let v=0;v<8;v++)box(x+R(3*cos(v+3*t))-12,y+3+v*2,21-2*v,1,mix(Rd,DW,v/8))
}
function life(t){
 // 港面只动水色，码头木板和原地停靠的船不会覆盖。
 for(let b=0;b<470;b++){
  let x=mod(b*243+R(t*3+b%7),478),y=144+mod(19*b+floor(b/11),100)
  let c=read(x,y)
  if((c===DW||c===WA||c===DB)&&sin(t*1.81+b*.8)>.28)box(x,y,1+(b*31)%3,1,b%3?WA:WB)
 }
 for(let [x,y,m] of [[35,194,15],[135,205,17],[233,167,30],[275,202,5],[334,211,11],[415,196,21]]){
  for(let j=0;j<m;j++){
   const q=x+R(4*sin(j+t*3)+5*sin(t+j*7.4)),v=y+R(j*.9)
   if([DB,WA,DW,WB].includes(read(q,v)))box(q,v,1+j%2,1,j%5===1?E:WB)
  }
 }
 // 值房灯每十秒扫过船坞，能隔着河看见。
 let f=sin(t*.67),beam=sat((abs(f)-.51)*2)*(night+.31*evening)
 if(beam>0){
  for(let j=4;j<83;j++){
   let x=35+j*Math.sign(f),v=141+R(j*.35*cos(t*.67))
   if(x<0)break
   let w=R(1+j*.144)
   for(let z=-w;z<=w;z++)glaze(x,v+z,I,beam*.28*(1-j/83)*(1-abs(z)/(w+1)))
  }
  glow(35,141,11,10,I,beam*.79)
 }
 if(mod(t,1.75)<.6){box(418,15,3,2,F);glow(419,16,5,5,I,.6)}
 for(let i=0;i<7;i++){
  let x=mod(R(289+8*t+i*17),510)-15,y=R(37+6*cos(i*1.4+t*.7)+4*sin(i))
  let v=R(2*cos(t*4+i))
  path(M,x-3,y-v,x,y,x+3,y-v);p(x-1,y,L)
 }
 let wind=weather.wind
 for(let i=0;i<4;i++){
  let z=mod(t*3+3*i,12),u=R(429+wind*z*.28+2*sin(z+i*.8)),v=R(104-z*1.02)
  glow(u,v,3+i%3,3+i%2,S,.73*ramp(z,0,3)*ramp(z,12,7))
 }
 for(let i=0;i<3;i++){
  let x=72+i*36+R(5*sin(t*.56+i))
  box(x-1,180,2,3,M);p(x,179,E);p(x+1,182,S)
 }
 passingTrain(t)
 ferry(t)
 if(rain>.08){
  for(let i=0;i<235*rain;i++){
   let u=mod(R(i*134+wind*t*3-i%9),480),v=mod(R(47*i+t*(58+i%5)),240)
   for(let y=0;y<4;y++)glaze(u-R(y*.19*wind),v+y,Q,.48)
  }
 }
}

