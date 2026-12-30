// 末班 21:40，人在余湾向城里望。月相来自靠港日期，旧照片和日间片尾另用天光。
function harborAfterDark(t){
 const sky=daylight(1300/60,48),violet=0x27203d,mauve=0x7d4260,lamp=0xffca75
 seed=14432
 const yr=91+R(sky.tide*4)
 for(let j=0;j<270;j++){
  const c=gradient([[0,0x0f1029],[27,0x222045],[68,0x523561],[90,0x985075],[yr,0xeb814a],[yr+1,0x342957],[108,0x232243],[135,0x13152d],[154,0x0e0c19],[270,0x100d19]],j)
  box(0,j,480,1,c)
 }
 for(let j=0;j<105;j++){
  const x=ri(0,479),y=ri(2,68),u=.38+.23*cos(t*.92+x*.81)
  glaze(x,y,0xffecbe,u)
  if(j%19===0){glaze(x+1,y,0xffd6c6,u*.29);glaze(x-1,y,0xffffe4,u*.2)}
 }
 const moonX=130,moonY=33
 lampBloom(moonX,moonY,70,64,0x8b9cff,.33)
 lampBloom(moonX,moonY,43,44,0xffd9de,.19)
 paintMoon(moonX,moonY,16,sky,0xffefbe)
 for(let j=0;j<13;j++){
  let x=mod(ri(-34,510)+t*(ri(1,3)*.29),545)-39,y=ri(11,69)
  const w=ri(22,65)
  let col=mix(read(11,y),j%3?0xff97a5:0x49355e,.23)
  for(let i=0;i<5;i++)box(x+ri(0,22),y+ri(-4,1),ri(11,w),1,col)
  box(x+7,y+1,w,1,mix(col,0xd98d7c,.26))
 }
 // 后山，楼群轮廓，贴在远堤上的那条环线。
 for(let x=0;x<480;x++){
  let y=R(60-6*cos(x*.041)+9*sin(x*.078)+ri(-1,1))
  box(x,y,1,93-y,0x393356)
  let y2=R(74+8*cos(x*.063)+ri(-2,2))
  box(x,y2,1,95-y2,0x262543)
 }
 function block(x,y,w,c){
  const h=yr-y,u=R(w*.4)
  box(x,y-3,u,4,c);box(x,y,w,h,c)
  box(x,y,w,1,mix(c,mauve,.68))
  box(x,y+1,w-1,h-1,mix(c,0x100e2a,.35))
  for(let j=y+3;j<yr-2;j+=4)for(let i=x+2;i<x+w-1;i+=3){
   const on=rng()
   box(i,j,1,2,on>.78?mix(0x9c475d,0xffcc7e,rng()):on>.6?0x5a3551:0x171733)
  }
 }
 for(let i=-1;i<30;i++)block(i*17+ri(-4,5),ri(68,89),ri(15,32),0x252039)
 block(88,60,14,0x3b2c4b)
 box(88,58,14,3,violet);oval(95,64,3,3,violet);oval(95,64,2,2,lamp)
 line(95,64,94,63,violet);p(96,63,violet)
 box(94,47,1,11,0x1a1631);box(95,49,6,3,0x952940);p(100,52,0xff5c39)
 for(let u of [18,156]){
  line(u-6,yr,u-2,55,0x291d36);line(u+6,yr,u+2,55,0x291d36)
  line(u,43,u,76,0x261b35);box(u-3,54,7,2,mauve)
  for(let j=0;j<4;j++){let w=j+2;line(u-w,56+7*j,u+w,62+7*j,0x221332);line(u+w,56+7*j,u-w,62+7*j,0x2d213e)}
  p(u,43,0xff654b)
  lampBloom(u,44,4,4,0xff4a37,.33+.21*sin(t*2))
 }
 // 铁路在远处过河，只有窗灯与车头亮。
 box(0,81,480,5,0x130f24)
 for(let j=0;j<31;j++)box(j*16,83,3,10,0x171128)
 for(let i=0;i<71;i++)box(i*7,81,2,1,i%3?0x92545b:0xffcc8c)
 const tramX=mod(5*t+55,324)-42
 for(let j=0;j<3;j++){
  const u=tramX-j*18
  box(u,76,17,5,0x923843);box(u,76,16,1,0xd47a58)
  for(let n=0;n<4;n++)box(u+1+n*4,77,3,2,n===2?0xc77557:0xffdf99)
 }
 box(tramX+16,79,1,2,0xffea9b)
 for(let x of [3,35,73,165,187,451])block(x,ri(77,87),ri(12,25),0x1c1234)
 for(let x=0;x<480;x+=5){
  let a=pick([0xe57347,lamp,0xc4614c,0x663142])
  box(x,yr-1,2,1,a)
 }
 // 水面反光跟随船影，岸上钟楼的光单独留下。
 for(let j=0;j<405;j++){
  const u=ri(-15,473),y=ri(yr+1,147),x=u+R(sin(j+1.5*t)*4)
  box(x,y,ri(2,16),1,pick([0x37294b,0x342143,0x41315b,0x171431,0x6f3956]))
 }
 for(let [u,col] of [[34,0xff9e61],[82,0xf67c47],[95,0xeb5644],[130,0xe0daf3],[159,0xffac75],[195,0xf57443],[466,0xedd6af]]){
  for(let i=0;i<54;i++){
   let j=ri(0,37),x=u+ri(-3,4)+R(sin(i+t*1.55+j*.7)*(1+j*.14))
   let w=ri(2,4+R(j*.14)),k=rng()
   box(x-R(w/2),yr+j,w,1,mix(0x271c43,col,(.48+.5*sin(t*1.5+i))*k*(1-j*.016)))
  }
 }
 // 末班渡船，四扇窗。船尾白沫每一次都从同一侧接上。
 const boat=mod(134-t*3.5,355)-70,y=107+R(.82*sin(t*2))
 for(let j=0;j<26;j++){
  const x=boat+ri(17,76)+R(sin(t+j)*4)
  box(x,y+ri(6,10),ri(2,7),1,0x875576)
 }
 for(let j=0;j<16;j++)box(boat+ri(-7,21),y+ri(6,14),ri(1,5),1,pick([0x553054,0x874055,0xc66442]))
 poly(0x171124,boat-14,y,boat+28,y,boat+24,y+7,boat-9,y+7)
 box(boat-13,y,41,1,0xff883b);box(boat-3,y-6,22,6,0x9c4849)
 box(boat-4,y-7,24,1,lamp);box(boat+2,y-14,2,8,0x2b1930)
 for(let j=0;j<4;j++)box(boat-1+j*5,y-5,4,3,j===1?0xd07443:0xffde8d)
 box(boat+2,y-14,2,1,0xff5b48);p(boat-10,y-1,0xffe392)
 // 前景是带救生圈的栈桥，猫只在月亮底下留一条亮边。
 box(0,128,480,5,0x100e23);box(0,128,480,1,0x9e4d58)
 for(let i=0;i<9;i++){
  let u=11+i*58
  box(u,124,6,35,0x181025);box(u+1,124,4,1,0xc56a5a)
  wire(u,131,u+58,131,7,0x1b1124)
 }
 for(let j=0;j<84;j++){
  let a=j*TAU/84,u=47+13*cos(a),h=139+13*sin(a)
  oval(u,h,4,4,0x160d20)
 }
 for(let j=0;j<84;j++){
  let a=j*TAU/84,u=47+13*cos(a),h=139+13*sin(a)
  oval(u,h,3,3,mod(j+4,21)<8?0x9d695b:0x972932)
  if(j>42)p(u,h-2,mod(j+4,21)<8?0xf6b36c:0xf26a46)
 }
 catAt(183,128,t,0x161124,0xee925c)
}
