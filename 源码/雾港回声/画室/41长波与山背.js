// 长波。两只盘式录音机与播音室共用可读波形。
function smallWave(q,x,y,u,v,col=0xfa9137){
 const {L,frame,big,t,ivory}=q
 frame(x,y,u,v,0x633343,0x311a31)
 let last=y+floor(v/2)
 for(let i=2;i<u-2;i++){
  let b=y+R(v*.48+(v*.29)*sin(t*.84+i*.74)*cos(.01*t+i*.3))
  line(x+i-1,last,x+i,b,col);last=b
 }
}
function vialMini(q,x,y,u,h,f){
 const {L,frame,ivory,shine}=q
 frame(x,y,u,h,0x92614b)
 box(x+1,y+1,u-2,h-2,0x35385a)
 let b=R(f*(h-4))
 box(x+2,y+h-2-b,u-4,b,0x4d81aa)
 box(x+2,y+h-3-b,u-4,1,0x98d4d1)
 for(let i=3;i<h-3;i+=L(4,3))box(x+2,y+i,L(2,1),1,ivory)
}
insetPlaces[32]=q=>{
 const {L,w,h,big,m,t,X,Y,plank,shine,red,light,ivory,frame,disc,desk,strip,pile,puff,suns}=q
 let a=L(31,24),y=L(54,28)
 for(let j of [1,w-a]){
  frame(j,2,a-1,y-2,plank)
  let u=j+2
  frame(u,5,a-5,L(20,10),0x744155)
  for(let k of [0,1])disc(u+L(7,6)+k*L(12,8),L(14,9),L(5,3),t*1.19,0xac765d)
  smallWave(q,u,L(29,16),a-5,L(11,6),0xffbe55)
  for(let i=0;i<4;i++){
   let x=u+L(4,3)+i*L(6,5)
   oval(x,L(45,24),L(3,2),L(3,2),ink);oval(x,L(45,24),L(2,1),L(2,1),0xd38b60);p(x,L(45,24)+1,ink)
  }
 }
 let x=X(77),u=w-2*x
 frame(x,L(6,3),u,L(14,8),0xa52743)
 box(x+1,L(7,4),u-2,L(11,5),0xc4172d)
 if(big)shopSign(x+7,9,'正在播音',ivory)
 else micro(x+5,4,'ON AIR',light)
 suns.push([floor(w/2),L(10,5),L(24,17),.6,0xff1740])
 smallWave(q,x,L(22,12),u,L(13,6))
 desk(a-1,y,w-2*a+3);pile(a+3,y,L(10,8),L(4,2))
 let z=X(154)
 line(z+9,y,z,L(38,20),0xf39c60);box(z-2,L(35,19),5,L(9,4),0x2c2039);box(z-1,L(35,19),2,L(7,3),0xc9724e)
 puff(X(208),Y(99))
 return ()=>{
  let y1=h-L(23,11)
  desk(0,y1,w,L(24,12),0x63314a,2)
  for(let j=0;j<14;j++){
   let k=a+1+j*floor((w-2*a)/14),v=y1+5+R(L(3,1)*sin(t*.4+j))
   box(k,y1+4,2,L(14,6),ink);box(k,v+L(6,1),3,2,j%4===0?red:ivory)
   p(k+1,y1+3,j%3?shine:light)
  }
  for(let j of [X(31),X(218)]){
   oval(j,Y(144),L(11,6),L(11,6),ink);oval(j,Y(144),L(9,5),L(9,5),0x493648);oval(j,Y(144),L(5,2),L(5,2),red)
   line(j,Y(144),j+R(L(6,4)*cos(t*2)),Y(144)+R(L(6,4)*sin(t*2)),ivory)
  }
 }
}
insetPlaces[33]=q=>{
 const {L,w,h,big,m,t,X,Y,red,light,ivory,plank,shine,suns,coast,strip,frame,crate}=q
 let x=X(24),r=X(58),y=Y(90),k=Y(122)
 coast(0,0,w,k,1)
 for(let j=0;j<3;j++){
  const a=X(110+j*11),b=Y(34+j*13),z=X(149-j*7)
  path(ink,a,Y(82),a,b,z,b,z,Y(90));line(a,b,z,b+9,ink)
 }
 path(ink,0,2,x,6,r+11,18,X(146),Y(29),w,Y(36))
 path(ink,w-L(29,19),0,w-L(20,13),Y(23),w-5,Y(37))
 strip(0,y,w,plank)
 steel(q,x,0,k);steel(q,r,0,k)
 let n=L(14,9)
 for(let j=2;j<k;j+=n){
  box(x,j,r-x,2,0x863743);line(x,j+2,r,j+n,0xb7443b);line(x,j+1,r,j+n-1,0x763647)
 }
 for(let j=r+L(22,17);j<w;j+=L(24,17))box(j,y,2,k-y,ink)
 for(let i=0;i<4;i++)doveMini(q,X(60+30*i),Y(88),false,i%2?0xa38f90:ivory)
 frame(X(33),Y(8),L(9,6),L(12,6),0x993032)
 if(ui.dim||sin(t*2)>-.3){
  box(X(40),Y(10),2,Y(7),light)
  suns.push([X(42),Y(15),L(19,13),.68,0xff3524])
 }
 let u=X(201)
 line(u,Y(68),u+8,Y(90),ink);line(u-9,Y(54),u,Y(68),plank)
 poly(0xa77667,u-10,Y(54),u+5,Y(63),u+10,Y(49))
 frame(X(128),Y(70),L(12,8),L(10,6),0xaa593b)
 crate(X(61),Y(101),X(28),Y(17))
 return ()=>{
  for(let j=0;j<4;j++)poly(0x5c2836,j*34,h-1,j*34+25,h-1,j*34+34,h-L(17,9))
  for(let j=1;j<w;j+=L(29,22))box(j,h-L(13,6),1,L(13,6),0x9e4b40)
 }
}
insetPlaces[34]=q=>{
 const {L,w,h,t,s,big,X,Y,red,shine,plank,light,ivory,shelf,frame,pane,desk,disc,strip,puff,suns,pile}=q
 let a=L(41,31),y=Y(119)
 pane(a+2,L(4,3),a-2,L(32,16),3,1)
 for(let i of [0,w-a]){
  shelf(i,1,a,L(36,19),3,'收音')
  shelf(i,Y(70),a,L(21,11),2,'收音')
 }
 smallWave(q,w-L(29,22),L(38,20),L(26,19),L(17,9),light)
 desk(0,y,w,L(16,8),plank,1)
 desk(14,y-2,w-35,L(16,8),plank)
 let k=X(100),v=Y(76)
 path(ink,X(60),y-2,X(81),v+2,k,v)
 path(shine,X(63),y-2,X(82),v+3,k+2,v)
 poly(0xe35a25,k-4,v+1,k,v-4,k+5,v-2,k+8,v+3)
 box(k-3,v+2,11,1,light);suns.push([k,v+3,L(17,12),.4])
 pile(X(131),y-2,L(12,9),L(3,2))
 if(s.cast[0]?.post==='repair')puff(X(126),Y(106))
 return ()=>{
  for(let i=0;i<2;i++){
   path(i?0x875039:ink,X(61+i*13),y+1,X(83),h-L(12,6),X(93),h-L(11,5),X(146+i*23),y)
  }
  disc(X(223),Y(134),L(7,4),-t*.07,0x805057)
  let k=X(130)
  for(let j=-1;j<2;j++)box(k+j*4,h-L(14,6),1,L(14,7),plank)
  for(let j=0;j<3;j++){oval(k+j*4,h-L(11,5),L(6,3),L(6,3),[red,ivory,shine][j]);oval(k+j*4,h-L(11,5),L(4,2),L(4,2),ink)}
 }
}
insetPlaces[35]=q=>{
 const {L,w,h,t,s,big,X,Y,red,ivory,light,plank,shine,frame,pane,desk,dial,pile,suns}=q
 pane(2,2,w-4,Y(93),4,0)
 for(let a of [X(40),X(204)]){
  let b=Y(a===X(40)?31:23),k=R(sin(t+.02*a)*L(8,6))
  box(a,b,1,Y(64),ink);box(a-6,b+7,13,1,ink)
  box(a-abs(k),b,abs(k)*2+1,1,ink)
  for(let j of [-1,1]){
   oval(a+j*k,b,L(2,1),L(2,1),red);p(a+j*k,b,light)
   poly(0xbb352a,a+j*4,b+7,a+j*8,b+4,a+j*8,b+10)
  }
 }
 let x=X(111),v=Y(6),u=X(59)
 frame(x,v,u,Y(55),ivory)
 for(let i=0;i<30;i++){
  let k=i*.4+t*.011,r=i*L(.3,.18)
  p(x+R(u/2+r*cos(k)),v+R(u*.46+r*sin(k)),red)
 }
 suns.push([x+R(u/2),v+R(u*.46),L(20,13),.23])
 for(let i=0;i<3;i++)vialMini(q,4+i*L(10,7),Y(67),L(9,6),Y(36),.84-i*.24)
 desk(X(77),Y(111),X(96),L(17,8));soupMini(q,X(111),Y(106),L(5,3),true)
 pile(X(181),Y(98),L(14,11),L(4,2));dial(X(221),Y(88),L(8,5),ivory,R(t*.5))
 return ()=>{
  smallWave(q,0,h-L(13,7),L(31,23),L(13,7),0xee493b)
  for(let i=0;i<3;i++)dial(X(196+i*19),Y(160),L(5,3),ivory,i*11+t*.9)
 }
}

function hillsTiny(q,x,y,u,v){
 const {L,big,pane,red,t,ivory,shine}=q
 pane(x,y,u,v,1,2)
 const a=x+floor(u*.53),b=y+v-L(7,4)
 for(let j=x+1;j<x+u-2;j+=L(4,3)){
  let h=ri(L(4,3),L(13,8))
  poly(0x41405d,j-1,y+v-1,j+1,y+v-h,j+3,y+v-1)
 }
 box(a-L(10,6),b,L(19,13),L(7,4),0x9a594c)
 poly(0xb64231,a-L(12,7),b,a,b-L(8,5),a+L(12,7),b)
 box(a-L(6,3),b+1,L(4,2),L(4,2),0xffd279)
 box(a+2,b+1,L(3,2),L(4,2),0xffb541)
 box(a+5,b-L(10,5),2,L(9,5),0x7a4550)
 for(let i=0;i<L(4,3);i++)box(a+5+R(sin(i+t)*1.4)+i,b-L(12,7)-i*2,2,2,0xb2978b)
 box(a-5,y,1,v,0x573e4e)
}
function littleKeys(q,x,y,u,h,n=5,k=4){
 const {L,big,plank,light,red,shine,frame}=q
 frame(x,y,u,h,plank)
 let w=floor((u-1)/n),v=floor((h-1)/k)
 for(let i=0;i<n;i++)for(let j=0;j<k;j++){
  let a=x+i*w+1,b=y+j*v+1
  box(a,b,w-1,v-1,0x481f38)
  if(mod(i+j,5)){
   p(a+floor(w/2),b+1,q.ivory)
   box(a+floor(w/2),b+2,1,v-3,shine)
   if(big)p(a+floor(w/2)-1,b+v-2,i%2?red:light)
  }
 }
}
insetPlaces[36]=q=>{
 const {L,w,h,t,s,big,X,Y,red,ivory,light,plank,shine,frame,pane,desk,dial,pile,disc,strip}=q
 hillsTiny(q,5,4,L(39,30),Y(56))
 let y=L(56,29)
 strip(0,Y(63),w,0x944d41);desk(4,y,L(29,21),L(16,8),plank,1)
 for(let j of [X(111),X(215),X(235)]){
  box(j,0,L(7,5),y,ink);box(j+1,0,L(5,3),y,0x564661)
  box(j+2,0,1,y,0x87767b);strip(j-2,12,L(10,7),0x67333e)
 }
 for(let i=0;i<3;i++)dial(X(91+i*31),Y(50),L(7,4),0xf4c581,187+R(sin(t+i)*9))
 disc(X(35),Y(84),L(10,6),t*.6,0x993232)
 disc(X(95),Y(91),L(7,4),s.cast[0]?.post==='wheel'?t*.6:0,0xc54935)
 let a=X(178)
 frame(a-L(9,6),Y(32),L(19,13),Y(93),0x4c394f)
 vialMini(q,a-L(5,3),Y(39),L(12,7),Y(46),.5+.22*sin(t*.37))
 for(let j=-1;j<2;j++){box(a+j*4,Y(96),3,4,j?red:shine);p(a+j*4,Y(96),light)}
 return ()=>{
  let a=X(208),y=Y(123)
  box(a-L(11,8),y,L(22,16),Y(24),0x47384c)
  oval(a,y,L(12,8),L(4,2),0xe0bb95);oval(a,y,L(9,6),L(3,1),0x41567d)
  let k=R(mod(t*.88,1)*9)
  box(a-2,y-k,1,2,0xbac6ca)
  if(k<4)box(a-k,y,1+k*2,1,ivory)
  let b=h-L(16,8)
  frame(-1,b,w+2,L(12,7),0x4b475c);box(1,b+2,w,1,0x77667d)
  for(let j=3;j<w;j+=L(23,17))box(j,b,L(3,2),L(12,7),ink)
  for(let j=0;j<L(11,7);j++)box(X(67)+j*L(4,3),b+1,2,L(10,5),0x342539)
 }
}
function riceMini(q,x,y,r){
 const {L,frame,plank,shine,ivory}=q
 frame(x-r,y,2*r,L(12,6),plank)
 for(let i=x-r+1;i<x+r-1;i+=3)box(i,y+1,1,L(9,4),0xb36c37)
 oval(x,y,r,L(4,2),0xba6a2b)
 oval(x,y-L(3,1),r-2,L(4,2),0xf2b550)
 for(let i=0;i<r;i++)p(x+ri(2-r,r-2),y-ri(1,L(6,3)),i%2?0xc7813e:ivory)
}
insetPlaces[37]=q=>{
 const {L,w,h,t,big,s,X,Y,plank,shine,ivory,red,light,frame,desk,pane,strip,coast,plant,pile,suns}=q
 let x=X(49),v=Y(77),u=X(151)
 coast(x,4,u,v,2)
 let a=x+R(u*.48),b=v+4
 let field=Y(61)
 for(let j=field;j<b;j++)box(x,j,u,1,mix(0xb05c31,0xec9f39,(j-field)/(b-field)))
 for(let i=0;i<8;i++)line(X(81+i*14),field,X(61+i*19),b,0xffbe65)
 box(X(91),Y(70),X(34),Y(11),0xe7bd8a);box(X(91),Y(70),X(6),Y(4),0xb04530);box(X(114),Y(77),X(7),Y(3),0x973c29)
 suns.push([a,Y(50),L(37,25),.29*q.sky.day])
 for(let j of [X(13),X(50),X(191),X(231)])steel(q,j,0,Y(118))
 q.lamp(X(136),Y(18))
 strip(0,3,w);strip(x-3,b,u+6)
 for(let i of [0,w-L(37,27)]){
  for(let j=0;j<7;j++){
   let x=i+4+j*L(5,3),z=L(15,8)+R(3*sin(j+t*.55))
   box(x,0,1,z,ink)
   for(let n=0;n<L(13,8);n++){
    let k=x+R(n*.22)
    p(k,z+n-5,shine);p(k+1,z+n-4,0xf8b32c);p(k-1,z+n-4,0xffcc51)
   }
  }
 }
 desk(X(9),Y(96),X(80),L(16,8),plank,2);petiteScale(q,X(67),Y(78),L(5,3))
 desk(X(96),Y(111),X(106));frame(X(127),Y(99),X(24),Y(13),0x50859d)
 riceMini(q,X(212),Y(105),L(13,9))
 if(s.cast[0]?.post==='pour'&&sin(s.cast[0].t*2.8)<.24)for(let j=0;j<4;j++)p(X(166)+R(sin(j+t)),Y(98+mod(j*4+t*3,13)),ivory)
 return ()=>{
  for(let j of [X(12),X(30),X(68),X(211),X(240)])riceMini(q,j,h-L(10,5)+j%3*(j%2?2:-4),L(13,9))
 }
}
insetPlaces[38]=q=>{
 const {L,w,h,big,t,X,Y,plank,ivory,light,shine,red,frame,desk,plant,pile,strip}=q
 let u=X(148),v=Y(75)
 hillsTiny(q,X(166),Y(8),X(75),Y(74))
 frame(3,L(6,3),u,v,0xb06949)
 box(5,L(9,5),u-4,v-6,0x3b3048)
 let x=X(99),y=Y(24),cells=q.s.response>=0?caseOf(39).puzzle[1]:['10000','11000','11100','11110','11111']
 for(let j=0;j<5;j++)for(let i=0;i<5;i++)if(cells[j][i]==='1')box(x+i*L(4,3),y+j*L(4,2),L(3,2),L(3,1),(i+j)%2?ivory:0xfabe8b)
 if(big)for(let i=0;i<3;i++){
  shopSign(9+i*L(11,8),13,'三四五'[i],ivory);shopSign(9+i*11,24,'六七八'[i],0xf49d64)
 }
 else{micro(8,7,'3 4 5',ivory);micro(8,14,'6 7 8',shine)}
 box(13,3,u-17,2,light)
 desk(3,Y(109),X(75),L(14,7));desk(X(184),Y(104),X(72),L(14,7),plank,1)
 plant(9,Y(109),true);pile(X(56),Y(109),L(13,10),L(4,2));pile(X(206),Y(104),L(13,9),L(5,3))
 fanMini(q,X(194),Y(83),L(4,2))
 return ()=>{
  for(let j=0;j<4;j++){
   let a=X(25+j*59),y=h-L(20,9)+j%2*5
   desk(a,y,L(28,21),L(17,8),plank,2)
   if(j!==2)pile(a+3,y,L(8,6),L(2,1))
  }
 }
}
insetPlaces[39]=q=>{
 const {L,w,h,big,t,X,Y,ivory,plank,red,light,shine,desk,dial,pile,frame,shelf,strip,plant,canvas}=q
 hillsTiny(q,L(6,4),6,L(39,30),L(38,18))
 for(let j of [2,X(81)])pocketCurtain(q,j,3,L(9,6),L(46,23),0xa13549)
 desk(2,L(51,26),L(38,29),L(16,8));pile(12,L(51,26),L(14,10),L(3,2))
 littleKeys(q,X(157),L(4,2),L(43,32),L(29,15),6)
 dial(X(130),Y(35),L(8,4));paperLantern(q,X(105),Y(38),L(6,3))
 canvas(X(112),Y(64),L(14,10),L(15,8),0xc95643)
 desk(X(141),Y(105),X(110),L(18,9),plank,1)
 plant(X(213),Y(92),true);pile(X(207),Y(105),L(17,13),L(2,1))
 return ()=>{
  let v=h-L(24,12),a=X(92)
  plant(X(52),h-L(10,6),true);tiedBox(q,X(20),h-L(20,10),L(13,10),L(12,7))
  desk(a,v,w-a,L(23,12),0x963a30,2)
  frame(X(147),v+L(4,2),L(37,26),L(13,7),0xffc570)
  if(big)shopSign(X(157),v+7,'有空房',0x692035,2)
 }
}
