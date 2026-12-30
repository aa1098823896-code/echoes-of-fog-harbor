// 银幕街的陈设。墙上的海报与晾晒的相纸均在房间内画。蓝招贴朝街，锡纸穿孔在灯下透亮。
function wetPrint(x,y,w,h,c=0xf1ac7a,z=0){
 const d=0x361b31,u=mix(c,0xffcc95,.28),o=mix(d,c,.62),m=mix(d,c,.26),t=y+h-5
 box(x+1,y+2,w,h,0x361b2b);box(x,y,w,h,c);box(x+1,y+1,w-2,h-4,m)
 let a=x+floor(w/2)
 if(z===1||z===4||z===6){
  oval(a+1,y+5,3,3,c)
  const poses=z===4?[-3,3]:[0]
  for(let k of poses){
   let l=a+k,b=t-7+(z===4&&k<0?2:0)
   oval(l,b,2,3,d);box(l-1,b,3,3,o);p(l+(z===6?2:-2),b+1,u)
   if(z===6){box(l-4,b-4,8,2,d);box(l-2,b-6,4,3,d)}
   poly(d,l-3,t,l-2,b+3,l+1,b+2,l+3,t)
   if(z===4&&k===-3)box(l-1,b+3,3,1,c)
  }
 }else if(z===0||z===5){
  oval(a+2,y+4,2,2,u)
  box(a-2,y+6,3,t-y-5,d);box(a-3,y+4,5,3,o);box(a-2,y+4,2,2,u);box(a-3,y+7,5,1,d)
  box(x+1,t-1,w-2,2,d);box(a+1,t,3,1,c)
 }else if(z===3||z===7){
  for(let i=0;i<4;i++){line(x+1,t-2*i,x+w-2,t-6-2*i,o);box(x+1+i*3,t-5-i*2,1,6,d)}
  oval(a,t-8,1,2,c);box(a-1,t-6,3,4,d)
 }else{
  oval(a,y+6,4,4,d);oval(a+1,y+7,3,3,c);box(a-3,y+4,6,2,d);box(a+2,y+7,2,1,d)
  poly(o,x+2,t,a-2,y+10,a+2,y+11,x+w-3,t);p(a+2,y+9,d)
 }
 for(let j=0;j<4;j++)p(x+2+2*j,t+3,m)
 box(a-1,y-2,2,4,0x803b36);box(a-1,y-2,1,3,u)
}
function smallPhoto(x,y,w,h,c,z){wetPrint(x,y,w,h,c,z??mod(x,8))}
function posterFrame(x,y,w,h,c){
 box(x+2,y+2,w,h,0x301e31)
 panel(x,y,w,h,0x1a1421,0xe9a169,0x803c35,0x4a2d39)
 box(x+2,y+2,w-4,h-4,0xf1b577);box(x+3,y+3,w-6,h-6,c)
}
function silverPosters(c,x,y,w,h){
 const D=0x271a2d,red=0xb33536,rose=0xe76b48,peach=0xffc48c,Sun=0xffdd90,
       shadow=0x5a2e40,navy=0x27364e,blue=0x4676a0,ice=0xbcdad4
 if(c===4){
  // 影楼：一排旧取件号码与银版相机。
  posterFrame(x,y,w,h,shadow)
  const a=x+16,b=y+12
  box(a-8,b-4,16,13,D)
  box(a-4,b-7,8,3,peach)
  box(a-5,b-3,10,6,rose)
  oval(a,b,5,5,peach);oval(a,b,4,4,D);oval(a,b,2,2,red);p(a-1,b-1,Sun)
  box(a-8,b+8,16,1,peach);micro(a-9,b+12,'F 3.5',peach)
 }else if(c===5&&x===83){
  // 放映间：海面上的女船长。
  posterFrame(x,y,w,h,red)
  box(86,16,21,15,rose);oval(96,25,9,9,Sun)
  poly(D,87,44,88,39,93,35,96,29,98,33,105,36,106,44)
  oval(96,27,6,7,D);box(96,25,5,6,peach);box(96,30,3,5,rose)
  box(99,27,2,1,D);p(101,29,peach);p(100,30,red);box(93,26,2,2,peach)
  poly(navy,89,23,89,18,98,19,101,23)
  box(93,22,10,2,D);p(98,21,Sun)
  poly(ice,93,33,99,34,98,42)
  line(87,38,94,38,rose);line(87,41,91,41,rose)
  box(86,44,21,3,D);box(87,45,12,1,Sun);box(101,45,4,1,rose)
 }else if(c===5){
  posterFrame(x,y,w,h,navy)
  oval(125,24,6,6,ice);box(117,31,16,8,blue)
  poly(D,117,33,120,28,124,31,129,25,132,26,132,36)
  box(124,21,1,15,Sun);poly(rose,123,26,119,34,123,34);poly(peach,125,26,125,34,130,34)
  box(119,35,12,2,D);box(121,37,8,1,rose);box(124,39,5,1,Sun)
 }else if(c===6&&x===53){
  // 落针之前：一位面朝左边的歌者，下面是话筒和唱片编号。
  posterFrame(x,y,w,h,red)
  for(let i=0;i<9;i++)box(57,29+i*4,14,1,rose)
  oval(69,42,11,12,Sun);oval(70,41,7,9,D);oval(74,45,5,9,D)
  poly(peach,64,37,70,38,70,51,66,50,64,46,62,45,64,42)
  box(64,37,7,2,D);box(64,42,3,1,D);box(63,46,3,1,red);box(69,42,2,5,rose)
  oval(71,43,1,2,peach);box(70,46,2,3,Sun)
  poly(blue,59,62,65,53,69,51,72,50,79,57,77,64,59,64)
  poly(ice,65,51,74,51,67,57)
  oval(60,50,2,4,D);box(59,47,2,3,peach);box(60,54,1,10,D)
  box(56,62,17,6,D);micro(57,63,'7004',peach)
 }else if(c===6){
  posterFrame(x,y,w,h,navy)
  for(let j=0;j<3;j++)line(163,44+5*j,183,34+5*j,blue)
  oval(173,44,8,8,ice);oval(173,44,7,7,navy)
  for(let j=1;j<11;j+=2)box(166+j,42-(j%3),1,(j%3)*2+4,peach)
  box(163,55,20,1,ice);box(165,57,5,1,red);box(172,57,10,1,rose)
 }else if(c===7){
  posterFrame(x,y,w,h,0xf9ce8d)
  box(128,27,12,4,red);box(128,28,6,1,peach)
  path(shadow,133,33,130,35,128,41,130,42,131,39,130,47,138,47,137,39,138,42,140,41,138,35,135,33)
  box(134,34,1,11,red);box(129,49,11,1,shadow)
 }
}
function silverObjects(s){
 const {c,m,cast}=s
 const d=0x21192c,cream=0xffdfa2,fire=0xea7642,ruby=0xba3435,plum=0x553046
 if(c===4){
  // 放大机上的焦距、半截纱布和被掐出白痕的相纸。
  box(28,54,18,9,0x251628);box(28,54,18,1,0xab4a3a)
  oval(32,59,2,2,fire);p(32,58,cream)
  for(let i=0;i<4;i++)box(36+2*i,56,1,5,0x984038)
  for(let j=0;j<3;j++)line(35,69+j*2,42,67+j*2,j===1?0xffdd9f:0xce7955)
  box(43,69,1,5,cream)
  poly(0xffb879,88,95,102,96,100,99,86,98)
  box(91,96,6,2,0x9e3432);box(93,96,2,1,cream)
  for(let [x,y] of [[88,95],[101,96],[87,98],[100,99]])p(x,y,0xc55838)
  let v=R(mod(m*8,18))
  if(v<7){p(98+v,98,0xffe4ad);p(97+v,98,0xed6744)}
  box(201,71,4,7,d);box(197,71,9,2,ruby);box(198,71,6,1,fire);p(203,71,cream)
  box(188,81,12,3,d);box(189,81,9,1,0xe6a06a)
  for(let x of [128,132,136]){box(x,65,2,20,0x3d1f2f);box(x,65,1,18,0x8c4439)}
  shortCord(24,61,27,97,4,0x28162b)
 }else if(c===5){
  // 三张票根贴在玻璃里面，三枚细孔朝街。
  for(let i=0;i<3;i++){
   let x=29+11*i,y=38+2*i
   box(x,y,9,15,0x513348);box(x+1,y+1,7,13,[0xffcd8d,0xea8065,0x9daebe][i])
   box(x+2,y+2,5,1,ruby);box(x+2,y+6,5,2,plum);box(x+2,y+11,4,1,ruby);p(x+6,y+12,d)
   box(x+3,y-1,4,3,0xffce87)
  }
  path(0xfff1bd,89,78,90,75,93,74,96,77)
  box(105,80,3,9,0xb6573d);box(105,80,1,8,0xffa35b)
  for(let j=0;j<7;j++)p(109+2*j,94,0x996666)
  for(let b=0;b<4;b++)for(let a of [206,231]){
   const y=26+b*19,v=R(a-3+2*sin(b+a))
   box(v,y-6,9,3,0xf5c391);box(v+1,y-5,4,1,b%2?0xac3534:0x754154)
  }
  for(let j=0;j<12;j++){let x=36+mod(j*6+m*.88,50),y=68+sin(m*.46+j*3)*7;p(x,y,cream)}
 }else if(c===6){
  for(let y=53;y<94;y+=2)for(let x=13+(y%3);x<38;x+=3)glaze(x,y,0xf3af73,.23)
  if(mod(m,7)<1)oval(24,65,3-R(mod(m,7)),3,0xa55239)
  for(let i=0;i<2;i++){oval(80+i*3,87-i*2,2,1,0xb97436);box(79+i*3,86-i*2,2,1,0xffefa4)}
  box(75,91,2,2,0xff8938);box(79,96,9,4,d)
  for(let j=0;j<4;j++){let h=1+R(1+sin(m*3+j));box(80+j*2,100-h,1,h,fire)}
  box(103,96,18,7,d);box(103,95,18,2,0xf0a769)
  for(let i=0;i<3;i++)box(105+i*4,99,2,2,ruby)
  shortCord(32,92,47,117,13,0x1d192d)
 }else if(c===7){
  // 补镜和柜台上旧制服的粉笔线。若屋主离开，镜中也空下来。
  box(7,38,23,1,0x4e3845);box(8,39,22,1,0xcca78b)
  for(let x of [10,26]){box(x,37,2,5,0x763a35);p(x,39,cream)}
  const a=cast.find(a=>a.person===7)
  if(a){
   let x=R(clamp(12,18+(126-a.x)*.112,25)),y=R(64+2*sin(a.x*.3))
   oval(x,y,5,7,0x714751);oval(x,y-3,5,5,0xe7bfa1);oval(x+3,y-7,3,3,0xeac4ac)
   poly(0x94475c,x-5,y+7,x-2,y+4,x+2,y+4,x+5,y+6,x+4,90,x-4,90)
   line(x-3,y+9,x+3,78,0xf68873)
   for(let j=0;j<17;j++)glaze(x+3-R(j*.35),y+j,0xffefbc,.23)
  }
  line(202,38,213,36,cream);p(205,37,0x96484d)
  box(155,129,10,1,0xe59240);box(155,130,10,1,d);p(154,129,cream)
  box(140,80,7,3,d);box(142,80,3,2,0xe57942);path(fire,145,80,158,78,168,82)
  box(140,90,9,1,0x78435a);box(143,91,2,2,0xffcd7d)
  line(121,109,143,105,0xffb264)
 }
}
