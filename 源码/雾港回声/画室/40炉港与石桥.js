// 炉港，火星从铁砧或焊枪打出，小灯的范围跟机台有关。
function chainMini(q,x,k){
 const {L,shine}=q
 box(x,0,1,k,ink)
 for(let i=0;i<k;i+=L(4,3)){
  box(x-1,i,3,2,ink);box(x-1,i,1,2,shine);p(x+1,i+1,0xb05e47)
 }
}
function littleSparks(q,x,y,c){
 const {t,big,L,suns,ivory}=q
 for(let n=0;n<L(14,6);n++){
  let a=t*3,n1=n*.97,z=mod(a+n1*.43,1)
  let u=R(x+z*L(12,7)*sin(n1*2.5)),v=R(y-z*L(18,9)*(1-z)*(1.5+sin(n1)))
  p(u,v,n%3?c:ivory)
 }
 suns.push([x,y,L(14,7),.47,c])
}
insetPlaces[24]=q=>{
 const {L,w,h,big,X,Y,t,s,plank,light,red,ivory,shine,strip,desk,fire,dial,suns,frame,disc}=q
 let x=X(54),y=Y(87),r=L(16,11),b=L(57,29)
 for(let j of [8,X(110),X(182),X(206)])chainMini(q,j,j===8?L(56,29):L(32,17))
 steel(q,X(148),0,b+6)
 dial(w-L(14,11),L(19,10),L(8,4),0xffb564,231+R(12*sin(t*.4)))
 for(let z=0;z<3;z++){
  const a=x-r-5+z,c=[ink,0x923331,0x561f33][z]
  oval(x,y,r+3-z,r+5-z,c);box(a+2,y,2*r+7-2*z,L(15,9),c)
 }
 fire(x-r+1,b,r*2-1,L(33,17))
 strip(0,b,x+r+8)
 for(let j=0;j<17;j++){
  const a=R(x-r+j*r*2/17+sin(t*1.7+j)),v=R(mod(j*4+t*5,j%2?34:26))
  p(a,b-v,j%2?shine:red)
 }
 suns.push([x,b-L(9,5),L(34,23),.49,0xff5f1d])
 desk(X(162),Y(107),X(89),L(16,8),0x843435)
 strip(X(160),Y(68),X(90))
 for(let i=0;i<5;i++){
  let a=X(176+i*16);oval(a,Y(102),L(4,3),2,plank);p(a,Y(101),light)
 }
 if(s.cast[0]?.post==='knock')littleSparks(q,X(195),Y(99),0xff9e4c)
 return ()=>{
  let a=X(57),y=Y(132),n=L(40,30)
  desk(a,y,n,L(12,6),0x732a38,2)
  for(let j=0;j<5;j++){
   let u=a+3+j*L(8,6)
   box(u,y+2,1,L(10,5),shine)
   oval(u,y-2,L(4,3),2,ink);oval(u,y-3,L(3,2),1,0xea592c);p(u,y-4,ivory)
  }
  littleSparks(q,X(94),Y(119),0xff7531)
 }
}
insetPlaces[25]=q=>{
 const {L,w,h,big,X,Y,t,m,s,plank,shine,light,red,pane,desk,strip,disc,frame,ivory,crate,suns}=q
 pane(0,L(3,2),w,L(48,24),3,1)
 strip(0,L(5,3),w);let a=X(49),b=Y(68),n=X(148)
 chainMini(q,X(31),Y(54));disc(X(31),Y(54),L(5,3),t*.29)
 frame(a,L(11,6),n,L(25,13),0xae4537)
 if(big)shopSign(a+floor(n/2)-10,15,'无名',light,5)
 poly(ink,a-5,b-2,a+n+4,b-2,a+n-10,b+L(18,10),a+7,b+L(18,10))
 poly(0x933442,a-3,b,a+n+2,b,a+n-11,b+L(16,8),a+8,b+L(16,8))
 for(let j=0;j<L(4,3);j++){
  let v=b+2+j*L(4,2)
  box(a+j*L(3,2),v,n-j*L(6,4),1,0x4f243b)
  for(let k=1;k<6;k++)p(a+6+k*L(9,6),v-1,shine)
 }
 for(let i=0;i<4;i++){
  let x=a+X(24+i*31),r=L(5,3)
  oval(x,b-L(3,1),r+1,r+1,ink);oval(x,b-L(3,1),r,r,red);oval(x,b-L(3,1),r-1,r-1,0x38324d)
  box(x-1,b-L(6,2),L(3,2),1,0xb39a8f)
 }
 for(let j of [a+6,a+n-12])frame(j,b+L(14,7),L(6,4),L(14,8),0x534553)
 desk(w-L(22,17),L(52,25),L(18,14),L(15,8),plank,1)
 crate(1,L(52,27),L(20,16),L(11,6))
 disc(X(191),Y(76),L(5,3),t*.22)
 if(s.cast[0]?.post==='repair'){
  littleSparks(q,X(130),Y(104),0x94e8ff)
  suns.push([X(130),Y(104),L(22,14),.27,0x659aff])
 }
 return ()=>{
  let y=Y(145)
  path(ink,0,y,X(97),y+4,X(143),y-7,X(186),y-12)
  for(let i=0;i<7;i++)disc(X(163+i*14),y+2,L(3,2),i,0x5e3949)
  disc(1,y,L(13,7),t*.12,0x504460)
  disc(X(42),Y(157),L(8,5),-t*.13,0x504460)
 }
}
insetPlaces[26]=q=>{
 const {L,w,h,big,X,Y,t,m,s,ivory,light,shine,red,plank,seat,frame,pane,disc,desk,dial,strip}=q
 pane(0,0,w,Y(117),4,1)
 let x=X(15+R(206*(.5+.33*sin(t*.06)))),y=Y(14),b=Y(20+10*cos(t*.23)),z=L(7,4)
 strip(0,y,w,red);box(1,y+z,w-2,1,red)
 for(let i=1;i<w;i+=L(8,6))path(plank,i,y+2,i+L(4,3),y+z,i+L(8,6),y+2)
 frame(x,y+z-2,L(8,6),L(5,3),0xbb5e39)
 let v=y+z+b+1
 for(let i of [1,4])box(x+i,y+z,1,b,ink)
 frame(x,v,L(7,6),L(5,3),0xff8b38);path(ink,x+3,v+2,x+3,v+L(7,4),x+6,v+L(8,5),x+8,v+L(5,3))
 for(let k of [X(61),X(182),w-5])steel(q,k,0,Y(121))
 let a=X(85),d=Y(65)
 frame(-2,d,a,Y(58),seat)
 for(let i=0;i<3;i++){
  let u=X(15+i*25)
  dial(u,d+Y(14),L(5,3),i?ivory:0xf5ae63,193+i*7+t*4)
  box(u-2,d+Y(29),L(5,3),L(5,3),ink);box(u-1,d+Y(30),L(3,2),L(3,2),i?0x77303b:0xd94027)
 }
 desk(X(161),Y(111),X(79))
 disc(X(165),Y(91),L(7,4),t*.22)
 return ()=>{
  let a=h-L(12,6)
  box(0,a,w,h-a,ink)
  for(let i=-2;i<w;i+=L(12,8))poly(0xb97f34,i,a,i+L(6,4),a,i-3,h,i-L(9,7),h)
  oval(X(206),a-L(5,2),L(14,10),L(7,4),ink)
  for(let i=0;i<3;i++)oval(X(206),a-L(5,2)-i*2,L(13,9),L(4,2),[plank,shine,0x905042][i])
  oval(X(206),a-L(9,6),L(9,6),L(2,1),ink)
 }
}
insetPlaces[27]=q=>{
 const {L,w,h,big,t,plank,ivory,shine,red,pane,shelf,pile,desk,strip,frame,lamp}=q
 let x=L(54,40),b=w-L(27,21),y=L(52,27),v=h-L(18,8)
 pane(3,L(3,2),x-7,L(33,17),3,1)
 shelf(b,0,w-b,L(41,22),3,'药')
 pocketBoard(q,x,L(4,2),b-x,L(28,15),'饱了再走')
 paperLantern(q,L(14,10),L(20,10),L(5,3))
 lamp(L(36,27),L(9,4))
 desk(0,y-9,w,L(15,8),plank,1)
 for(let j=0;j<4;j++){
  let a=5+j*L(30,22)
  pile(a,y-8,L(11,8),j===2?L(3,2):L(5,3))
  if(j!==2)pile(a+L(12,9),y-8,L(9,6),L(4,2))
 }
 return ()=>{
  let n=L(24,18)
  desk(L(11,8),v,w+2,L(18,8),0x88392c,2)
  for(let j=0;j<4;j++){
   const a=L(24,18)+n*j
   soupMini(q,a,v-L(9,5),L(9,6),true,true)
   frame(a-L(10,8),v+L(4,2),L(20,15),L(11,6),0xfcbe75)
   if(big)shopSign(a-3,v+6,'一二三四'[j],0x782232)
  }
 }
}

function tiedBox(q,x,y,u,v,c=0xb86e47){
 const {L,plank,shine,frame,light,ivory,tint}=q
 frame(x,y,u,v,c)
 let j=x+floor(u*.48)
 box(j,y+1,1,v-2,light);box(x+1,y+floor(v/2),u-2,1,shine)
 box(x+2,y+2,L(3,2),2,ivory);p(x+3,y+3,c)
}
function tinyLetter(q,x,y){
 let u=q.L(10,7),h=q.L(7,5)
 q.frame(x,y,u,h,0xfbc58e)
 path(0xab483e,x+1,y+1,x+floor(u*.5),y+floor(h*.5),x+u-2,y+1)
 p(x+u-2,y+1,0xbd3527)
}
insetPlaces[28]=q=>{
 const {L,w,h,t,big,X,Y,red,ivory,plank,shine,light,desk,pane,shelf,frame,dial,pile,strip}=q
 let n=L(30,23),y=L(50,26),a=L(34,25)
 pane(a,L(5,3),w-2*a,L(35,18),3,1)
 shelf(0,1,n,L(32,17),4,'抽',0x6a3742)
 shelf(w-n,1,n,L(48,26),L(6,4),'抽')
 frame(a+L(7,4),L(11,6),L(37,30),L(13,7),0xc12b28)
 if(big)shopSign(a+10,14,'石桥邮局',ivory)
 tinyLetter(q,L(9,6),L(7,4));dial(X(150),Y(60),L(7,4))
 desk(-1,y,w,L(17,8),plank,1)
 strip(0,y,w,0xa13633)
 box(a,y-L(7,4),L(5,3),L(8,5),0x742433)
 petiteScale(q,L(13,9),y-L(10,6),L(5,3))
 fanMini(q,X(231),Y(72),L(5,3))
 pile(w-n-4,y,L(13,10),L(4,2))
 return ()=>{
  let b=h-L(22,10),u=floor(w/4)
  for(let i=0;i<4;i++){
   const j=i*u
   frame(j,b,u,h-b,plank)
   box(j+3,b+3,u-6,h-b-5,0x672d33)
   box(j+5,b+4,u-10,1,ink)
   if(big)shopSign(j+floor(u*.5)-3,b+8,'寄挂汇退'[i],light)
  }
 }
}
insetPlaces[29]=q=>{
 const {L,w,h,t,big,X,Y,red,ivory,light,plank,shine,desk,pane,lamp,shelf,frame,disc,pile,strip}=q
 let a=X(87),b=L(53,28)
 pane(X(173),L(4,2),X(67),Y(49),2,1)
 frame(1,3,a-1,b-1,0x56334b,0x3a263d)
 for(let k=0;k<3;k++){
  let l=b-2-k*L(14,8)
  strip(0,l,a)
  for(let j=0;j<3;j++){
   const v=L(8,5)+((j+k)%3)*L(2,1)
   tiedBox(q,L(4,3)+j*L(13,10),l-v,L(12,9),v,[0xa36349,0x7e4847,0xa7784c][k])
  }
 }
 desk(a,b,L(42,31));desk(w-L(31,22),b,L(31,22),L(16,8),plank,1)
 pile(w-L(29,21),b,L(15,11),L(6,3))
 tiedBox(q,w-11,b-L(15,8),L(13,10),L(15,8))
 petiteScale(q,a+L(9,6),b-L(11,7),L(5,3))
 tinyLetter(q,L(15,12),b-L(8,5))
 for(let i=0;i<3;i++){
  let k=a+5+i*L(6,4)
  oval(k,L(11,6),L(6,3),L(6,3),ink);oval(k,L(11,6),L(5,2),L(5,2),i===1?ivory:shine)
  oval(k,L(11,6),L(4,1),L(4,1),0x742b3e)
 }
 lamp(L(72,54),L(16,8))
 return ()=>{
  let y=h-L(14,6),r=L(4,2)
  strip(0,y,w,plank)
  box(0,y+2,w,h-y-1,ink)
  for(let j=-1;j<18;j++)disc(R((r*2+1)*(j+mod(t*.12,1))),y+r+2,r,t*.8,0x64435a,4)
  for(let i=0;i<3;i++){
   let k=R(mod(85*i+t*2.28,279)-25),n=Y(16+5*(i%2))
   tiedBox(q,X(k),y-n,X(24),n,[0x9f4f34,0xc18b57,0x78687b][i])
  }
 }
}
insetPlaces[30]=q=>{
 const {L,w,h,big,X,Y,t,m,s,red,ivory,light,plank,shine,pane,desk,pile,shelf,strip,frame,lamp,plant}=q
 let x=L(9,6),v=L(49,26),u=L(45,35)
 pane(x,L(3,2),u,L(40,20),3)
 for(let j=0;j<4;j++){
  let b=L(59,44)+j*L(12,9),z=L(25,12)-j*L(3,1)
  let color=[0xe14645,0xb14a4c,0x675485,0xd0582d][j]
  box(b,2,L(10,7),z,color)
  for(let i=3;i<z;i+=3)for(let k=1;k<L(9,6);k+=3){
   p(b+k,i,ivory);p(b+k+1,i+1,shine);p(b+k+2,i,q.tint(color))
  }
 }
 for(let i=0;i<L(17,12);i++){let j=x+3*i;box(j,2,2,L(12,7)+i%2,plank);p(j,5,light)}
 desk(x,v,x+u);plant(x+6,v,true);pile(L(32,23),v,L(14,10),L(4,2),0xe2a197)
 lamp(X(122),L(14,7))
 shelf(w-L(26,19),v-L(18,9),L(26,19),L(34,17),2,'碟')
 for(let j=0;j<6;j++){
  let a=w-L(21,15)+(j%3)*L(8,5),b=v-L(11,6)+floor(j/3)*L(9,5),r=L(4,2)
  const c=[0xf28678,0xf1ac59,0xde7056,0xdbaf7d][j%4]
  oval(a,b,r+1,r+1,ink);oval(a,b,r,r,c);line(a-r+1,b-2,a+2,b+r-1,q.tint(c));p(a,b,ivory)
 }
 return ()=>{
  let b=h-L(27,13),a=X(151),u=L(34,26)
  const off=s.cast[0]?.post==='stitch'?R(2*sin(s.cast[0].t*2.8)):0
  desk(a,b+2,u,L(23,10))
  for(let j=0;j<5;j++){box(a+L(6,4)*j,b-L(10,5)+off,2,L(12,6),shine);p(a+L(6,4)*j,b-L(10,5)+off,light)}
  box(a+1,b+3,u-4,L(18,8),0xb5263d)
  for(let j=2;j<u-5;j+=3)for(let i=4;i<L(22,11);i+=4){
   p(a+j,b+i,0xec9378);p(a+j+1,b+i+1,0xd46e62)
  }
  let u1=L(25,18),n=L(10,5)
  frame(L(14,10),h-n-3,u1,n,plank)
  for(let j=0;j<3;j++)oval(L(20,14)+j*L(8,6),h-n-3,L(5,3),L(4,2),j%2?0xda5447:0x824455)
 }
}
insetPlaces[31]=q=>{
 const {L,w,h,big,t,s,m,X,Y,red,ivory,plank,shine,desk,pane,strip,frame,canvas,lamp,pile}=q
 let x=X(39),y=Y(14),u=X(165),v=Y(58),b=Y(108)
 pane(x,y,u,v,3,1)
 windowTo(x,y,u,v)
 let a=mod(m,45),f=clamp(0,(a-5)/5,1)*clamp(0,(43-a)/4,1)
 let dx=R(a<5?0:a<10?(a-5)**2*6:a<39?150+(a-10)*60:1890+240*(1-(43-min(a,43))**2/16))
 for(let j=0;j<10;j++){
  let l=X(mod(j*51-dx*.42,233)-54),z=y+Y(15+(j%3)*5)
  box(l,z,X(37),v,0x4e3c54)
  for(let k=0;k<3;k++)for(let n=0;n<3;n++)box(l+X(3+10*k),z+Y(4+9*n),L(2,1),L(2,1),mod(j+k*2+n,5)?0x362b47:0xf88d48)
 }
 for(let j=0;j<6;j++){let l=X(mod(j*54-dx,324)-52);box(l,y,2,v,plank);line(l,y,l+X(52),y+v,ink)}
 windowTo(0,0,w,h)
 for(let j of [0,1,2,3])steel(q,x-2+R(u*j/3),y-1,v+4)
 strip(x-2,y+v,u+5)
 canvas(3,y,L(13,9),v,0xae6259,2);canvas(w-L(16,12),y,L(13,9),v,0xcd8e5d,1)
 lamp(X(109),L(8,5))
 for(let j=0;j<3;j++){
  const k=X(56+58*j),v=R(f*sin(t*.7+j))
  box(k,y-4,1,L(9,5),ink);oval(k+v,y+L(5,3),2,2,red);p(k+v,y+L(5,3),ivory)
 }
 desk(x,b,L(32,25),L(15,9),0x9c5544,2)
 frame(w-L(16,12),b-L(9,5),L(12,8),L(10,6),0xc4805c)
 pile(w-L(40,28),b,L(12,9),L(3,2))
 return ()=>{
  const v=h-L(22,11)
  desk(X(90),v,X(77))
  tinyLetter(q,X(99),v-L(7,4))
  for(let i of [0,1,2]){
   let a=X(16+29*i)
   oval(a,h-L(13,6)+i%2*3,L(6,4),L(9,5),i%2?plank:0xb67241)
   box(a-2,h-L(13,6)+i%2*3,3,3,ivory)
  }
  for(let i=0;i<4;i++)tiedBox(q,w-L(36,27)+(i%3)*L(12,9),h-L(15,8)+floor(i/3)*L(8,5),L(11,8),L(8,5))
 }
}
