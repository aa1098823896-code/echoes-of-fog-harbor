// 白沙，透过棉布的风。
function privacyScreen(x,y,w,h,c,t){
 let s=mix(c,ink,.44),l=mix(c,0xffdfa0,.31)
 for(let j=0;j<w;j++){
  const n=sin(j*.81)+.2*cos(j*.41),b=R(1.5*sin(t*.25+j*.36)),u=R(1.6*sin(t*.34+j*.17))
  const a=n<-.4?s:n>.66?l:c
  box(x+j,y,1,h+b,a)
  box(x+j+u,y+h-8+b,1,10,mix(a,0x6e4e59,.22))
  p(x+j+u,y+h-5+b,0x925858)
 }
 box(x-4,y-4,w+8,3,ink);box(x-4,y-4,w+8,1,putty)
 for(let i=0;i<w;i+=7)box(x+i,y-6,2,9,0xc7bcac)
}
function littleFan(x,y,t,k=0){
 line(x,y,x+2,y+24,wood)
 for(let i=0;i<4;i++){
  let a=t+i*PI/2
  poly([0xd6594a,0xf3ac62,0xf7d9b1,0x5784aa][(i+k)%4],x,y,x+9*sin(a),y+9*cos(a),x+6*sin(a+.83),y+6*cos(a+.83))
 }
 oval(x,y,2,2,copper);p(x,y,putty)
}
function wardBed(x,y,c=0x608aa2){
 oval(x+54,y+32,60,4,0x2e293e)
 for(let j of [0,106]){
  box(x+j,y-14,4,46,ink);box(x+j+1,y-14,2,41,0xaf9273);oval(x+j+2,y+29,4,4,ink);p(x+j+2,y+29,putty)
 }
 box(x,y,110,17,ink);box(x+1,y+4,106,9,0xd3bb9a)
 box(x,y+14,110,2,0x857688)
 oval(x+24,y-1,21,7,0xaea093);oval(x+22,y-3,19,6,0xf6d9a6)
 box(x+34,y-7,70,21,c);box(x+34,y-7,69,3,mix(c,cream,.55));box(x+33,y-8,12,22,0xede3c9);box(x+44,y-5,1,19,0xc5b5a6)
 for(let i=0;i<3;i++){
  let u=x+56+14*i
  poly(mix(c,ink,.15),u,y+14,u+7,y-2,u+5,y+12,u+9,y+14)
 }
 box(x,y-23,4,21,0x987d70);box(x,y-23,12,4,0xb89883);box(x+10,y-22,2,18,0xb09a8a)
}
function whiteCart(x,y,w,c=0xa69c9a){
 for(let i=0;i<2;i++){
  let a=x+i*(w-4)
  box(a,y,4,44,ink);box(a+1,y,2,44,c)
  oval(a+2,y+44,4,4,ink);oval(a+2,y+44,2,2,c)
 }
 for(let j of [0,30]){box(x-2,y+j,w+4,6,ink);box(x-1,y+j,w+2,4,c);box(x-1,y+j,w+2,1,putty)}
}
function redMark(x,y,r=5,c=0xc53636){
 const w=max(1,R(r/3));box(x-w,y-r,w*2+1,2*r+1,c);box(x-r,y-w,2*r+1,2*w+1,c)
}
makeSet(16,[0x6e899f,0xabc9c1,0x6a5969,3],[174,22,0xffd789],[60,11,153,74,4],[[56,111],[179,110],[213,82],[88,125]],
 [[150,1,'pour'],[94,-1,'fold'],[125,-1,'write'],[176,1,'clean']],
 [[15,16,21,56,'牵引绳','绳子松松地挽在一起，最下端系了一个可以挂住手指的圈。'],[103,47,34,30,'窗台','朝南的第一个窗格上，有人用手指写了个很浅的家。'],[26,86,24,22,'床号牌','号码牌翻了面。风吹起来，背后能瞧见十八。']],
 s=>{
  for(let y of [88,100,111]){box(0,y,250,3,0x455166);box(0,y,250,1,0xd0b9a3)}
  line(24,6,24,64,putty);oval(24,64,4,4,0xbb936d);oval(24,64,3,3,0x726986);box(20,33,9,7,putty);redMark(24,36,2)
  privacyScreen(42,8,40,89,0x97b7c2,s.t);privacyScreen(192,9,32,87,0xbcb5b4,s.t*.25)
  floweringPot(159,84,17,2)
  lampRail(127,3,57,0xf2dbb0);wallArt(222,24,28,41,0xeccdaa,2)
  tableAt(168,106,85,32,0xcebaa9,0x946b67);jars(206,106,3)
  box(178,83,13,23,ink);box(179,84,11,21,0xb54832);box(181,80,7,4,putty);box(181,89,2,11,0xffb665)
  box(0,86,21,29,0x503952)
  wardBed(31,115);littleFan(51,73,s.t*2.4)
  panel(31,88,14,14,ink,putty,0xf3d9ad,wood);micro(34,93,mod(s.m,15)<2?'18':'05',0x502f42)
 },s=>{
  whiteCart(182,113,51,0x7f92a0);phial(221,111,0xae4633,19);jars(193,111,2)
  for(let i=0;i<4;i++)box(189,139-4*i,35,4,i%2?0xa99392:0xdcd3b6)
  box(4,124,15,46,ink);box(7,124,9,45,0x755367)
  for(let i=0;i<3;i++)littleFan(9+13*i,123+7*i,s.t*1.7+i,i)
  oval(141,151,17,4,0x3f3348)
  if(!s.facts.some(f=>f.link!=='task'&&f.id===64)){
   box(129,135,24,16,0x80515b);oval(141,135,12,3,putty);oval(141,135,10,2,0x555575)
  }
 })
function washer(x,y,t){
 panel(x,y,49,58,ink,0xe3d6ae,0xa29ca2,0x646379)
 box(x+4,y+4,40,9,0x3c3851);box(x+7,y+7,11,3,0xdea060)
 for(let j=0;j<3;j++)oval(x+29+j*6,y+8,2,2,j?0xa6a1a1:0xf56542)
 let u=x+24,b=y+34
 oval(u,b,18,18,ink);oval(u,b,17,17,0xc9b9aa);oval(u,b,14,14,0x34324c)
 for(let i=0;i<11;i++){
  let a=i*.84+t*2.5,r=6+4*sin(i)
  oval(u+r*sin(a),b+r*cos(a),4,4,[0x7e9eb5,0x59668a,0xd1c5b7,0x8a778b][floor(i/3)])
 }
 box(u-10,b-7,12,1,0xcfcabe);box(u-7,b-5,15,1,0xabbcca)
}
function linenPile(x,y,n){
 for(let i=0;i<n;i++){
  let a=x+ri(-3,3),b=y-6*i,c=pick([0xebc7ad,0xcdb4b0,0xb6b5bf,0x9a9db7])
  box(a,b-5,34,6,mix(c,0x823465,.38));box(a+1,b-6,34,5,c);box(a+1,b-6,32,1,mix(c,putty,.7));box(a+4,b-3,2,1,0xaa4c40)
 }
}
makeSet(17,[0x4d657d,0x7d6272,0x5d5264,4],[128,24,0xfde6be],[17,12,92,45,4],[[129,112],[57,72],[204,92],[36,128]],
 [[143,-1,'iron'],[112,-1,'fold'],[77,-1,'dial'],[166,1,'lift']],
 [[1,63,48,55,'洗衣机','从左数第一台，转一圈就会停一下。滚筒里少了一颗不锈钢的扣子。'],[143,11,37,33,'一双手套','一只缝了白线，另一只缝了红线。两只都是给左手的。'],[193,125,42,33,'旧藤篓','底下是空的。只要藏在里面就可以隔着竹片看见整条街。']],
 s=>{
  box(0,55,250,6,ink);box(0,55,250,2,amber)
  for(let x of [1,52])washer(x,62,x===1?TAU/2.5*ramp(mod(s.m,6),.98,6):s.t*.52)
  pipe(179,0,179,96,0xae6f66);pipe(3,0,3,100,0xb6927e)
  rack(187,9,62,109,4,0x98534a)
  for(let i=0;i<4;i++)linenPile(197,33+i*26,3)
  shortCord(0,3,248,6,12,plum)
  for(let i=0;i<7;i++){
   let x=21+i*32,b=4+R(12*sin(x*PI/248)),c=i%2?0xf1cbad:0xb8c8d1
   if(i===3)continue
   if(i===4){
    for(let j=0;j<2;j++){let a=x+j*16;box(a,b,11,18,0xc79d64);box(a-3,b+6,5,7,0xc79d64);for(let k=0;k<4;k++)box(a+k*3,b+13,2,ri(9,13),0xf6b663);box(a,b+4,11,1,j?0xa8312b:cream)}
   }else{
    privacyScreen(x,b,26,ri(19,41),c,s.t*i*.43)
    box(x+3,b-3,3,6,copper);box(x+20,b-2,3,6,copper)
   }
  }
  ceilingLight(124,14,0x72648b,true)
  tableAt(93,111,98,33,0xb9846d,0x835464)
  linenPile(103,111,1);linenPile(151,110,4)
  steamAt(118,100,s.t,3,0xe9d4ca)
 },s=>{
  for(let x of [17,197]){
   oval(x+11,151,30,6,0x2a2137);box(x-14,128,50,23,0x895457)
   for(let k=0;k<5;k++)box(x-14,130+4*k,50,2,0xcb8350)
   for(let k=0;k<9;k++)box(x-12+5*k,129,2,21,0x724449)
   oval(x+10,128,25,5,0xf9bc68);oval(x+10,128,21,3,0x422539);linenPile(x-5,129,x<30?3:2)
  }
  for(let i=0;i<11;i++){
   let a=R(mod(11+i*39+2*sin(s.t+.5*i),220)),b=145-R(mod(s.t*(3+i*.4)+i*17,75))
   if(a>83&&a<175)continue
   oval(a,b,2,2,0x797993);p(a-1,b-1,cream)
  }
 })


function doveAt(x,y,t,k=0,fly=false){
 let d=k%2?-1:1,c=[0xeee7c9,0xacb5c9,0x6f829e][k%3],h=mix(c,0x473755,.33)
 let n=fly?0:R(1.7*sin(k+3*t))
 if(!fly){box(x-2,y-3,5,3,0xb66a50);box(x-3,y-1,8,1,copper)}
 oval(x,y-6,7,4,h)
 poly(h,x-d*2,y-6,x-d*13,y-9,x-d*12,y-6,x-d*3,y-4)
 oval(x+4*d,y-9+n,4,5,c);oval(x+6*d,y-12+n,4,3,c)
 box(x+10*d-1,y-13+n,3,2,copper);p(x+7*d,y-13+n,ink)
 box(x+3*d-2,y-8+n,6,2,0x716990)
 if(fly){
  let r=R(13*sin(t*12+k))
  poly(c,x-3,y-7,x-6*d,y-8+r,x-12*d,y-10+r,x+4*d,y-5)
  line(x-2,y-6,x-9*d,y-6+r,h)
 }else{
  oval(x-2*d,y-6,6,3,c);box(x-3*d-1,y-6,2,3,h)
 }
}
function loft(x,y,n,c=0x8b4c37){
 for(let i=0;i<n;i++){
  let b=y+29*i
  for(let j=0;j<2;j++){
   let a=x+j*27
   panel(a,b,28,29,ink,0xc2875e,c,wood)
   oval(a+14,b+12,9,9,0x322332);box(a+5,b+12,19,10,0x302238);box(a+3,b+20,22,3,amber)
   micro(a+12,b+23,String(i+1),cream)
  }
 }
 box(x-4,y-4,62,5,ink);box(x-2,y-4,58,3,copper)
 poly(ink,x-8,y-3,x+27,y-18,x+61,y-3)
 poly(0x9e3835,x-3,y-4,x+27,y-16,x+59,y-4)
}
makeSet(18,[0x665367,0xa66859,0x934f44,0],[65,24,0xffce8a],null,[[169,102],[51,126],[213,71],[85,80]],
 [[123,-1,'raise'],[92,-1,'pluck'],[153,1,'sort'],[74,1,'hush']],
 [[8,38,27,28,'一号巢箱','巢的边缘用细铁丝加固了。里头垫着一整张退回来的成绩单。'],[131,14,49,29,'风向旗','末端绑得很牢。鸽子把上面的一排小珠子啄得只剩了一颗。'],[185,52,58,62,'铁门','把手放得很低。有人蹲着穿过这道门，自己把自己关在了楼顶。']],
 s=>{
  horizon(0,0,250,122,s.m,s.t,2)
  let h=R(6*sin(s.t*1.6))
  for(let j=0;j<4;j++){
   let a=R(mod(s.t*(12+j*2)+j*37,289))-16
   doveAt(a,17+9*j+R(5*sin(s.t*.41+j)),s.t*.6,j,true)
  }
  box(0,101,250,22,0x76525b);box(0,100,250,5,0x3c2e46);box(0,100,250,1,0xe4a674)
  for(let a=0;a<250;a+=31){box(a,73,4,34,0x422744);box(a,74,1,25,0xc4775b)}
  box(0,72,250,4,ink);box(0,72,250,1,copper)
  box(134,11,3,87,0x553444);box(135,11,1,87,amber)
  poly(0xbc3437,136,18,154,22+h*.3,176,19+h,158,34+h*.4,136,31)
  line(140,23,173,22+h,putty)
  loft(7,38,3);doveAt(24,58,s.t*.64,0);doveAt(47,87,s.t*.51,2);doveAt(30,21,s.t*.7,1)
  steelSpar(182,50,89);steelSpar(239,50,89)
  box(189,52,54,5,ink);box(189,59,54,5,0x814951)
  for(let j=0;j<8;j++)box(191+j*7,61,2,75,0x322034)
  box(187,108,55,6,0x442946);box(194,109,10,3,amber)
  for(let j=0;j<3;j++)doveAt(66+j*20,74,s.t*.56+j,j)
  tableAt(134,106,47,31);jars(144,106,1)
  for(let i=0;i<55;i++)box(ri(38,205),ri(134,167),ri(1,2),1,pick([amber,0xb78662,0xd8a376]))
 },s=>{
  let a=s.cast[0]
  if(a?.post==='raise'){
   let x=a.x+a.dir*16,y=94-R(52*ramp(a.progress,.65,.9))
   if(a.progress<.9)doveAt(x+R(31*ramp(a.progress,.65,.9)),y,s.t,0,a.progress>.61)
  }
  toolChest(-6,123,62,34)
  doveAt(13,124,s.t*.24,1);doveAt(47,148,s.t*.54,0);doveAt(65,159,s.t*.25,2)
  loft(188,125,2);doveAt(226,145,s.t*.38,1);doveAt(205,102,s.t*.53,0)
 })
function woodCrib(x,y,c=0xb56049,t=0){
 let rise=R(sin(t*.31))
 for(let j=0;j<2;j++){
  let u=x-5+j*51;box(u,y+3,6,29,ink);box(u+1,y+4,3,25,c)
  oval(u+2,y+32,5,4,0x35243a);p(u+2,y+32,putty)
 }
 oval(x+24,y-11,34,10,0x492c3e);oval(x+24,y-12,33,9,0xe7bc9c)
 oval(x+24,y-11,27,6,0xb48172)
 poly(c,x-8,y-11,x+57,y-11,x+50,y+13,x-1,y+13)
 for(let j=0;j<10;j++)box(x-4+j*6,y-10,3,17,mix(c,ink,.41))
 box(x-9,y-12+rise,68,4,0xefb868);box(x-3,y+8,55,3,0xd78745)
 box(x+14,y-7,22,12,putty);box(x+17,y-4,14,1,wood);box(x+17,y-1,9,1,wood)
}
makeSet(19,[0xa37269,0xa67864,0x6a475b,3],[133,31,0xffc17c],[2,20,60,74,2],[[163,99],[203,68],[39,92],[78,137]],
 [[137,1,'fold'],[91,1,'write'],[168,-1,'read'],[118,-1,'stretch']],
 [[76,16,87,38,'吊饰','四只纸燕子垂着，另外一只让风吹得翻了身。'],[9,99,67,56,'空摇篮','枕头里没有棉花，塞进了六七张写过字的稿纸。'],[175,89,42,17,'小脸盆','盆底压着两块没有拆封的肥皂。两张包装纸都印着兰花。']],
 s=>{
  privacyScreen(43,9,30,110,0xd17468,s.t)
  rack(181,15,60,54,2,0x773947,2);lowCabinet(171,100,76,41,0x774754)
  box(75,76,99,17,0x5f3240);box(76,78,97,12,0xbf846c)
  for(let x of [84,117,150]){box(x,83,6,3,wood);box(x+1,84,3,1,amber)}
  wallArt(131,15,37,48,0xd1957d,1)
  box(103,0,2,13,ink);shortCord(69,16,159,9,9,ink)
  for(let j=0;j<5;j++){
   let x=79+j*17,b=R(34+8*sin(j)+sin(s.t*.87+j))
   line(x,21,x,b,putty);paperPlane(x,b,j%2?0xf4b960:0xe3c6ab)
  }
  ceilingLight(107,36,0xbd443b,true)
  tableAt(66,101,118,42,0xd19374,0x76403c);linenPile(141,101,2);paperStack(83,100,24,3)
  oval(196,100,20,8,0xd2a792);oval(196,97,20,4,putty);oval(196,97,17,3,0x857085)
  box(189,95,8,3,putty);box(200,94,9,4,0xe695a4)
 },s=>{
  woodCrib(16,122,0xbf654b,s.t);woodCrib(177,129,0xb47763,s.t*.56)
  linenPile(193,137,2);littleFan(219,106,s.t*1.7,1)
  oval(91,145,11,2,ink);phial(91,144,0xeac688,20)
 })

