// 南市的廊檐，能看到菜市、面摊、鸟笼和药柜。
function petiteScale(q,a,b,r){
 const {plank,light,shine,ivory,L}=q
 box(a,1,1,b-2,ink);box(a-1,b-3,3,3,shine)
 box(a-r-3,b,r*2+7,2,plank);box(a-r-3,b,r*2+7,1,light)
 for(let i of [-1,1])line(a,b+1,a+i*r,b+r+2,shine)
 box(a-r,b+r+2,2*r+1,1,ink);box(a-r+1,b+r+3,2*r-1,1,light)
 p(a,b+1,ivory)
}
function soupMini(q,x,y,r=6,steam=false,boil=false){
 const {ivory,red,plank,shine,lit,suns,puff,L}=q
 oval(x,y,r+1,L(4,2),ink)
 oval(x,y,r,L(3,1),ivory)
 box(x-r+2,y+1,r*2-3,2,plank)
 box(x-r+1,y,r*2-1,1,0xb43627)
 p(x-1,y,0xffc16a);p(x+2,y,shine)
 if(steam)puff(x,y-2)
 if(boil){
  box(x-r-2,y+3,r*2+5,L(7,4),ink)
  box(x-r,y+3,r*2+1,1,red)
  box(x-r+1,y+5,r*2-1,1,0xffb33b)
  suns.push([x,y+3,L(10,7),.21])
 }
}
function paperLantern(q,x,y,r=5){
 const {red,plank,shine,light,ivory,t,suns}=q
 box(x,0,1,y+r+4,ink)
 for(let i=0;i<3;i++)oval(x,y,r+1-i,r+2-i,[ink,red,0xf96725][i])
 for(let i=1-r;i<r;i+=2)box(x-r+2,y+i,2*r-3,1,i<r-2?0xffb64f:shine)
 box(x-1,y-r-2,3,1,light);box(x-1,y+r,3,1,plank)
 box(x,y+r+1,1,3,red);p(x,y+r+3,light)
 suns.push([x,y,r*3,.25+sin(t*4)*.04])
}
function scaledFish(q,x,y,w,n,m){
 const {L,big,frame,ivory}=q
 let u=L(11,8),b=L(7,5)
 for(let i=0;i<m;i++){
  frame(x,y+i*b,w,b,0x46637b,0x253554)
  for(let k=0;k<n&&k*u+u<w;k++){
   const j=x+2+k*u,a=y+i*b+floor(b/2),c=(k+i)%2?0xd56644:0x739aaf
   oval(j+L(5,3),a,L(4,2),L(2,1),ink)
   oval(j+L(5,3),a,L(3,2),1,c)
   box(j,a-1,2,3,c);p(j+L(7,4),a,ivory)
   box(j+L(3,2),a+1,L(3,2),1,0xd8c3a2)
  }
 }
}
insetPlaces[8]=q=>{
 const {L,w,h,big,t,seat,ivory,shine,plank,red,desk,frame,dial,pane,strip,crate}=q
 let x=L(39,30),r=L(24,16),y=L(45,23),f=0x497185
 pane(x,4,w-r-x,L(31,15),3,1)
 strip(0,1,w);box(w-r-3,2,4,y,ink);box(w-r-2,2,2,y,plank)
 // 晾在行头的旧渔网
 for(let k=-2;k<8;k++){
  line(w-r+k*5,2,w-r-13+k*5,y,0x57768b)
  line(w-r+k*5,2,w-r+11+k*5,y,0xa3816a)
 }
 dial(R(x*.45),L(21,11),L(8,4),0xbdbda7)
 box(0,y-6,w-r-3,L(19,11),0x3c526b)
 for(let j=0;j<w-r-3;j+=L(8,6))box(j,y-6,1,L(19,11),0x293553)
 for(let j=0;j<L(3,2);j++)box(0,y-7+j*L(7,5),w-r-4,1,0x7f867e)
 desk(x-9,y,w-x+8,L(18,9),plank)
 desk(0,y-5,x-11,L(20,10),f,2)
 frame(w-r-11,y-6,13,6,0x996940);box(w-r-10,y-4,9,1,ivory)
 petiteScale(q,w-L(10,7),L(31,15),L(5,3))
 return ()=>{
  let n=L(28,20)
  scaledFish(q,-2,h-L(27,12),n,2,3)
  scaledFish(q,w-n-3,h-L(23,11),n,2,4)
  scaledFish(q,2,h-L(12,5),n,2,2)
  let a=x+R(x*.71)
  frame(a,h-L(17,8),L(16,10),L(12,7),0x3a6176)
  oval(a+L(8,5),h-L(17,8),L(8,5),L(3,1),0x937969)
  oval(a+L(8,5),h-L(17,8),L(7,4),L(2,1),ink)
 }
}
insetPlaces[9]=q=>{
 const {L,w,h,big,t,red,plank,ivory,strip,frame,desk,pane,suns,pile,seat,shelf,shine}=q
 let y=L(47,23),a=L(15,11),b=w-L(13,9)
 pane(a,L(4,3),b-a,L(40,19),3)
 box(a,L(17,9),b-a,L(27,14),0x291f39)
 for(let j=0;j<L(54,26);j++){
  let x=ri(a+1,b-1),v=ri(L(18,10),y-5)
  if(mod(x+floor(t*3),4))p(x,v,pick([0xba684d,0x775878]))
 }
 strip(a,L(30,16),b-a)
 for(let i=0;i<4;i++){let q1=a+i*floor((b-a)/3);box(q1,L(16,9),2,y-L(16,9),plank)}
 // 隔两开间一块褪色的红帆布
 for(let i=0;i<9;i++){
  let u=R(w/9),q=u*i,n=mod(i,4)?L(11,6):L(14,8)
  box(q,0,u,n,i%2?0x8c2e33:0xbe4935);box(q,n-1,u,1,0xea9459);box(q,1,1,n,ink)
  if(big)shopSign(q+3,2,'南市口梅子面夜通宵'[i],ivory)
 }
 paperLantern(q,a+9,L(21,11),L(6,3));paperLantern(q,b-7,L(17,10),L(5,3))
 desk(0,y,w,L(14,9),plank,2)
 for(let i=0;i<4;i++)pile(2+L(4,3)*(i%2)+i*L(30,22),y,L(8,6),L(5,2))
 for(let i=0;i<2;i++)soupMini(q,L(25,18)+i*L(65,47),y-3,L(5,3),true)
 return ()=>{
  let v=h-L(16,7)
  desk(a-2,v,b-a+3,L(15,7),0xb14b35,2)
  for(let n=a+2;n<=b-2;n+=4)box(n,v+3,1,L(11,5),0xb05938)
  for(let j=0;j<3;j++){
   const z=a+6+j*L(37,27)
   box(z-2,h-L(6,3),4,7,ink);oval(z,h-L(6,3),L(8,6),L(3,2),ink);oval(z,h-L(7,3),L(7,5),L(2,1),0xa1452d)
  }
  soupMini(q,a+5,v-L(10,6),L(7,4),true,true);soupMini(q,b-L(29,20),v-L(10,6),L(7,4),true,true)
  pile(a+L(31,23),v,L(10,7),L(6,3))
  for(let k=0;k<2;k++){box(b-5-k*4,v-4,3,4,k?red:ivory);p(b-4-k*4,v-5,ink)}
 }
}
insetPlaces[10]=q=>{
 const {L,w,h,big,t,shine,plank,light,ivory,plant,pane,desk,strip,suns}=q
 pane(4,1,w-9,L(49,26),4,1)
 let y=L(47,24),x=L(45,33)
 for(let i=0;i<4;i++){
  let j=[L(13,10),L(38,28),w-L(41,32),w-L(18,12)][i],k=(i%2)?L(18,9):L(25,13),r=L(8,5)
  box(j,0,1,k-4,ink)
  oval(j,k-r,r+1,r+1,ink);box(j-r-1,k-r,2*r+3,r,ink)
  oval(j,k-r,r,r,0x743a39);box(j-r,k-r,2*r+1,r,0x71393e)
  strip(j-r-1,k,2*r+3)
  for(let n=-r+1;n<r;n+=L(3,2)){
   let b=R(Math.sqrt(r*r-n*n));box(j+n,k-r-b,1,r+b,0xda8d42)
  }
  box(j-r+2,k-3,2*r-3,1,plank)
  if(!mod(i,3)){
   let z=j+R(sin(t+i)*2)
   box(z-1,k-5,4,2,light);p(z+2,k-6,ivory);p(z+3,k-5,shine)
  }
 }
 desk(1,y,x,L(14,7));desk(w-x+5,y,x,L(14,7))
 for(let j of [7,L(17,12),x-5,w-x+12,w-L(13,9)])plant(j,y,true)
 for(let i=1;i<8;i++)for(let k=0;k<2;k++){
  let j=k?w-i:0
  box(j,i*3,L(4,3),2,0x514b38);p(j+1,i*3,0xbb7946)
 }
 return ()=>{
  for(let j of [6,L(17,13),L(33,23),w-L(21,14),w-7]){
   let a=h-ri(2,L(10,5))
   plant(j,a,true);plant(j-4,a-L(10,5),true)
  }
 }
}
insetPlaces[11]=q=>{
 const {L,w,h,big,t,plank,seat,red,shelf,desk,lamp,frame,strip,crate,pane,plant,pile,ivory}=q
 let y=L(47,24),x=L(81,61)
 shelf(3,3,x-3,y-2,L(7,4),'抽',0x934333)
 pane(x+5,L(16,9),w-x-9,L(25,12),2,1)
 frame(x+3,L(5,3),w-x-6,L(11,6),0x803633)
 if(big)shopSign(x+4,7,'参丹水白',0xffc269,1,true)
 desk(-2,y,w-1,L(17,8))
 lamp(L(48,36),L(13,6))
 petiteScale(q,x+L(15,9),L(31,16),L(5,3))
 for(let j of [4,14,24,w-14,w-9,w-6]){
  box(j,y-5,3,5,ink);box(j,y-4,2,2,0xbb5034);box(j+1,y-6,1,1,ivory)
 }
 frame(L(30,23),y-L(9,5),L(12,10),L(10,5),ivory)
 if(big){box(33,y-7,6,1,red);box(33,y-5,5,1,red);box(33,y-3,5,1,red)}
 pile(x-15,y,11,L(4,2))
 return ()=>{
  for(let i=0;i<3;i++){
   let n=L(10,7),a=3+n*i
   crate(a,h-L(16,7)+i,n,L(11,6),0xcf9254)
   box(a+floor(n/2),h-L(16,7)+i,1,L(11,6),ivory)
  }
  shelf(w-L(24,16),h-L(20,9),L(25,16),L(21,9),2,'药')
  plant(w-12,h-L(16,8),true)
 }
}

function railUnit(q,a,y,open=false){
 const {L,big,s,t,light,red,seat,plank,shine,ivory,frame,disc,strip}=q
 let w=L(57,43),h=L(32,17),v=y+h
 for(let j of [a+10,a+w-10])disc(j,v,L(5,3),open?0:t*.9,0x4e4054)
 frame(a,y,w,h,red)
 box(a+1,y+1,w-2,2,ivory);box(a+1,y+3,w-2,h-9,0xf3c67c)
 for(let j=0;j<3;j++){
  let b=a+L(5,3)+j*L(11,8)
  frame(b,y+4,L(10,7),L(13,7),0x453649)
  box(b+2,y+5,L(7,4),1,0x967067)
  line(b+2,y+L(13,8),b+L(8,4),y+6,0x8d7170)
 }
 const x=a+w-L(17,13),d=L(7,5)
 for(let i=0;i<2;i++){
  let b=x+d*i
  frame(b,y+3,d,h-5,open?0x423141:0xa63528)
  box(b+1,y+4,d-3,L(14,7),open?ink:0x523249)
  p(b+2,v-6,ivory)
 }
 box(a+1,v-2,w-2,1,shine)
 if(big)micro(a+8,v-9,'042 N',ivory)
 box(a+w-3,v-L(10,5),2,2,light)
}
function steel(q,x,y,h,col=0x863633){
 const {L,shine,lit,plank}=q
 let w=L(5,4)
 box(x,y,w,h,ink);box(x+1,y,1,h,lit(col,.49))
 for(let j=y+1;j<y+h;j+=L(10,6)){
  box(x+2,j,w-2,L(8,5),col);p(x+2,j+2,shine)
  box(x,j,w,1,plank);box(x,j+1,w,1,ink)
 }
}
function pocketBoard(q,x,y,u,v,title){
 const {big,L,frame,tint,light}=q
 frame(x,y,u,v,0x90604b)
 box(x+2,y+2,u-4,v-4,0x31263c)
 if(big&&title)shopSign(x+floor((u-8*title.length+1)/2),y+4,title,light)
 for(let j=L(13,3);j<v-2;j+=L(3,2))
  for(let a=3;a<u-6;a+=L(7,5))box(x+a,y+j,ri(2,L(6,3)),1,pick([0xad7956,0x926051,0xeba769]))
}
insetPlaces[12]=q=>{
 const {L,w,h,big,t,ivory,plank,shine,red,desk,frame,pane,strip,crate,canvas,disc,shelf}=q
 let x=L(61,48),y=L(57,29),a=x+L(19,15)
 pane(x,2,w-x,L(24,12),5,1)
 for(let j=0;j<3;j++)steel(q,x-L(5,4)+j*L(32,23),0,y)
 for(let j=0;j<5;j++){
  let u=j*L(24,18)
  path(ink,u,0,u+12,L(10,5),u+24,0)
 }
 strip(0,L(9,5),w,0x4a3340)
 railUnit(q,L(-9,-7),L(15,8),true)
 canvas(x+3,y-L(29,15),L(11,8),L(12,7),ivory,2)
 shelf(a,y-L(31,15),w-a-5,L(16,8),2,'抽')
 desk(a,y-L(8,4),w-a,L(14,7))
 crate(a+5,y-L(16,9),L(12,8),L(8,5))
 for(let i=0;i<2;i++){
  let u=y+L(7,4)+i*L(10,6)
  box(0,u,w,L(3,2),ink);box(0,u,w,1,0xab7261)
  for(let j=0;j<w;j+=11)box(j,u,2,2,0x56313b)
 }
 return ()=>{
  for(let i=0;i<2;i++){
   desk(w-L(27,18)+12*i,h-L(18,9)+i*4,L(27,20),L(19,10),0xa74031,1)
   disc(L(8,5)+i*L(15,10),h-L(4,2),L(7,4),.3,i?0x563346:0x805763)
  }
 }
}
insetPlaces[13]=q=>{
 const {L,w,h,big,t,m,ivory,shine,red,light,lamp,dial,shelf,frame,desk,strip,disc}=q
 let y=L(48,25)
 for(let i=0;i<L(7,6);i++){
  let x=L(8,7)+i*L(17,15),d=L(10,6)+L(3,2)*(i%2)
  let k=L(6,4)
  dial(x,d,k,i===3?0xffbe60:0xeacd8c,m+i*35)
  let a=d+k
  box(x-1,a,3,L(13,6),ink)
  box(x,a,1,L(12,5),shine)
  oval(x+sin(t*2+i)*2,a+L(10,5),L(2,1),L(3,1),0xba6b32)
 }
 for(let i=0;i<4;i++){
  const x=L(12,9)+i*L(28,22),k=L(6,4)
  strip(x,L(34,18),2*k+3);dial(x+k+1,L(29,15),k-1,i%2?0xecab5b:ivory,m-i*42)
 }
 desk(1,y-L(3,2),L(27,20),L(14,8),0x7f3931,1)
 shelf(w-L(31,23),y-L(12,7),L(29,21),L(17,9),2,'药')
 desk(L(17,14),y,w-L(36,28),L(18,9))
 dial(L(36,26),y-6,L(7,4),0x816156)
 lamp(L(45,32),L(18,10))
 return ()=>{
  let u=L(44,30),v=h-L(16,8)
  desk(w-u,v,u,L(16,9),0x96392e,2)
  for(let i=0;i<3;i++)dial(w-u+L(7,4)+i*L(13,10),v-L(5,3)-(i%2),L(5,3))
  disc(w-L(14,10),h-3,L(9,5),t*.7,0xc5864a);disc(w-L(29,19),h-3,L(6,3),-t*.7)
  shelf(-2,h-L(11,6),L(30,22),L(14,7),1,'收音')
 }
}
insetPlaces[14]=q=>{
 const {L,w,h,big,t,m,ivory,plank,shine,red,desk,frame,pane,strip,crate,canvas,dial,shelf,pile}=q
 let a=L(63,47),y=L(49,26),x=w-L(39,32),u=mod(m,33)
 pane(4,L(5,3),a-5,L(32,16),3,1)
 let shift=u<9?R(-115+118*ease(u/9)):u<23?4:R(4+137*ease((u-23)/10))
 windowTo(4,L(10,5),a-5,L(27,13))
 railUnit(q,q.X(shift),L(15,8),u>=9&&u<23)
 windowTo(0,0,w,h);strip(2,L(37,18),a)
 for(let a1 of [2,a])steel(q,a1,1,y,0x755151)
 frame(L(25,18),3,L(13,9),L(11,6),0x5a3748)
 if(big)shopSign(28,5,'三',ivory)
 canvas(a+6,L(13,7),x-a-7,L(21,11),ivory,2)
 dial(x-10,L(6,3),L(5,3))
 pocketBoard(q,x,L(6,3),w-x,L(29,16),'桥东桥东')
 desk(2,y,x-4,L(13,8))
 pile(8,y,L(17,13),L(4,2));pile(L(37,26),y,L(17,12),L(3,2))
 shelf(x+5,L(37,20),w-x-4,L(12,7),1)
 frame(x+4,y,w-x-7,L(13,6),plank)
 return ()=>{
  let b=h-L(23,10)
  for(let i of [x-1,w-6]){
   box(i,b-2,3,L(24,12),ink);box(i+1,b-3,1,L(24,13),shine);oval(i+1,b-3,2,2,shine)
  }
  for(let i=0;i<w-5-x;i++)box(x+i,b+R(sin(PI*i/(w-x-5))*L(8,4)),1,L(3,2),red)
  desk(-1,h-L(22,11),L(31,22),L(21,11),plank,1)
 }
}
insetPlaces[15]=q=>{
 const {L,w,h,big,m,t,s,X,Y,red,plank,shine,ivory,light,frame,pane,strip,canvas,desk,pile,lamp,suns}=q
 let x=L(22,16),y=L(49,25),b=L(31,16),u=L(30,23)
 pane(x+2,3,w-x-4,y-6,4,1)
 for(let k=x;k<w;k+=u){
  path(0x783740,k,b,k+floor(u/2),b-L(14,7),k+u,b)
  for(let j=0;j<u;j+=L(4,3)){
   let z=L(14,7)*sin(PI*j/u)
   line(k+j,b,k+j,b-z,0x755563)
  }
  box(k,b,4,y-b-2,ink)
 }
 strip(x,b,w-x);steel(q,x-5,1,y+8)
 let a=X(208),f=mod(m,13)<7?0:1
 box(a-1,Y(21),2,Y(55),ink);box(a-L(3,2),Y(18),L(7,5),Y(34),ink)
 for(let i=0;i<2;i++){
  let j=Y(28+i*15)
  oval(a,j,L(2,1),L(2,1),i===f?(i?0xffb633:0xf52317):0x5b3244)
  if(f===i){p(a,j,ivory);suns.push([a,j,L(8,5),.38])}
 }
 canvas(1,L(9,4),x-6,L(18,10),ivory,2)
 desk(0,y,L(47,35),L(14,7))
 pile(L(32,22),y,L(12,10),2)
 lamp(x+6,L(9,5))
 box(X(29),Y(64),2,Y(63),shine)
 for(let n=0;n<10;n++)box(X(28),Y(64+6*n),n%2?2:3,1,ink)
 return ()=>{
  let v=h-L(21,10),r=L(14,10)
  box(X(40)-r,v,r*2,L(14,7),ink)
  oval(X(40),v,r,L(4,2),0x9b6352);oval(X(40),v,r-2,L(3,1),0x5d6380)
  box(X(40)+R(sin(t)*7),v,5,1,0xeab66e)
  desk(X(98),v,w-X(98)+2,L(21,11),0x663546,2)
  for(let i=0;i<7;i++){
   let j=X(108+20*i),act=s.cast[0],b=j+R(sin(i===2&&act?.post==='tug'?act.t*1.4:sin(i*2)*.72)*L(5,4))
   line(j,v-1,b,v-L(12,6),ink);line(j+1,v-1,b+1,v-L(12,6),ivory)
   frame(b-2,v-L(14,8),L(5,4),L(5,3),i%3?0xe49637:red)
   oval(j,v-1,L(3,2),L(3,2),ink);oval(j,v-1,L(2,1),L(2,1),0xb77445)
   if(big)micro(j-3,v+4,'0'+(i+1),ivory)
  }
 }
}
