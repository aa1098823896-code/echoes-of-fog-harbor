// 四条旧户结局。姓名的钉眼、号码筷架、身高线、签名三次，都是旧影里出现过的东西。
function noteBlossom(x,y,t,j){
 const c=[0xf75141,0xffa83f,0xf5d2ac,0xeb7578][j%4],stem=0x472039
 let h=R(5*sin(j*31+t*.83)),b=y-18-j%6,u=x-5+R(9*cos(j*42))+h
 oval(x,y,3,2,0x491e2e);oval(x,y,1,1,0x160e21)
 path(stem,x,y,x-2,y-8,u,b);path(0xf5b951,x+1,y,x-1,y-8,u+1,b)
 poly(0x48466e,x-1,y-8,x+8,y-17,x+8,y-12)
 poly(stem,x-2,y-6,x-12,y-10,x-8,y-6)
 const r=R(5+sin(t*.75+j))
 for(let n=0;n<6;n++){
  let v=u+R(r*cos(TAU*n/6)),a=b+R(r*sin(TAU*n/6))
  oval(v+2,a+3,4,3,0x822c36)
  oval(v,a,4,4,mix(c,0x781636,n*.05))
  line(v-2,a-2,v,a-3,0xffde98)
 }
 oval(u,b,4,3,0xa23834);oval(u,b-1,2,2,0xffdf6f);box(u-1,b-3,1,2,0xffedad)
}
fadeReel.board=t=>{
 skyRoad(4,t,412,36,108,20);paving(1,108)
 seed=329
 for(let x of [42,342,443]){
  box(x,0,9,125,ink)
  wire(x,27,x+95,1,23,ink)
 }
 panel(47,-4,352,138,ink,0xfb995a,0x63283a,0x3d1932)
 panel(60,8,321,111,0x411d2c,0xffd481,0xe89659,0xad4744)
 for(let j=0;j<10;j++)for(let x=63+(j%2?11:0);x<375;x+=23){
  let y=9+j*11
  box(x,y,min(21,377-x),10,pick([0xd27455,0xd87354,0xd77055,0xe88151,0xe67c52]))
  if(j%3)box(x+2,y+5,6,1,0xc4644c)
 }
 poly(0x8f3943,62,10,378,10,378,12,221,12,79,116,62,116)
 for(let i=0;i<17;i++){
  let x=i<9?94+i*32:105+(i-9)*33,y=i<9?50:93
  if(i===0||i%4===1)box(x-7,y-11,14,14,0xffa96b)
  noteBlossom(x,y,t,i)
 }
 panel(5,4,38,94,ink,0xffb54d,0x982434,0x48223a)
 for(let i=0;i<4;i++)type(18,12+i*20,'听证会堂'[i],0xffde86)
 loftDove(416,120,1,t,0,false)
 lampBloom(315,66,184,136,0xffd694,.22)
 for(let j=0;j<23;j++)oval(mod(41*j+t*11,495)-8,mod(51*j+t*6+3*sin(j+t*.88),158),2,1,j%2?0xffc777:0xff8270)
}
fadeReel.alias=t=>{
 skyRoad(1,t,125,32,93,20);endCurtains(t,true);endWood(80,t)
 for(let x of [71,217,363]){
  box(x-23,42,46,51,0x341b2e);box(x-19,48,38,39,0x70253a)
  for(let j=0;j<4;j++)box(x-14+9*j,48,5,38,0x32172a)
  box(x-23,44,44,2,0xc86644)
 }
 for(let j of [0,1,2]){
  let x=72+j*147,y=121
  riceBowl(x,y,t+.3*j,j===2?-1:1,j%2,false)
  let u=x+(j===2?-46:48)
  panel(u-18,118,36,22,ink,0xffdb95,0x9f2932,0x592337)
  for(let n of [0,1]){
   let v=u+4-n*8,dx=j===2?1:-1
   line(v-28*dx,94,v+24*dx,143,ink)
   line(v-28*dx,93,v+24*dx,142,0xffb05c)
   line(v-28*dx,92,v+24*dx,141,0xc55a31)
  }
  micro(u-5,129,'0'+(j+1),0xffedb8)
 }
 redThermos(452,113,t)
 let x=217+R(sin(t*.44)*3)
 box(x,-2,2,21,ink)
 poly(ink,x-21,28,x-7,12,x+7,12,x+21,28);oval(x,29,18,4,0xff993f);oval(x,30,10,6,0xffebb5)
 lampBloom(x,46,122,94,0xffac54,.33)
}
fadeReel.door=t=>{
 skyRoad(9,t,218,41,110,31);quay(t,9,213,110,156)
 paving(9,122,204)
 railing(140,104,214,18)
 for(let x of [15,86,373,451]){
  box(x,-1,18,141,0x4b3148)
  box(x+3,-1,8,141,0x623545)
 }
 for(let x of [0,311]){
  box(x,0,168,153,0x2a213a)
  for(let j=0;j<165;j+=13)for(let u=x+2+(j%2?12:0);u<x+167;u+=25){
   box(u,j,min(24,x+167-u),12,pick([0x4f364b,0x473248,0x513447,0x452840]))
  }
 }
 panel(153,0,18,150,ink,0xeb9758,0x8c4242,0x462231)
 panel(311,4,20,151,ink,0xffbc6c,0x904342,0x411c29)
 panel(148,-2,183,14,ink,0xf0914b,0x9c4438,0x3f2235)
 poly(ink,149,4,85,-8,85,158,151,136)
 for(let j=0;j<4;j++){
  const u=89+j*14
  poly([0xa44a39,0x984239,0x8c3938,0x873837][j],u,-1,u+13,3,u+13,135,u,138)
  for(let k=0;k<12;k++)box(ri(u+1,u+10),ri(1,131),1,ri(4,18),0x773139)
 }
 for(let y of [31,113]){
  box(89,y,58,13,0x411829);box(89,y+1,57,9,0xce7541)
  for(let u of [97,116,134])screwAt(u,y+5)
 }
 panel(92,64,11,36,ink,0xe68c4b,0x562432,0x2f1c29)
 oval(97,71,5,5,ink);box(96,68,24,6,0x562d3c);box(97,68,22,2,0xffc17b)
 oval(97,93,2,2,ink)
 for(let j=0;j<14;j++)box(312,48+j*5,j%3?8:13,1,j%3?0xffc36a:0xff5b3b)
 micro(297,47,'07',0x602143)
 for(let j of [0,1,2]){
  let x=186+R(mod(28*j+t*(7.5+j*.7),100)),y=129-j*3,d=R(3*sin(t*4.5+j))
  const c=[0x562335,0x38263c,0x552f46][j]
  for(let a of [-1,1]){
   line(x+a,y-11,x+d*a,y,c);line(x+a+1,y-11,x+d*a+1,y,c);box(x+d*a-1,y,5,2,c)
  }
  poly(c,x-5,y-9,x-4,y-23,x+3,y-23,x+6,y-9)
  oval(x,y-27,5,5,c);line(x-4,y-31,x+2,y-32,0xffc063)
  line(x,y-21,x+9,y-18+d,c);line(x,y-21,x-8,y-15-d,c)
 }
 patientFlower(385,138,t)
 lampBloom(200,46,154,109,0xffce79,.28)
}
fadeReel.unbound=t=>{
 skyRoad(11,t,83,27,76,19);quay(t,11,83,76,111)
 endCurtains(t,false)
 endWood(75,t,false)
 const red=0xa02d30,brass=0xffbb60,paper=0xffd18b,blue=0x313051
 wire(4,3,475,12,24,0x431b28)
 for(let j=0;j<17;j++){
  let x=20+j*27,y=R(3+.02*x+23*sin(PI*x/480))
  let w=x+R(sin(j*.64+t*.84)*3)
  line(x,y,w,y+12,ink)
  oval(w,y+12,7,9,0x802539);oval(w,y+11,6,8,0xff4722)
  oval(w,y+12,3,7,0xffa445);box(w-2,y+8,3,8,0xffe394)
  box(w-3,y+2,7,3,0x621c29);box(w-3,y+19,7,2,0x681b29)
  box(w-1,y+21,3,5,0xc63c2b)
  lampBloom(w,y+12,24,25,brass,.3+.12*sin(j*.68+t))
 }
 for(let i=0;i<3;i++){
  const x=132+i*81,y=66+i*3
  sheetOf(x,y,75,92,i===2?0xffe1a9:paper)
  for(let j=0;j<10;j++)box(x+7,y+13+j*8,61,1,0xb27756)
  box(x+7,y+5,60,2,red)
  const xx=i<2?31:R(31*sat(mod(t,13)/2))
  windowTo(x+22,y+24,xx,13)
  type(x+22,y+24,'小满',blue,4)
  windowTo()
  if(i!==2)stampMark(x+18,y+45,i===0?'那夜':'今天',red)
 }
 const a=mod(t,13),v=R(2*sin(t*9)),x=316+R(31*sat(a/2))+v+R(15*ramp(a,2.2,5)),y=103+v-R(26*ramp(a,2.2,5))
 // 鹅黄色的袖口、手与笔，笔尖先到再落下。
 poly(0x442132,x+27,y-9,x+48,y-32,x+73,y-37,460,101,480,159,x+57,y+41,x+22,y+18)
 poly(0xc86948,x+27,y-11,x+51,y-30,x+67,y-33,x+115,y+20,x+80,y+36,x+35,y+18)
 for(let i=0;i<3;i++){
  oval(x+36+i*10,y-6+i*6,17,10,0x9e453b);oval(x+34+i*10,y-7+i*6,16,9,0xf5995e)
 }
 for(let k=-4;k<5;k++)line(x+5,y-3+k,x+83,y-48+k,abs(k)>2?ink:k===0?0x867c92:blue)
 poly(brass,x,y,x+7,y-9,x+11,y-1)
 for(let d of [12,15,63,66,77])line(x+d,y-d*.578-4,x+d+3,y-d*.578+2,brass)
 oval(x+31,y-19,13,6,0xa04136);oval(x+30,y-20,12,6,0xf79d61);box(x+22,y-23,6,3,paper)
 poly(0x573846,x+78,y-13,x+115,y-26,488,94,483,156,426,148)
 poly(0xd67339,x+79,y-17,x+102,y-32,489,75,489,148,x+99,y+55)
 line(x+78,y-16,x+107,y+49,brass)
 oval(81,129,27,6,ink);panel(63,103,39,24,ink,0xc46841,blue,0x1c1a30)
 box(69,107,27,11,paper);box(75,97,16,6,ink);oval(83,99,10,3,0x845f63);oval(83,98,7,2,0x201a32)
 micro(75,110,'1986',blue)
 lampBloom(227,108,133,106,brass,.12)
}

