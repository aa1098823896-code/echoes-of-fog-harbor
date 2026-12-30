// 桌面上的老物件。屏幕遮挡在几何边界处截止。
function readingLamp(){
 const on=ui.lamp,brass=0xb77339
 // 配重底座、弯管与调节旋钮
 oval(459,177,25,5,0x281b2a)
 oval(459,174,23,6,0x2b1e2c)
 oval(459,172,22,6,0x654033);oval(459,171,22,4,brass)
 oval(459,171,19,3,0x44302e)
 box(450,170,17,2,0x8e5632)
 path(0x241b29,456,170,463,165,468,148,468,115,455,108)
 path(0x241b29,461,170,469,165,473,147,473,109,455,102)
 for(let i=0;i<6;i++)path([0x553035,brass,0xfdb756,0x9d5c32,0x674034,0x381f2b][i],454+i,172,464+i,162,468+i,149,468+i,113,457+i,105)
 for(let j=0;j<3;j++){box(467,142+2*j,8,2,0x4c2b2c);box(468,142+2*j,5,1,0xf8b450)}
 oval(468,110,7,7,0x241b29);oval(468,110,6,6,0x99612f);oval(467,109,5,5,0xe99d47)
 oval(468,110,3,3,0x974535);line(466,111,469,108,0x66402c)
 // 带链开关，翡翠色陶瓷灯罩
 for(let y=112;y<138;y++){p(434,y,y%2?0x8a5432:0xffc971)}
 oval(434,137,2,3,0x623328);box(433,135,2,3,0xffcb65)
 chamfer(442,76,13,11,2,0x2c1a25);box(443,77,11,6,0xb3783e);box(445,77,3,5,0xffd77d)
 for(let i=0;i<2;i++)box(442,80+2*i,13,1,0x70422d)
 let edge=0x11202a
 poly(edge,421,111,425,96,430,89,438,83,455,83,462,89,469,107,470,114,422,117)
 poly(0x155153,423,110,427,96,434,87,440,85,454,85,460,89,466,103,467,111)
 poly(0x22846b,424,109,429,95,435,88,441,85,450,85,456,91,460,108)
 poly(0x3d9e6c,427,108,431,95,437,88,444,85,450,88,444,90,438,98,436,108)
 path(0x85c878,431,99,435,92,440,88,444,87,449,87)
 path(0xc1de83,435,92,440,89,444,88)
 box(435,93,2,2,0xffe391);p(431,102,0xf2c672)
 path(0x429061,455,86,460,94,464,108)
 box(431,105,10,1,0x65b66c)
 // 灯的开口为斜椭圆
 for(let i=-24;i<=24;i++){
  let a=445+i,b=111+R(i*.12),r=R(5*sqrt(max(0,1-i*i/600)))
  box(a,b-r-1,1,2*r+4,0x2a1e29)
  box(a,b-r,1,2*r+2,0xb67035)
  if(r>0)box(a,b-r+1,1,2*r,on?0xffcb65:0x5b3735)
  if(r>2)box(a,b-r+2,1,2*r-3,on?0xfff2a1:0x865343)
 }
 oval(444,113,6,4,on?0xfff5c6:0x6e5040)
}
function phone(){
 // 盘绕的听筒线
 const offHook=ui.on&&ui.page==='phone'
 path(0x171526,428,offHook?170:187,418,189,417,201,417,221,408,230,419,231)
 for(let j=0;j<15;j++){
  let x=406+j*2,y=231+R(3*sin(j*.45))
  oval(x,y,2,3,0x141327);oval(x,y,1,2,0x4d3144);p(x,y-2,0x9a5451)
 }
 oval(452,233,37,6,0x261829)
 poly(0x181629,421,198,429,184,471,184,480,216,480,232,424,234,419,229)
 poly(0x672038,422,201,429,190,473,188,481,220,481,230,424,232,421,228)
 poly(0xbc3931,422,220,429,193,474,193,480,223,426,225)
 poly(0xe05230,423,216,428,193,467,193,475,221,425,221)
 path(0xff9961,422,216,428,194,461,194)
 box(424,222,51,1,0xff8445);box(427,225,45,2,0x9c2a32);box(432,228,39,2,0x431e2b)
 // 手拨号盘
 let x=450,y=208
 oval(x,y+1,16,13,0x802333);oval(x,y,16,13,0x392432);oval(x,y-1,15,12,0xe39863)
 oval(x,y,13,11,0xbe6142);oval(x,y-1,8,6,0x672834);oval(x,y-1,6,5,0xf0cf9b)
 box(x-4,y-2,9,1,0xb67759);box(x-3,y,6,1,0x724341)
 for(let i=0;i<10;i++){
  let a=.78+i*.545,h=x+R(12*cos(a)),v=y-1+R(9*sin(a))
  oval(h,v+1,2,2,0xffaf69);oval(h,v,2,2,0x482534);p(h,v,0x211729)
 }
 path(0x352330,464,210,461,210,459,213)
 // 拿起听筒时露出压簧和凹下去的托架。手柄移出机位，垂下来的听筒线绕回桌面。
 if(offHook){
  for(let u of [429,465]){
   box(u-3,179,10,11,0x491931);box(u-2,179,8,9,0xb23832)
   box(u-2,179,7,2,0xf16a44);box(u,182,4,5,0x5e2831)
   box(u,178,3,5,0x997671);box(u,177,3,2,0xf4b970)
  }
  box(437,184,24,5,0xb53929);box(437,184,24,1,0xff7449)
  box(447,186,6,2,0xffbd53)
  for(let j=0;j<21;j++){
   const a=420+R(2.6*sin(j*.3)),b=192-j*2
   oval(a,b,2,2,0x151120);box(a-1,b-1,3,1,0x674359)
  }
  path(0x251923,421,150,428,145,442,147,453,156,477,160,479,159)
  path(0x674359,421,151,428,146,442,148,453,157,477,161,479,160)
  return
 }
 // 胶木手柄，两端遮在拨号盘外
 chamfer(418,179,62,12,6,0x301829)
 chamfer(421,178,61,11,6,0x692234)
 chamfer(422,178,58,9,5,0xd93f31);box(428,178,47,2,0xfc7546)
 box(437,181,25,1,0xff9851);box(437,186,22,2,0x932831)
 for(let a of [417,464]){
  chamfer(a,180,18,17,6,0x281929);chamfer(a+1,179,16,15,5,0xa82f30)
  chamfer(a+1,180,15,12,4,0xe7442c);box(a+3,181,9,2,0xff9350);box(a+3,182,3,1,0xffd584)
  box(a+2,191,13,2,0x8c2632);box(a+4,194,10,1,0xcc432e)
 }
}
function coffee(t){
 oval(33,228,33,7,0x382037)
 oval(34,225,29,8,0x291b2d);oval(34,224,27,7,0xb28c62)
 oval(34,223,24,5,0x73504c)
 // 把手，开口，搪瓷缺口，山形商标
 for(let i=0;i<5;i++){
  let c=[0x201926,0x82443c,0xc3764f,0xf8ac60,0x6b3940][i]
  path(c,46,199-i,59-i,199-i,63-i,204,60-i,212,48,219-i)
 }
 box(13,192,38,29,0x1f1b29)
 oval(32,221,18,5,0x231e2e);oval(32,219,18,5,0x733739)
 box(15,193,34,26,0xcb5539);oval(32,217,17,5,0xbb4830)
 box(15,194,5,24,0x742d37);box(20,195,6,25,0x9f3334)
 box(36,196,10,23,0xef7140);box(39,196,3,20,0xff9850)
 box(15,212,1,7,0xa44e38)
 path(0xee9b55,18,219,25,222,39,222,44,220)
 oval(32,192,19,6,0x322133);oval(32,191,18,5,0xf8cf87);oval(32,191,16,4,0x9c5642)
 oval(32,192,15,3,0x3a2430);box(36,190,6,1,0xaf6352);box(34,191,4,1,0x74404a)
 box(18,194,5,1,0xffe6b3);p(37,196,0x7d3736)
 oval(31,208,6,6,0x853336);oval(32,207,6,6,0xfcc876)
 poly(0x633140,26,210,31,204,34,208,35,206,38,210);box(29,211,7,1,0x873936)
 box(45,201,1,7,0xffcb73)
 for(let j=0;j<2;j++)for(let i=0;i<21;i++){
  let a=30+j*7+R(2.4*sin(i*.39-t*1.54+j)+sin(i*.14+t*1.95))
  glaze(a,189-i,0xffddaf,(.5+.45*sin(i*.3-2*t+j))*(1-i/21)*.57)
  glaze(a-1,189-i,0xffd6b2,.16*(1-i/21))
 }
}
function objects(t,L){
 readingLamp();phone();coffee(t);ledger();notepad();mouseAndBills();keyboard()
}
const bloom=(x,y,a,b,w,h)=>max(0,1-((x-a)/w)**2-((y-b)/h)**2)**2
function lightRoom(s,L,t){
 let night=1-L.day,weather=1-L.rain*.3
 let [gx,gy,gw,gh]=glass
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  if(x===gx&&y>=gy&&y<gy+gh){x+=gw-1;continue}
  const idx=x+y*W,c=frame[idx],r=c>>16,g=c>>8&255,b=c&255
  let windowZone=x<52&&y<=120
  let desk=y>=174
  let sun=L.warm&&x<137?bloom(x,y,17,70,120,205)*L.warm*weather:0
  let light=ui.lamp&&x>307?bloom(x,y,445,119,54,96)+.45*bloom(x,y,422,214,115,71):0
  const beam=(y>112&&y<198&&x>422&&(x>433-(y-112)*.31&&x<466+(y-112)*.26))?1:0
  let emission=ui.on&&y>84&&x<439?.83*bloom(x,y,207,204,232,115)+.28*bloom(x,y,345,185,88,101):0
  let q=windowZone?.89:desk?.74:.87
  if(x>=55&&x<=425&&y>4&&y<227)q=.89
  let base=q*(1-night*.49)*weather
  let warmth=sun*.48+light*.88*(1+beam*.45),cool=emission*.34
  let rr=r*(base+warmth*.79+cool*.24)+warmth*17
  let gg=g*(base+warmth*.48+cool*.9)+warmth*7
  let bb=b*(base+.20+cool*1.32+warmth*.12)+7*night
  if(ui.on&&x===387&&y>=217&&y<=219){rr=r;gg=g;bb=b}
  if(ui.lamp&&x>420&&x<471&&y>=107&&y<=120&&r>220&&g>=180){rr=255;gg=236;bb=max(bb,140)}
  if(night&&windowZone){rr+=r*night*.13;gg+=g*night*.18;bb+=b*night*.19}
  if(y>239&&x<152){rr+=sun*22;gg+=sun*13}
  frame[idx]=rgb(rr,gg,bb)
 }
}

function notepad(){
 seed=244
 // 信封压在手册下方
 poly(0x332137,25,248,75,231,96,267,71,273,31,272)
 poly(0xb38365,26,246,79,229,93,259,61,272,36,274)
 poly(0xe4b987,26,246,79,229,90,255,57,272,36,274)
 path(0x8d5857,26,246,62,256,79,229)
 path(0xf5d396,27,246,62,254,79,229)
 oval(58,253,5,4,0x84353a);oval(58,252,4,3,0xd44a32)
 path(0xff874b,55,252,57,250,60,250);p(58,253,0x6f2535)
 // 布脊活页册
 poly(0x251a2c,74,235,138,229,142,269,75,275)
 poly(0x185258,74,233,135,229,141,270,77,275)
 poly(0xc9834c,79,234,135,230,139,267,83,273)
 poly(0xe4c18e,80,234,134,230,137,267,84,273)
 for(let j=0;j<7;j++){let x=79+floor(j/3),y=236+j*5;box(x,y,4,3,0x492e3b);box(x-2,y,6,1,0xffd58c);p(x-2,y+1,0x9b6662)}
 for(let j=0;j<6;j++)line(84+j/2,244+j*5,133+j/2,240+j*5,0xc49172)
 for(let j=0;j<3;j++){
  let y=245+j*5,x=87+j
  box(x,y,2,2,j===0?0xbb3c2b:0x69505a)
  for(let i=0;i<ri(12,29);i++){
   let m=x+5+i,d=y+ri(0,1)-floor(i/12)
   if(rng()<.73)box(m,d,1,ri(1,2),0x624148)
  }
 }
 if(ui.notes.length){
  const n=ui.notes[0]
  micro(88,237,dateTime(hourAt(n.time)),0x573542)
  box(111,238,6,1,0xad704d)
  for(let i=0;i<min(3,ui.notes.length);i++){
   let a=135+i,b=234+i*8
   box(a,b,8,6,0x4a3142);box(a,b,7,5,[0xf39342,0x429487,0xdd4141][i]);box(a,b,6,1,0xffd476)
  }
 }else{micro(88,237,'01',0x573542);box(100,238,16,1,0xad704d)}
 // 笔尖与木纹
 path(0x332033,125,232,108,265,111,266,129,234)
 for(let i=0;i<4;i++)line(126+i,232,111+i,261,[0x7e302e,0xe05536,0xfba353,0xb9382c][i])
 poly(0xfcd397,111,260,114,261,110,265)
 line(110,264,109,266,0x2b1b2a);line(125,234,128,235,0x794235)
 line(126,233,129,234,0xead497)
 box(126,231,4,2,0x3a2b3b);box(127,231,2,1,0x815859)
}
function keyboard(){
 const rim=0x332536,ivory=0xe3bf92
 poly(0x171521,142,235,348,235,364,269,130,269)
 poly(0x614651,144,235,346,235,362,269,132,269)
 poly(0xb0846d,144,235,346,235,360,269,133,269)
 poly(ivory,145,235,345,235,359,269,135,269)
 box(146,235,199,1,0xf2d3a4)
 poly(0x784d4a,147,238,343,238,355,269,138,269)
 function key(x,y,w,c,n=1){
  let shift=R((x-240)*.013)
  box(x,y+1,w,6,0x281d2c);box(x,y+1,w-1,5,mix(c,0x2f1f2c,.55))
  box(x+1,y,w-2,5,mix(c,0x4c333f,.27));box(x+1+shift,y,w-2,4,c)
  box(x+1+shift,y,w-2,1,mix(c,0xfbedc2,.54))
  if(n>0){box(x+2+shift,y+1,n,1,0x654048);if(n>1)p(x+2+shift,y+2,0x62404a)}
 }
 seed=711
 for(let row=0;row<5;row++){
  let x=148-row*2,y=239+row*7,span=145+4*row
  const sizes=[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,2],[1.6,1,1,1,1,1,1,1,1,1,1,1,1,1,1.4],[1.9,1,1,1,1,1,1,1,1,1,1,1,1,2.1],[2.2,1,1,1,1,1,1,1,1,1,1,1,2.8],[1.6,1.5,1.3,7,1.4,1.6,1.6]][row]
  let a=0
  for(let col=0;col<sizes.length;col++){
   const b=a+sizes[col],u=x+R(a*span/16),w=R(b*span/16)-R(a*span/16)
   let c=col===0&&row===0?0xe45a39:row===2&&col===sizes.length-1?0x458d84:sizes[col]>1&&sizes[col]<=3?0x9c8580:pick([0xdab487,0xe5c195,0xd9b391])
   if((ui.down==='keys'&&inBox([u,y,w,8],ui.mx,ui.my))||(ui.down==='play'&&row===4&&col===3))c=mix(c,0xff9f4c,.51)
   key(u,y,w,c,ri(1,3));a=b
  }
  for(let j=0;j<4;j++)key(x+span+7+10*j,y,10,row===0?0x6f6266:j===3?0x997567:0xddbb89,ri(1,2))
  box(x+span+3,y,3,7,0xc19d7f)
 }
 for(let j=0;j<3;j++)box(309+j*7,236,4,1,j===1&&ui.on?0x58db99:0x583c4a)
}
function mouseAndBills(){
 // 鼠标垫、线与旧鼠标
 poly(0x1a1927,365,237,403,235,430,270,364,270)
 poly(0x304053,367,238,403,237,426,270,365,270)
 path(0x566365,368,266,369,240,403,239)
 for(let i=0;i<2;i++){
  path(i===0?0x23182c:0x895857,380+i,243,373+i,237,372+i,232,380+i,229,400+i,230,407+i,227)
 }
 oval(390,259,15,17,0x211e2f)
 chamfer(375,242,26,30,9,0x714d52)
 chamfer(375,241,24,29,8,0xba886d)
 chamfer(375,242,22,25,7,0xe0b586)
 chamfer(377,242,18,17,5,0xeacb9d)
 path(0x5f4753,375,253,389,253,396,251);line(384,242,386,253,0x493242)
 box(385,245,3,5,0x60444b);box(385,245,1,4,0x84594e);box(378,244,4,1,0xffebc1)
 // 角落零钱与有日期的票据
 poly(0x362132,430,251,477,234,492,266,437,276)
 poly(0xb4886a,430,249,479,235,490,264,436,275)
 poly(0xefd0a1,430,248,478,234,488,263,436,273)
 line(436,251,480,238,0xb56c64)
 for(let i=0;i<5;i++)line(442+i,254+i*3,466+i,247+i*3,0x996755)
 for(let [a,b] of [[440,245],[425,254],[427,252],[454,262]]){
  oval(a,b+1,6,4,0x442737);oval(a,b,5,4,0xc37c40);oval(a,b-1,5,3,0xe6a849)
  oval(a,b-1,3,2,0xb96b3e);box(a-1,b-2,2,2,0xfcd26d)
  box(a-3,b-4,4,1,0xffda80)
 }
}
function ledger(){
 // 折角小报与旧钥匙
 poly(0x4b2935,0,230,31,237,24,269,0,269)
 poly(0xc29b7a,0,229,30,236,22,269,0,269)
 line(0,231,25,237,0xeccc99)
 for(let a=0;a<3;a++)line(1,237+a,24,242+a,0x543540)
 for(let a=0;a<8;a++)for(let j=0;j<2;j++)line(j*11-1,243+a*3+j*2,j*11+7,245+a*3+j*2,0x795550)
 oval(17,253,5,5,0x332539);oval(17,252,4,4,0xd1984f);oval(17,252,2,2,0x71433d)
 for(let i=0;i<3;i++)line(20,254+i,30,264+i,i?0xc18a51:0x3b2736)
 line(28,264,31,261,0xdda65e);box(26,261,2,2,0x774737)
}
