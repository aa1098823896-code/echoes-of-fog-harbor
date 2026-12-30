// 海岬的四间屋。图像内容直接按两档构图，位置和大窗对应。
insetPlaces[0]=q=>{
 const {L,X,Y,w,h,big,c,d,t,s,frame,canvas,desk,plant,strip,pane,shelf,plank,shine,light,ivory,wall,red,tint,cabinet,floorY,dial}=q
 const a=L(28,21),v=L(6,3),b=L(56,42),z=L(37,19),F=v+z,r=L(51,27),bed=L(49,26),K=s.home
 // 地毯、铁管和日落中的灯塔
 let j1=L(63,34),j2=L(75,40)
 poly(0x572938,L(17,13),j1,L(86,66),j1,L(96,73),j2,L(6,5),j2)
 for(let i=j1+1;i<j2;i++){
  let f=i-j1
  box(L(18,14)-f,i,L(66,50)+f*2,1,i===j1+1||i===j2-1?0xd27745:0x913332)
  for(let j=0;j<8;j++)p(L(19,15)+j*L(9,6)+mod(j*2+f,4),i,0xe9894d)
 }
 frame(a-1,F,b,12,0x84503d)
 for(let j=2;j<b-1;j+=L(4,3)){box(a+j,F+1,L(2,1),L(10,6),0xb96747);box(a+j,F+2,1,L(8,4),shine)}
 pane(a,v,b,z,3,1)
 let u=a+L(19,14),e=v+L(27,14)
 box(u-1,e-L(14,8),3,L(14,8),0x4a253c);box(u-2,e-L(14,8),5,1,plum)
 box(u,e-L(13,7),1,2,0xffcd68);box(u-2,e-3,5,3,0x633748)
 for(let j of [-1,1]){
  let x=a+(j>0?b-1:0)
  box(x-2,v-2,4,z+4,0x813c40);line(x-2,v,x+j,F,0xe88052);line(x,v,x+j*2,F,0xffbf74)
 }
 for(let j=0;j<L(17,10);j++){let i=a+b-4+ri(-3,5);box(i,ri(0,8),2,2,pick([0x3d634e,0x639559,0x6c7045]))}
 plant(a+b-6,F);plant(a+7,F)
 // 靠床的一面墙
 canvas(L(7,5),L(19,9),L(14,12),L(15,9),0x47627a,1)
 dial(L(23,17),L(22,11),L(4,2),0xf4c387)
 shelf(1,1,L(24,18),L(13,7),1,'书',0x59353a)
 box(0,bed-6,3,L(19,11),plum);strip(1,L(58,31),L(31,24),0x542638)
 oval(L(8,6),bed-1,L(6,4),L(3,2),0xf2c49a)
 if(K.lie>.6&&!s.away){oval(L(12,9),bed-2,L(5,3),L(4,2),0x381e2c);oval(L(14,10),bed-1,3,2,0xef9b65)}
 let edge=bed-(K.lie>.4&&!s.away?L(2,1):0)
 for(let j=0;j<L(22,17);j++){
  let v1=edge+R(sin(j*1.13))
  box(L(8,6)+j,v1,1,L(10,5),[0x2b4060,0x36496b,0x405579,0x47628e,0x39557b][mod(j,5)])
  p(L(8,6)+j,v1,0x8d93b0)
 }
 let u1=L(22,17),v1=bed-L(8,4)
 box(u1,v1,1,6,0xe18043);poly(0xdf623d,u1-4,v1,u1+4,v1,u1+2,v1-L(5,3),u1-2,v1-L(5,3));box(u1-3,v1,7,1,K.lamp?ivory:shine)
 desk(L(32,24),r,L(21,17),L(13,7))
 cabinet(L(34,25),r+2,L(7,6),L(10,6),2)
 frame(L(33,25),r-L(10,6),L(11,8),L(10,6),0x763f3c)
 box(L(34,26),r-L(8,4),L(7,5),L(6,3),K.tv?0x73c7de:0x263146)
 if(K.tv)box(L(35,27),r-L(6,3),3,2,floor(t*6)%3?ivory:plum)
 box(L(47,36),F-3,3,3,0x447583);p(L(48,36),F-3,light)
 // 水槽、冰箱和锅
 let kx=L(87,66),ky=L(49,26)
 box(kx,3,w-kx,ky,0x314b63)
 for(let i=kx;i<w;i+=L(5,3))box(i,20,1,ky-20,0x576b6a)
 cabinet(kx,L(4,2),w-kx,L(13,7),3,0x794038)
 shelf(kx,L(16,8),w-kx,L(11,6),1,'药')
 canvas(kx+1,L(28,14),L(10,8),L(12,7),0x8294a5,1)
 desk(kx-4,ky,w-kx,L(15,8),0x7d3c34,1)
 frame(w-L(12,9),L(30,15),L(13,10),L(34,19),0xb0a6a2)
 box(w-L(11,9),L(41,22),L(11,9),1,plum);box(w-L(9,7),L(44,24),1,3,ink)
 frame(kx+L(12,10),ky-L(6,4),L(9,7),L(6,4),red)
 path(ivory,kx+3,ky-3,kx+3,ky-6,kx+6,ky-6,kx+6,ky)
 if(K.fire)q.puff(kx+L(17,12),ky-6)
 return ()=>{
  poly(0x231b2e,w-35,h,w-23,h-6,w,h-6,w,h)
  box(w-26,h-9,11,7,ink);box(w-23,h-8,4,3,0x56304b)
 }
}


insetPlaces[1]=q=>{
 const {L,X,Y,w,h,big,red,light,strip,lamp,frame,dial,pane,shine,desk,t,m,sky,ivory,s}=q
 let cx=L(23,17),a=L(71,54),y=L(47,25),r=L(9,6)
 for(let u of [4,L(40,30)]){
  box(u,0,3,y,ink);box(u+1,3,1,y-2,0x9f5a3b)
  for(let b of [3,L(16,8),y-8])box(u-1,b,5,2,0x8d5842)
 }
 dial(cx,L(29,15),r,0xf9c387,m+2)
 let mx=L(43,32),my=L(10,6),mw=L(23,16),mh=L(29,14)
 frame(mx,my,mw,mh,0x406072)
 for(let j=2;j<mh-2;j++)box(mx+2,my+j,mw-j%6-8,1,0xc7b376)
 line(mx+3,my+3,mx+mw-5,my+mh-6,red)
 pane(a,L(13,7),L(43,32),L(29,15),4,1)
 for(let j=0;j<4;j++)strip(a-2,2+2*j,L(48,35),0x522d39)
 box(0,3,w-1,1,ink);box(0,3,w-8,1,0xb9714c);lamp(L(54,41),L(10,5))
 // 天线和望远镜
 line(a-4,y-1,a-1,y-10,ink);line(a+2,y,a-1,y-10,ink)
 const v=y-L(9,6)
 for(let j=0;j<L(4,3);j++)line(a-2,v+j,a+L(12,9),v-L(8,5)+j,j===1?0xffa347:0x773044)
 box(a-3,v+1,3,3,ink);box(a+L(10,8),v-L(8,5),3,L(5,3),shine)
 desk(2,y,L(43,33),L(14,8),0x805341,1)
 frame(5,y-L(11,7),L(33,24),L(11,7),0x211f32)
 box(8,y-L(8,5),L(15,9),L(4,2),0xffb648);box(8,y-3,4,1,red)
 for(let i=0;i<3;i++){let x=8+i*L(4,3);box(x,y-L(7,5),1,L(3,2),0x70322f);p(x+1,y-2,ivory)}
 for(let i=0;i<2;i++)dial(L(28,20)+i*L(6,4),y-L(5,3),L(2,1),0xbe785c,m*.008)
 desk(a-7,y,w-a+3,L(14,8),0x753943)
 let a1=L(91,69)
 box(a1,y-L(16,9),L(8,6),L(16,9),ink);box(a1+1,y-L(15,8),L(6,4),L(13,7),0xf29f31)
 box(a1+2,y-L(14,8),2,L(12,6),ivory)
 const r1=L(9,5),k=w-L(15,11),b=y+L(9,5)
 oval(k,b,r1+2,r1+2,ink);oval(k,b,r1,r1,0xdc522c);oval(k,b,r1-3,r1-3,0x472d39)
 for(let j of [-1,1]){box(k-1,b+j*(r1-2),3,3,ivory);box(k+j*(r1-1)-1,b-1,3,2,ivory)}
 return ()=>{strip(0,h-5,L(30,21),plankTiny);dial(w-9,h+2,L(8,5),0xcc8d60,m-4)}
}
const plankTiny=0x944638
insetPlaces[2]=q=>{
 const {L,X,Y,w,h,big,red,light,strip,lamp,frame,dial,pane,shine,desk,t,m,sky,ivory,s,crate,cabinet,plant}=q
 const a=L(31,23),y=L(43,23),f=L(14,8),z=L(65,51)
 pane(a,L(5,3),z,L(32,17),4,1)
 for(let j=1;j<7;j++){
  const x=a+R(j*z/7),b=5+R(f*.38*sin(j*.47))
  line(x-6,b-1,x+5,b,plum);poly(j%2?0xffb556:0xeb4b3a,x-3,b,x+3,b,x-1,b+L(5,3))
 }
 lamp(a-6,L(9,5))
 desk(a-5,y,z+10,L(19,10),0x71503a)
 strip(25,y+L(9,4),z,0x5b3041)
 for(let j=0;j<5;j++){let x=a+L(24,17)+j*L(5,4);box(x,y-L(8,5),4,L(8,5),0x742538);box(x,y-L(7,4),3,L(4,2),0xe45531);p(x,y-L(5,3),light)}
 let sx=L(10,7)
 for(let j=0;j<3;j++)strip(0,L(7,5)+j*L(9,5),a-4,0x4d3e3c)
 frame(4,y-L(20,13),L(19,14),L(10,8),0xe38347,0x91472e)
 if(big)micro(8,y-18,'07',ink)
 else{box(6,y-11,3,3,ink);box(11,y-11,3,2,ink)}
 const u=y+L(10,6)
 desk(0,u,L(32,23),L(10,5),0x633339,2)
 frame(6,u-L(14,8),L(20,15),L(14,8),0x314861)
 box(8,u-L(12,6),L(15,10),3,ink);box(9,u-L(12,6),8,1,0xd4c793)
 dial(L(13,10),u-L(5,3),L(4,2),0xbd7750,m*2)
 cabinet(w-L(28,22),u-3,L(28,22),L(13,8),2,0x874134)
 const rr=L(9,6),k=w-L(12,9),b=L(16,9)
 for(let j=0;j<4;j++){
  let n=j*PI/2
  line(k+sin(n)*(rr+3),b+cos(n)*(rr+3),k+sin(n+PI/2)*(rr+3),b+cos(n+PI/2)*(rr+3),ink)
 }
 oval(k,b,rr+1,rr+1,ink);oval(k,b,rr,rr,0xdc522c);oval(k,b,rr-2,rr-2,0x3c525e)
 for(let j of [-1,1]){box(k-1,b+j*(rr-1),3,2,ivory);box(k+j*(rr-1)-1,b-1,3,2,ivory)}
 plant(k,u-6)
 return ()=>{
  strip(0,h-5,w,plankTiny);crate(w-22,h-11,15,10,0xb74932);crate(w-7,h-15,12,14,0xa7674c)
  for(let j=0;j<5;j++)box(3,h-5-j*2,L(22,15)-j,1,j%2?0xb97a4f:0xeebc76)
 }
}
insetPlaces[3]=q=>{
 const {L,w,h,big,red,light,strip,lamp,frame,disc,canvas,pane,shine,desk,t,m,sky,ivory,s,pile,shelf}=q
 const x=L(69,52),y=L(45,24),rw=L(41,31)
 pane(x,6,w-x-2,L(28,14),4,1)
 for(let j=0;j<4;j++)canvas(x+4+j*L(10,8),L(9,4)+j%2,L(9,7),L(13,7),ivory,2)
 shelf(0,1,rw,L(28,15),4,'抽',0x7d4236)
 frame(1,y-L(20,11),rw-1,L(28,16),0x2d2834)
 for(let j=2;j<6;j++)strip(4,y-12+j*2,rw-6,j%2?0xb87556:0x382336)
 if(big){box(5,y-17,rw-10,6,ink);micro(12,y-17,'PRESS',0xf9c375)}
 disc(L(11,7),y+5,L(10,6),t*1.1,0x804538,5)
 for(let j=0;j<L(5,3);j++)box(L(23,15),y+mod(floor(t*6)+j*2,L(9,5)),L(14,10),1,light)
 frame(rw+L(3,2),L(8,4),L(19,14),L(27,16),0xefbb6f)
 let a=rw+L(5,3),b=L(11,5);box(a,b,L(15,12),L(8,5),red)
 if(big)micro(a,b+12,'23:40',0x762539)
 desk(x-11,y+L(8,5),w-x+12,L(15,8),0x783a36,1)
 const u=x-10,base=y+L(8,5)
 pile(u+5,base,L(19,12),L(4,2));pile(w-L(23,17),base,L(19,13),L(3,2))
 strip(x+1,y-6,w-x-2)
 for(let i=0;i<3;i++){let l=x+5+i*5;box(l,y-12,4,6,0x692a2f);box(l,y-10,4,2,ivory)}
 lamp(rw+L(19,12),L(8,4))
 return ()=>{pile(8,h+1,L(27,20),L(7,4));pile(29,h+2,L(18,13),L(4,2));pile(w-25,h+2,28,L(5,3))}
}

// 银幕街。显影红灯，双盘放映机，黑胶唱片和照相铺。
function clothesline(q,x,end,y,n,style='photo'){
 const {big,L,seat,shine,ivory,frame,canvas,plank,tint,lit,red,t}=q
 const u=(end-x)/(n+.1),v=L(12,7),col=[0xe27342,0xba4436,0x4d4964,0x7d4760,0x7e4834]
 let lastY=y,lastX=x
 for(let j=0;j<n;j++){
  const a=x+R((j+.52)*u),b=y+R(L(4,2)*sin(PI*(j+.52)/n)),r=R(u*.39)
  line(lastX,lastY,a,b,ink);lastX=a;lastY=b
  if(style==='coat'){
   const c=col[j%col.length]
   path(ivory,a-r,b+3,a,b+1,a+r,b+3)
   box(a-r,b+3,2*r+1,v,ink);box(a-r+1,b+3,2*r-1,v-2,tint(c))
   box(a-r+1,b+3,r,v-2,c);box(a-r+1,b+3,2*r-1,1,lit(c,.6))
   box(a,b+3,1,v-1,tint(c,.6));p(a,b+3,ivory)
   if(big){box(a-r,b+5,1,6,c);box(a+r,b+4,1,7,c);box(a-2,b+10,2,1,shine)}
  }else{
   const h=v-(j%3===2?3:1)
   frame(a-r,b+2,r*2+1,h,style==='neg'?0x98523a:ivory)
   box(a-r+2,b+3,2*r-3,h-3,j%3===1?0xbb503c:0x693446)
   if(big){oval(a,b+5,1,1,ink);box(a-2,b+7,5,h-6,ink)}
  }
  box(a,b,1,3,shine)
 }
 line(lastX,lastY,end,y,ink)
}
insetPlaces[4]=q=>{
 const {L,w,h,big,t,plank,ivory,red,lamp,shelf,dial,frame,desk,canvas,cabinet,pile,strip,suns,disc}=q
 let y=L(44,23),b=L(23,14),x=L(17,12)
 shelf(0,1,x,L(33,17),3,'药')
 shelf(w-b,2,b,L(36,21),3,'药')
 strip(x,L(17,9),w-b-x);canvas(x+2,L(20,10),L(16,12),L(14,8),0x53263e,1)
 clothesline(q,x,w-b,L(3,1),6,'neg')
 dial(w-b-L(12,8),L(26,15),L(6,4),0xf5ab74)
 desk(3,y,w-4,L(17,9),0x70333c,1)
 for(let j=0;j<3;j++){
  let a=x+L(10,4)+j*L(20,15),u=L(18,13)
  frame(a,y-L(5,4),u,L(5,4),0xd16946)
  box(a+2,y-L(4,3),u-4,1,0xffb06c);p(a+5,y-L(4,3),0xffead1)
 }
 cabinet(w-b-8,y-L(7,4),b+10,L(21,10),1,0x534052)
 lamp(L(42,30),L(10,5))
 suns.push([L(42,30),L(17,8),L(37,26),.47+.04*sin(t*2),0xff3312])
 for(let j=0;j<L(29,14);j++){let r=R(3+j*.47);for(let k=-r;k<=r;k++)glaze(L(42,30)+k,L(11,6)+j,0xff3620,.38-j*L(.01,.02))}
 box(L(37,27),L(10,5),L(10,7),1,0xffc455)
 return ()=>{
  shelf(w-b,h-L(17,8),b+1,L(20,10),2,'药')
  for(let i=0;i<3;i++)canvas(i*L(9,7),h-L(16,8)+i,L(10,7),L(14,8),0xa7463d)
  disc(b,h-1,L(8,5),.1,0x594357)
 }
}
insetPlaces[5]=q=>{
 const {L,w,h,big,t,plank,ivory,red,lamp,shelf,dial,frame,desk,canvas,cabinet,pile,strip,suns,disc,pane}=q
 let u=L(29,22),y=L(52,27),x=u+L(23,16),r=L(7,4),b=L(25,19)
 pane(-2,L(4,2),u,L(34,17),1,1)
 for(let j=0;j<L(6,4);j++)box(j*L(2,1),2,1,L(15,8)-j,red)
 poly(0x9b6456,0,L(40,22),u,L(40,22),u/2,L(68,35),0,L(70,35))
 box(u,1,4,y+1,ink);box(u,2,1,y,plank)
 shelf(w-b,0,b,L(49,25),4,'碟')
 canvas(u+L(9,6),L(3,1),L(13,8),L(16,8),0xdc8739)
 canvas(u+L(24,16),L(4,2),L(12,8),L(13,8),0xe59955,1)
 dial(w-b-L(19,12),L(11,6),L(7,4))
 desk(x+L(6,4),y-3,L(35,28),L(13,7))
 disc(x+L(19,15),y-L(12,8),r-1,0,0xa25132)
 desk(w-b-1,y-4,b,L(13,7),plank,1)
 lamp(w-b-3,L(8,4))
 let k=y-L(14,7),a=x-L(3,2),u1=L(17,12)
 box(x-2,k,4,L(22,12),ink);box(x-2,k,1,L(22,12),0x754044);box(x-7,y+L(7,4),15,2,ink)
 frame(x-8,k-L(7,4),u1,L(10,6),0x715971)
 box(x-12,k-3,5,4,ink);box(x-12,k-3,2,4,0xeea44c)
 box(x+1,k-L(6,3),4,2,0x342734)
 for(let j=-1;j<2;j+=2){
  line(x,k,j*(r+1)+x,k-r-4,ink)
  disc(x+j*(r+1),k-r-L(8,5),r,t*.45,j>0?0xa55338:0x645474)
 }
 if(big){
  box(x-3,k-4,1,5,ink);for(let j=-2;j<4;j+=2)box(x+1,k+j-1,4,1,ink)
 }
 return ()=>{for(let i=0;i<3;i++)disc(w-3-i*(r*2+1),h-r+R(i*1.3),r,0,0x66516b)}
}
insetPlaces[6]=q=>{
 const {L,w,h,big,t,plank,ivory,red,lamp,shelf,frame,desk,pile,canvas,strip,suns,disc,pane,plant}=q
 let b=L(27,19),u=L(20,15),y=L(47,25),a=w-b-L(46,35)
 pane(a,L(4,3),w-a-b,L(26,13),2,1)
 for(let j=0;j<2;j++){
  let v=j?w-b:0
  shelf(v,0,j?b:u,j?h:L(51,29),j?L(7,5):L(4,3))
 }
 plant(a+L(13,8),L(30,17))
 canvas(w-b-L(16,10),L(12,6),L(14,10),L(14,8),0xe89345)
 canvas(u+L(4,2),L(9,5),L(16,11),L(23,12),0xeeba87)
 let z=L(7,4),x=a-L(5,4)
 for(let j=0;j<3;j++){
  oval(x,L(7,4)+j*L(11,6),z,z,ink);oval(x,L(7,4)+j*L(11,6),z-1,z-1,0x47293a)
  oval(x,L(7,4)+j*L(11,6),z-3,z-3,j?red:0xe8953d)
  p(x,L(7,4)+j*L(11,6),ivory)
  x-=j*L(8,5)
 }
 oval(L(56,42),L(64,34),L(30,22),L(7,4),ink);oval(L(56,42),L(64,34),L(28,21),L(6,3),0x9c3433)
 box(L(40,31),L(64,34),L(30,20),1,0xe38f4e)
 desk(u,y,w-u-b,L(16,8))
 frame(4,L(19,9),u-6,L(25,14),0x694249)
 for(let i=0;i<2;i++){
  oval(R(u/2)+1,L(27,14)+i*L(10,5),z-2,z-2,ink)
  oval(R(u/2)+1,L(27,14)+i*L(10,5),z-4,z-4,plank)
  p(R(u/2)+1,L(27,14)+i*L(10,5),ivory)
 }
 lamp(u+L(9,5),L(7,4))
 return ()=>{desk(-3,h-L(13,5),u+11);disc(9,h-L(21,10),z,0,0x984039);pile(u-4,h-L(13,5),L(13,8),L(4,2))}
}
insetPlaces[7]=q=>{
 const {L,w,h,big,ivory,shine,plank,seat,red,shelf,frame,desk,cabinet,canvas,pane,plant,lamp,strip}=q
 let y=L(45,24),x=L(18,13),u=L(38,29),r=w-L(35,29)
 frame(1,L(5,4),x-4,L(45,22),0xb79886,0x806c78)
 line(3,L(36,18),x-5,L(12,5),0xdfaa83)
 line(4,L(38,21),x-4,L(14,8),0xe6b38c)
 pane(x,L(3,2),u,L(30,15),3,1)
 for(let j of [x+8,x+u-7])plant(j,L(33,17))
 canvas(x+u+3,5,L(11,8),L(15,9),ivory,2)
 shelf(r+3,L(18,10),w-r-8,L(31,16),L(5,4),'碟')
 clothesline(q,r-6,w,L(3,1),5,'coat')
 lamp(r-L(10,6),L(7,4))
 desk(x+4,y,r-x+7,L(15,8))
 // 铁脚手轮缝纫机，砖红布料垂到桌沿。
 let a=r-L(16,13),b=y-L(9,6),k=L(15,11)
 box(a-4,y-1,k+6,2,0x913630)
 poly(0xe0422e,a,y-1,a+9,y-1,a+3,y+3,a-6,y+3)
 box(a,b,k,L(4,3),ink);box(a+k-4,b,4,y-b,ink)
 box(a+k-4,b+2,1,y-b-3,0x764452);box(a,b+2,1,y-b-2,ivory)
 box(a+3,b-2,2,2,plank);box(a+1,b,k-2,1,0x573d4b)
 oval(a+k,b+2,3,3,ink);oval(a+k,b+2,2,2,shine);oval(a+k,b+2,1,1,ink)
 if(big){box(a+4,b-4,1,4,ivory);box(a+3,b-3,3,3,red)}
 for(let j=0;j<3;j++){
  let l=5+j*L(9,6);frame(l,y+2,L(8,6),L(15,7),j===2?0xffc684:0x724451)
 }
 return ()=>{desk(3,h-L(13,5),L(31,21));box(14,h-2,L(16,9),2,plank)}
}
