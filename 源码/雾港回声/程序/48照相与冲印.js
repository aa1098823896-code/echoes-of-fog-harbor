// 三幅尾画各有自己的光源。相纸从药液里浮出，胶片透光，留在栈桥边的快门线还在动。
function redClamp(u,y,t){
 const x=u+R(sin(u+t*1.5))
 box(x-1,y-8,10,25,0x381421);box(x,y-8,7,23,0xb25a35)
 box(x+1,y-8,2,21,0xf4944b);box(x,y-2,7,4,0x542633);p(x+5,y,0xffbd6c)
 box(x+3,y+9,4,6,0x713333)
}
fadeReel.negative=t=>{
 const pitch=85
 for(let i=0;i<165;i++)box(0,i,480,1,mix(0x4b1e33,0xe16034,i/158))
 for(let i=0;i<18;i++){
  let x=i*31-12
  box(x,0,1,141,0x5a1e30)
  for(let j=0;j<13;j++)box(x+6+mod(j*31+13,24),mod(9*i+23*j,136),2,4,0x89333a)
 }
 lampBloom(200,60,205,115,0xffae50,.65)
 const slide=ui.dim?0:R(sin(t*.37)*12)
 const left=-61+slide
 box(left,8,607,123,0x201320);box(0,9,480,2,0xed713c)
 for(let j=0;j<64;j++)for(let y of [15,116]){
  let x=left+j*10
  chamfer(x,y,6,8,1,0xa53927);box(x+1,y,4,6,0xffb25f);box(x+2,y+1,2,4,0xffdc93)
 }
 for(let j=0;j<7;j++){
  const x=left+j*pitch
  let q=studio.face(48+[5,1,2,0,7,6,4][j])
  box(x+1,29,78,80,0xc56a48)
  for(let a=0;a<66;a++)for(let b=0;b<76;b++){
   let val=q[a+b*66],light=((val>>16)*.42+(val>>8&255)*.43+(val&255)*.15)/255
   p(x+a+7,31+b,mix(0x401933,0xffc47b,light))
  }
  box(x+2,29,3,78,0xf2aa63);box(x+76,29,2,79,0x7a363d)
  micro(x+6,25,'AE-'+zero(j+10),0xf8944c)
  if(j%2===1)blackStrip(x+25,58)
  else{
   poly(0x24101c,x+12,50,x+22,55,x+4,96,x-5,93)
   line(x+13,52,x-2,91,0x443143)
  }
 }
 line(0,127,479,127,0xf4653a)
 for(let x of [20,451])redClamp(x,9,t)
 lampBloom(168,86,108,97,0xffb445,.17+.04*sin(t*1.5))
}
fadeReel.testprint=t=>{
 for(let k=0;k<137;k++)box(0,k,480,1,mix(0x180e27,0x732537,k/129))
 for(let x=16;x<480;x+=76){box(x,0,2,123,0x351827);box(x+1,4,1,125,0x932431)}
 for(let y of [42,84]){
  for(let j=0;j<14;j++){
   const x=5+j*34,h=24+mod(j*11+y,10),c=j%3?0x321329:0x832434
   chamfer(x+3,y-h,22,h,4,c);box(x+6,y-h+2,2,h-4,0xbb4336)
   box(x+11,y-h-6,9,8,0x371226);box(x+10,y-h-5,12,5,0x381022)
   box(x+3,y-15,17,10,0xbc5539);box(x+6,y-12,10,2,c)
  }
  box(0,y,480,6,0x261320);box(0,y,480,1,0xe86337)
 }
 endWood(92,t,false)
 for(let i=0;i<2;i++){
  const x=70+i*339
  box(x-2,0,4,16,0x1a091a)
  poly(0x250f1d,x-17,14,x+18,14,x+29,39,x-29,39)
  box(x-22,37,45,3,0xff7a3a);oval(x,39,11,7,0xff3237);box(x-4,39,9,3,0xffb938)
  lampBloom(x,46,86,75,0xef361e,.7)
 }
 const z=6*sin(t*.73)
 path(0x251123,0,8,140,27,265,28,480,4)
 for(let i=0;i<3;i++){
  const x=125+i*84+R(z*(i%2?1:.5)),y=[23,27,23][i]
  sheetOf(x-6,y-2,78,93,0xea9761)
  mugShot([49,52,50][i],x,y+5)
  shadeBox(x,y+5,66,76,0xc32b20,.36)
  redClamp(x+31,y+2,t)
 }
 for(let d of [-1,1])for(let i=0;i<2;i++){
  let x=239+d*(142+i*54)
  panel(x-25,105,49,26,0x210e1a,0xa84740,0x351124,0x612137);box(x-20,110,36,15,0x7a1b2e)
  for(let j=0;j<5;j++)box(x-17+mod(t*3+j*13,23),112+j*3,5,1,0xff6840)
 }
 panel(123,115,219,46,0x351120,0xff8c42,0xbf4432,0x4c1223)
 box(133,120,199,27,0x511028)
 for(let i=0;i<5;i++){box(139+i*39,123+i%2,29,16,0xffbf79);box(141+i*39,125+i%2,25,12,0xac4540)}
 lampBloom(202,87,111,89,0xff351a,.15)
}
function bellowsCamera(x,y,t){
 const dark=0x191324,light=0xffbd78
 for(let dx of [-34,0,29]){
  for(let k=-3;k<=3;k++)line(x+k,y+77,x+dx+k,y+132,abs(k)===3?dark:k===-1?0xf1824b:0x54263a)
 }
 panel(x-27,y+69,55,16,dark,0xab5f4a,0x392531,0x210f1c);panel(x-31,y-12,62,88,dark,light,0x3e2c3b,0x1e0e23)
 for(let i=0;i<9;i++)box(x-29+i*7,y-8,2,82,0x2a162b)
 box(x-27,y-9,54,5,0x875d58);box(x-27,y+66,54,5,0x99786b)
 for(let i=0;i<2;i++){
  let b=y+10+37*i
  for(let [r,c] of [[19,dark],[18,0x9e796d],[16,0x4b2f3a],[15,0xd8b282],[14,0x21172a],[10,0x492845],[9,0x231932]])oval(x,b,r,r,c)
  oval(x-3,b-4,4,2,0xa36d6f);box(x-5,b-5,3,2,0xffda94)
  p(x+4,b+4,0x926790);p(x+6,b+5,0xff7459)
 }
 for(let j of [-1,1]){
  panel(x+29*j-5,y-2,10,11,dark,light,0x805d4b,0x2f2136)
  oval(x+26*j,y+55,5,5,dark);oval(x+26*j,y+55,4,4,0x91645b);oval(x+26*j,y+55,2,2,0xd9b38a)
 }
 box(x+25,y+56,10,3,light)
 for(let l=0;l<3;l++){
  let py=y+58+l
  for(let i=0;i<79;i++){let q=i/78,b=py+36*sin(q*PI)+q*12+2.6*sin(t*2+q*4);p(x+32+i,b,l?dark:0xae7055)}
 }
}
fadeReel.family=t=>{
 farHarbor(t,true)
 railing(0,100,480,22)
 box(0,123,480,21,0x6e3340)
 for(let j=0;j<5;j++){box(0,124+j*4,480,1,0xeb8752);box(mod(j*94,465),125+j*4,8,1,0x220f21)}
 const lineup=[[51,164,120,-1,1],[53,193,120,1,0,1],[55,273,121,1,0,1],[57,402,118,1,0,1],[54,433,121,1,1],[56,219,126,1,0,0,1],[50,245,133,1,0,0,1],[52,376,128,-1,0,0,1],[58,329,129,-1,0,1],[59,303,132,-1,0,0,1]]
 for(let [k,x,y,d,wave,link,hold] of lineup){
  const person=studio.familyMember(k,t,d,wave,link,hold)
  for(let b=15;b<120;b++)for(let a=66;a<137;a++){
   const j=a+250*b,col=person[j]
   if(col)p(x+a-100,y+b-114,!person[j-1]||!person[j-250]?mix(col,0xffc26e,.39):col)
  }
 }
 bellowsCamera(76,27,t)
 const y=R(97+2.6*sin(t*2+4))
 path(ink,186,y,192,112,208,128,231,135,264,138,290,131,295,112)
 path(0xb77b63,223,134,241,138,262,139,283,134)
 box(0,7,139,1,0x35172b)
 for(let i=0;i<6;i++){let a=131+i*55,b=5+i,c=i%2?0xe0433b:0xf6c96b;line(a,7,a+55,9,0x331527);poly(c,a,8,a+25,9,a+14+4*sin(t+i),27+3*cos(t+i))}
 lampBloom(340,45,128,95,0xffbe67,.23)
}


