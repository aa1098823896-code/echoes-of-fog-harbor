
// 雾港外景。海面、城际电车、引路灯和渡船以 480×270 直接绘制。
function lighthouse(x,y,t,lit,sky){
 const pillar=0xeee2bb,shadow=0x85546a
 if(lit){
  const L=sin(t*.54),end=x+R(450*L)
  for(let a=max(0,min(x,end));a<min(W,max(x,end));a++){
   let f=abs(x-a)/450,high=y-63-R(f*28)
   for(let v=high;v<=high+R(3+f*60);v++)glaze(a,v,0xffffba,(.28-.22*f)*(.3+.7*abs(L)))
  }
 }
 poly(0x14203c,x-14,y,x-8,y-51,x+8,y-51,x+14,y)
 for(let i=0;i<=49;i++){
  let k=R(7+i*.105),r=floor(i/11)%2
  box(x-k,y-49+i,k*2,1,r?0x963940:shadow)
  box(x-k,y-49+i,k+1,1,r?0xe4573b:pillar)
  box(x-k,y-49+i,2,1,r?0xffad4e:0xfff2bd)
 }
 for(let i of [-11,-29,-45]){box(x-4,y+i,4,6,ink);box(x-4,y+i,1,4,0xffb058)}
 box(x-12,y-52,26,4,ink);box(x-8,y-62,16,11,0x1b2242)
 box(x-6,y-62,12,10,lit?0xffc348:0x526988)
 if(lit)box(x-5,y-61,7,9,0xffffd7)
 for(let i of [-3,2])box(x+i,y-62,1,10,0x674150)
 poly(ink,x-10,y-63,x,y-72,x+10,y-63);poly(0xe77046,x-8,y-64,x,y-70,x+2,y-64)
 box(x,y-76,1,6,ink);box(x,y-76,2,2,0xff7444)
 for(let j=-12;j<15;j+=4)box(x+j,y-57,1,6,ink)
 box(x-13,y-57,27,1,ink)
 if(lit&&sin(t*.54)<-.64){
  let k=-sin(t*.54)
  for(let j=-18;j<=18;j++)for(let i=-18;i<=18;i++)glaze(x+i,y-58+j,0xffdd76,bloom(i,j,0,0,18,18)*(k-.64)*1.4)
 }
}
function ferry(x,v,t,lights=true){
 const y=R(v+1.1*sin(t*2))
 for(let j=0;j<14;j++){let dx=ri(-62,21);box(x+dx,y+4+ri(0,4),ri(3,20),1,pick([0x9eb9ae,0xf4cf9a,0x4e738d]))}
 poly(0x141d37,x-44,y-6,x+44,y-6,x+36,y+5,x-39,y+5)
 box(x-43,y-5,86,1,0xf7bc76);box(x-38,y+1,78,2,0x943a3c)
 box(x-34,y-18,61,13,0x912f37);box(x-32,y-17,58,9,0xf09950)
 for(let k=0;k<8;k++){
  const u=x-31+k*7
  box(u,y-16,6,7,ink);box(u,y-15,5,5,lights?0xffdb86:0x4c6182)
  if(k%3)box(u+2,y-13,2,3,0xa3563c)
 }
 box(x-37,y-20,66,3,ink);box(x-37,y-20,66,1,0xefbc75)
 box(x+1,y-30,22,10,0xb56347);box(x+2,y-29,21,6,0xf5b85d)
 for(let j=0;j<4;j++)box(x+3+5*j,y-29,4,5,lights?0xffdf8a:0x4f506d)
 box(x,y-31,26,2,ink);box(x-15,y-30,8,10,ink);box(x-15,y-28,8,3,0xac4d3e)
 for(let j=0;j<5;j++){let b=mod(j*4+t*3,21);oval(x-11-b,y-33-b*.6,2+b*.24,1+b*.14,0x535069)}
 box(x+6,y-39,1,8,ink);box(x+5,y-40,3,2,0xffdf94)
 line(x+6,y-35,x-28,y-20,0x49374b);line(x+6,y-37,x+35,y-7,0x49374b)
 for(let k of [-29,-10,11,28]){oval(x+k,y-4,3,3,ink);oval(x+k,y-4,1,1,0x904339)}
 if(lights)for(let i=0;i<20;i++){let b=ri(8,28);box(x+ri(-36,26),y+b,ri(2,7),1,mix(0xffca6d,0x504064,b/29))}
}
function portScene(t,phase='evening',sail=false){
 seed=443
 const dawn=phase==='dawn',storm=phase==='storm',night=phase==='night'
 const sky=dawn?[[0,0x264366],[.45,0x7786a3],[.82,0xff9671],[1,0xffdc87]]:storm?[[0,0x091730],[.48,0x273852],[1,0xa25157]]:night?[[0,0x081530],[.64,0x193659],[1,0x688895]]:[[0,0x101839],[.38,0x35345e],[.68,0x954771],[.86,0xf27160],[1,0xffb25c]]
 const horizon=151
 for(let i=0;i<horizon;i++)box(0,i,W,1,gradient(sky,i/horizon))
 for(let i=0;i<263;i++){let x=ri(0,479),y=ri(0,98);p(x,y,mix(0xfff3c6,read(x,y),.56+.39*cos(t*.67+i)))}
 if(!storm){
  let a=dawn?283:315,b=dawn?120:67,r=dawn?31:18
  for(let j=-58;j<=58;j++)for(let i=-58;i<=58;i++)glaze(i+a,j+b,0xffaf70,.19*bloom(i,j,0,0,58,58))
  oval(a,b,r,r,dawn?0xffe284:0xffedbd)
  if(!dawn){
   oval(a+5,b-3,15,16,gradient(sky,b/horizon))
   for(let j=0;j<31;j++)glaze(a+ri(-7,14),b+ri(-9,8),0xffe6ac,.08)
  }
 }
 for(let j=0;j<55;j++){
  let x=R(mod(ri(0,607)+t*(.35+j%3*.31),608))-128,y=ri(21,138)
  let c=gradient(sky,(y-19)/horizon),a=ri(22,112)
  for(let k=0;k<4;k++){
   let l=x+ri(-9,20),w=ri(15,a)
   box(l,y-k*2,w,2,mix(c,gradient(sky,(y-22-k*5)/horizon),k/5))
   if(!night&&j%2===0)box(l,y-k*2,w*.5,1,mix(c,0xf5796a,k?.12:.36))
  }
 }
 // 两层沿岸建筑、岸吊与高架桥
 for(let layer=0;layer<2;layer++){
  let x=-3,c=layer?0x26223f:night?0x394460:0x633650
  while(x<480){
   let w=ri(5,21),y=151-ri(7,layer?27:44)+R(11*sin(x*.025))+(x>225&&x<364?12:0)
   box(x,y,w,156-y,c)
   if(x%2){box(x+1,y-3,w*.6,4,c);box(x+4,y-ri(4,13),1,12,c)}
   for(let i=0;i<w-2;i+=4)for(let k=y+3;k<150;k+=5)if(rng()>.42)box(x+2+i,k,ri(1,3),2,pick([0xffce7a,0xf47e4e,0xda7051,0x924253]))
   x+=w
  }
 }
 for(let x of [43,196,222,364]){
  let y=x===222?116:110
  for(let i=0;i<2;i++)line(x+i,y,x+24+i,y-17,0x37273e)
  box(x,y,3,36,0x30213b);box(x-6,y,18,5,0x30213b)
  line(x-8,y+1,x-5,y-12,0x312139);line(x-5,y-12,x+24,y-17,0x312139)
  line(x+21,y-15,x+21,y+3,0x312139);box(x+20,y+2,3,2,0x312139)
  p(x-4,y-13,0xff9260)
 }
 for(let j=0;j<6;j++){
  let x=230+j*19
  box(x,137,3,15,ink);line(x,139,x+18,130,ink);line(x,130,x+18,139,ink)
 }
 box(228,130,118,3,ink);box(228,139,122,3,ink)
 let tt=R(mod(t*11,544))-65
 for(let j=0;j<3;j++){box(tt+j*22,123,21,7,0x502b40);box(tt+j*22,124,20,3,0xfeca77);for(let i=4;i<20;i+=5)box(tt+j*22+i,124,1,3,0x3c2b47)}
 box(0,horizon-2,W,4,0x201e37)
 for(let j=151;j<270;j++){
  let f=(j-151)/119
  let c=mix(night?0x346680:storm?0x77445c:0xc96562,0x101e37,sqrt(f)*1.18)
  box(0,j,W,1,c)
  for(let k=0;k<27;k++){
   const a=ri(-8,480)+R(sin(t*1.21+j+k)*3),len=ri(1,11)+f*8
   box(a,j,len,1,mix(c,0x10253f,rng()*.75))
   if(k%4===0)box(a+6,j,len*.6,1,mix(c,night?0x7ec6c9:0xffaf72,rng()*.65))
  }
  for(let x of [171,203,269,313,396,419]){
   let d=ri(-12,9)+R(3*sin(j+t*1.4))
   if(rng()>f*.99)box(x+d,j,ri(1,10),1,mix(0xffcc71,c,abs(d)*.042+.88*f))
  }
 }
 // 灯塔下的狭长堤岸
 poly(0x1d1b37,348,157,363,146,385,142,394,130,440,130,480,136,480,165)
 poly(0x38233b,361,153,393,136,420,142,465,138,480,155,475,159)
 box(378,139,100,6,0x171d37);box(374,136,37,3,0xd36040)
 box(417,123,32,15,0x85404b);box(433,113,3,12,ink)
 poly(ink,413,123,424,114,444,114,454,123)
 for(let j of [420,429,437])box(j,127,5,6,0xffcd67)
 lighthouse(402,138,t,phase!=='storm',sky)
 for(let i=0;i<31;i++){let x=ri(349,469);box(x,ri(148,165),ri(1,10),1,0x111c34)}
 for(let k=0;k<4;k++){
  let x=R(mod(221+k*19+5*t,540))-17,y=R(85+8*sin(.5*t+k))
  path(ink,x-4,y+R(2*sin(t*3+k)),x,y+3,x+4,y+R(2*cos(t*3+k)))
 }
 if(!storm)ferry(sail?R(137+min(220,t*29)):R(310+22*sin(t*.11)),191,t,!dawn)
 else for(let j=0;j<490;j++){let x=ri(1,479),y=mod(ri(0,270)+t*80,270);line(x,y,x-2,y+4,0x53617c)}
}


function quay(t){
 // 近岸防波堤、电线、铆钉和缆绳
 seed=793
 poly(0x111629,0,190,79,195,154,222,299,236,480,223,480,270,0,270)
 for(let j=0;j<26;j++)box(ri(33,465),ri(218,266),ri(6,32),1,0x2b2136)
 for(let x of [6,211,384,464]){
  let y=x===211?191:206
  box(x-6,y+2,13,44,0x0c1124);box(x+3,y+2,2,33,0x413047)
  box(x-8,y,17,5,ink);box(x-6,y,14,1,0xba5946)
  box(x-6,y+7,12,1,0x975143)
  if(x>300)for(let k of [10,13,17])box(x-7,y+k,15,2,0x563444)
 }
 for(let j of [0,2]){
  for(let i=211;i<=464;i++){
   let u=(i-211)/173,dy=u<=1?R(196+15*u+sin(u*PI)*22):R(211+13*sin((i-384)/80*PI))
   box(i,dy+j,1,2,i%7===0?0x4c3447:0x101325)
  }
 }
 for(let i=0;i<480;i++){
  let a=R(-13+sin(PI*i/480)*26)
  box(i,a,1,2,ink)
  if(i%34===5&&a>0){
   box(i-1,a+1,3,5,ink);oval(i,a+6,2,2,0xf68b48);box(i-1,a+6,2,2,0xffda79)
   for(let u=-8;u<9;u++)for(let v=-8;v<=8;v++)glaze(i+u,a+6+v,0xffaa42,.26*bloom(u,v,0,0,8,8))
  }
 }
 for(let j=0;j<12;j++){let x=ri(380,480),y=ri(244,269);path(0x0b1324,x,270,x-2,y,x-6,y-4);line(x-2,y+3,x+3,y-3,0x0b1324)}
}
function titleSeal(x,y,col){
 // 四字横标，笔画在成品格中直接排布。
 const dash=(a,b,w,h=3)=>{box(x+a,y+b,w,h,col);box(x+a+w-3,y+b-1,3,1,col);p(x+a-1,y+b,col)}
 const stem=(a,b,h,w=4)=>{box(x+a,y+b,w,h,col);p(x+a+w,y+b,col)}
 const arm=(a,b,u,v,n=4)=>{for(let j=0;j<n;j++)line(x+a+j,y+b,x+u+j,y+v,col)}
 dash(3,2,27);dash(0,13,33);arm(16,4,11,19,5);arm(11,19,6,26,5);arm(6,26,0,31,5);stem(18,16,13,5);dash(20,29,13,4);stem(30,25,4,3)
 x+=38;arm(16,1,13,17,5);arm(13,17,9,24,5);arm(9,24,0,32,5);arm(17,11,23,23,5);arm(23,23,31,31,5)
 x+=42;arm(5,0,0,10,4);dash(5,5,12);dash(0,15,17);stem(8,7,10)
 arm(8,17,5,25);arm(5,25,-1,31);arm(9,20,14,27)
 stem(19,6,24);stem(30,6,24);dash(20,6,14);dash(20,25,14)
 x+=40;stem(0,5,24,3);stem(8,5,24,3);dash(0,5,11);dash(0,15,10,2);dash(1,25,9)
 arm(13,9,30,3,3);arm(17,1,23,10,4);arm(23,10,31,14);arm(26,7,13,15,3);stem(31,11,5,2)
 dash(13,18,21);arm(18,20,15,28,4);arm(15,28,10,32);stem(24,20,12);dash(25,30,9);stem(31,27,4,3)
}
function titlePage(){
 let t=ui.dim?23:ui.t+8
 portScene(t);quay(t)
 for(let y=0;y<H;y++)for(let x=0;x<275;x++)glaze(x,y,0x0b1227,.75*ramp(x,275,67)*ramp(y,13,86))
 titleSeal(29,40,0x10182d);titleSeal(28,38,0x763341);titleSeal(28,36,0xffedb5)
 box(29,83,28,1,0xe99054);box(146,83,30,1,0xe99054)
 center(58,77,89,'末班渡船',0xffbc69,5)
 let s=autoGame
 type(29,102,'停航六年。今夜，谁又买了票？',0xffdeb0)
 const command=(id,y,label,fn,main,ico)=>{
  const hot=hit(id,29,y,147,23,label,fn),c=hot?0xffeba2:main?0xffb85c:0x1c2b42
  box(32,y+3,147,23,0x0d1426);chamfer(29,y,147,23,2,c)
  box(33,y,138,1,mix(c,cream,.32))
  icon(ico,40,y+6,hot||main?0x262136:C.mint,c)
  type(62,y+5,label,hot||main?ink:0xe1eece,1)
  icon('play',155,y+6,hot||main?ink:C.mid,c)
 }
 command(s?'continue':'start',128,s?s.ended?'回顾结局':'继续值班':'开始故事',s?()=>loadRun(autoGame):()=>begin(),true,'eye')
 command('modes',157,s?'新游戏与模式':'更多模式',()=>go('modes'),false,'book')
 command('vault',186,'存档与成就',()=>go('vault'),false,'pin')
 if(s)type(30,216,routeLabel(s)+'　'+stampTime(s.day,s.min),C.gold)
 else type(30,216,'四个夜班　一次最后的去电',0xebca9b)
 if(!diskOK)type(31,233,'存储受限，请导出进度',C.red)
 miniMenu('help',29,247,'怎么玩',()=>go('help'))
 miniMenu('credits',92,247,'制作',()=>go('credits'))
 miniMenu('sound',367,247,ui.autoSound?'声音开':'声音关',()=>enableAudio(!ui.audio))
 miniMenu('full',429,247,'全屏',toggleFull)
}
function miniMenu(id,x,y,text,run){
 let hot=hit(id,x-5,y-3,tw(text)+10,19,text,run)
 type(x,y,text,hot?C.amber:0x9ab4bd)
 if(hot)box(x,y+13,tw(text),1,C.amber)
}
function bigPanel(name,tone='night',exit=mainTitle){
 portScene(ui.dim?8:ui.t,tone)
 shadeBox(0,0,480,270,0x101424,.4);box(48,13,388,246,0x0e1729)
 panel(44,9,390,246,0x091527,0x538c8a,0x0e2631,0x142738)
 box(48,13,382,24,0x1b434c);box(49,13,4,24,C.amber)
 type(62,19,name,C.gold,1)
 if(exit)btn('back',382,16,41,18,'返回',exit,'flat')
}
function modesPage(){
 bigPanel('选择本次值班')
 const items=[
  ['故事','四个夜班。查船票、管生活，自己决定帮谁。','story','eye'],
  ['自行调查','不标出主线证物。听证词、调录像，卡住可单独求助。','manual','find'],
  ['从容故事','同一条完整故事线，免房租，无饥饿与疲劳。','easy','book'],
  ['自由观察','四路随时切换。拖动时钟，观察四天的生活。','free','clock'],
  ['自由值班','每天接四份随机委托，赚取报酬，挑战连班。','endless','mail'],
  ['自编委托','布置物件、出题，自己试玩或把委托带走。','studio','settings']]
 items.forEach(([s,tip,id,ic],i)=>{
  const y=41+34*i
  const hot=hit('mode-'+id,55,y,369,32,tip,()=>id==='studio'?openStudio():begin(id))
  box(55,y,369,32,hot?C.hover:C.base);box(55,y,3,32,i===0?C.amber:C.mid)
  icon(ic,68,y+9,hot?C.gold:C.mint,hot?C.hover:C.base)
  type(91,y+2,s,hot||!i?C.gold:C.text);type(91,y+17,tip,hot?C.white:0x99cbb8)
  icon('play',403,y+10,C.mint)
 })
}
function fullPage(){
 if(ui.page==='title')return titlePage()
 if(ui.page==='modes')return modesPage()
 if(ui.page==='city')return cityPage()
 if(ui.page==='shop')return shopPage()
 if(ui.page==='sail'||ui.page==='ending')return endingPage()
 if(ui.page==='work')return workPage()
 if(ui.page==='crew')return crewPage()
 if(ui.page==='threads')return threadsPage()
 if(ui.page==='studio')return studioPage()
 if(ui.page==='credits')return creditsPage()
 if(ui.inTitle||ui.page==='help'){
  portScene(9,'night')
  shadeBox(0,0,W,H,0x0c1425,.4)
  panel(60,12,360,187,ink,C.mid,C.black,C.low)
  if(ui.page==='vault')vaultPage()
  if(ui.page==='help')helpPage()
  if(ui.page==='badges')badgesPage()
  type(68,212,'雾港市  /  夜航值班室',C.text)
 }
}
