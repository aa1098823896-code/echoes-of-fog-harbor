// 白沙。窗帘是独立的布片，洗衣机的停转和鸽子飞出的时刻与主镜头一致。
function pocketCurtain(q,x,y,u,v,col=0xc3c6bd,wind=0){
 const {L,t,lit,tint,strip}=q
 box(x-2,y,u+4,1,ink)
 for(let i=0;i<u;i++){
  let h=v+R(sin((i+wind)*.9+t*.53)*L(1.5,.7))
  let c=i%4===0?tint(col,.62):i%4===1?tint(col,.23):i%4===2?col:lit(col,.54)
  box(x+i,y+2,1,h-3,c);p(x+i,y+1,ink)
  if(i%3===0)p(x+i,y,0xf9bc71)
 }
}
function cot(q,x,y,u,n=0){
 const {L,big,ivory,seat,plank,shine,frame,light,lit,strip}=q
 const col=n?0xbc6b49:0x54647b
 for(let i of [x+2,x+u-3]){
  box(i,y-L(7,4),L(3,2),L(22,11),ink);box(i+1,y-L(6,4),1,L(19,10),col)
  oval(i+1,y+L(12,6),L(2,1),L(2,1),ink);p(i+1,y+L(12,6),shine)
 }
 oval(x+R(u*.5),y-2,R(u*.46),L(4,2),0x955549)
 oval(x+R(u*.49),y-3,R(u*.45),L(4,2),n?0xf6c18d:0xded3b7)
 if(!n){
  box(x+3,y-4,8,3,ivory)
  for(let j=x+10;j<x+u-2;j++)box(j,y-5,1,6,j%4===0?0x90a8b8:0x608193)
 }
 frame(x,y,u,L(6,3),col);box(x+1,y,u-2,1,lit(col,.65))
 if(big&&n){box(x+5,y+2,u-11,3,0xcc8c64);box(x+7,y+3,u-16,1,0xb16c54)}
}
function fanMini(q,x,y,r=4){
 const {L,big,plank,ivory,t,shine}=q
 box(x,y,1,r+2,ink);box(x-3,y+r+2,7,1,plank)
 for(let j=0;j<3;j++){
  let a=t*2.4+j*TAU/3
  oval(x+R(sin(a)*r*.67),y+R(cos(a)*r*.67),L(2,1),L(2,1),j===0?0x98676d:0xe29e5f)
 }
 p(x,y,ivory)
}
insetPlaces[16]=q=>{
 const {L,w,h,big,m,t,red,plank,shine,ivory,light,frame,pane,strip,desk,shelf,plant,canvas,pile}=q
 let v=L(51,26),u=L(39,30),x=L(29,22)
 pane(x,4,w-x-L(20,14),L(36,18),3,1)
 pocketCurtain(q,x-9,3,L(19,14),L(43,21),0x90acb5)
 pocketCurtain(q,w-L(31,22),3,L(15,10),L(43,23),0xffdaa6,3)
 box(w-L(18,13),0,1,v,ink)
 canvas(w-L(14,10),L(12,6),L(14,10),L(19,10),0xffdc9f,2)
 for(let i=0;i<3;i++){let a=L(12,9)+i*L(8,6),b=L(15,8)+i%2*8;box(a,1,1,b,plank);oval(a,b,L(2,1),L(2,1),i===2?shine:red);p(a,b,ivory)}
 cot(q,L(15,11),v+4,L(44,33))
 fanMini(q,L(25,19),v-L(14,7),L(5,3))
 frame(L(14,10),v-L(8,4),L(12,8),L(9,5),0xcfc6ac)
 if(big)micro(16,v-6,mod(m,15)<2?'18':'05',ink)
 desk(w-u-5,v,u+6,L(15,7),0x755349)
 plant(w-u,v,true);pile(w-16,v,12,L(2,1))
 for(let j=0;j<3;j++){
  let a=w-u+L(10,6)+j*L(5,4)
  box(a,v-6,3,6,j%2?plank:red);box(a+1,v-7,1,2,shine);box(a,v-4,3,2,ivory)
 }
 return ()=>{
  for(let j=0;j<3;j++)fanMini(q,3+j*L(6,4),h-L(22,11)+j*3,L(4,2))
  let a=w-u+4,b=h-L(18,8)
  desk(a,b,u-13,L(9,4),0x5b5973);strip(a,b+L(8,4),u-12,0x96918c)
  for(let x of [a+1,a+u-16])oval(x,b+L(12,6),L(2,1),L(2,1),ink)
 }
}
insetPlaces[17]=q=>{
 const {L,w,h,t,m,big,red,ivory,light,plank,shine,frame,desk,pane,shelf,puff,pile,lamp,strip,disc}=q
 let x=L(25,19),a=L(31,16),n=L(28,15)
 pane(6,3,x*2-6,a-7,3,1);shelf(w-L(31,26),L(6,4),L(28,24),L(52,27),L(5,4),'碟')
 for(let i=0;i<2;i++){
  let v=x*i,b=a+floor(n*.61),j=v+floor(x/2),r=L(8,5)
  frame(v,a,x,n,i?0xd3ab90:0x9e7b77)
  box(v+2,a+2,x-4,L(5,3),0x4e3746)
  box(v+4,a+3,4,L(3,1),i?0xb35c4c:ivory);p(v+x-5,a+3,shine);p(v+x-7,a+3,light)
  oval(j,b,r+1,r+1,ink);oval(j,b,r,r,0xd7c0a1);oval(j,b,r-2,r-2,0x47455d)
  let turn=!i&&mod(m,4)<1?0:t*.52
  for(let k=0;k<4;k++){
   let f=turn+TAU*k/4
   oval(j+R(sin(f)*(r-4)),b+R(cos(f)*(r-4)),L(2,1),L(2,1),k%2?0x726580:0x988897)
  }
  p(j+1,b+r-2,ivory)
 }
 for(let i of [0,1,2,3,4,5]){
  let l=L(5,4)+i*L(14,10)+(i>2?L(25,18):0)
  pocketCurtain(q,l,L(4,2),L(12,9),L(19,11)+i%3*2,[0xbbb7b3,0xe9c487,0xb88583][i%3],i)
 }
 lamp(L(62,46),L(13,7))
 desk(L(45,34),L(56,29),L(44,34),L(14,7))
 let u=L(76,57)
 pile(u-4,L(56,29),L(14,11),L(5,3),0xe4c4bd)
 puff(u-10,L(49,25))
 return ()=>{
  for(let n of [11,w-L(35,24)]){
   let y=h-L(20,9),v=L(22,16)
   frame(n,y,v,L(15,7),0x915244)
   for(let j=1;j<v-2;j+=L(3,2))box(n+j,y+2,1,L(11,5),0xb18156)
   oval(n+R(v/2),y,R(v/2),L(4,2),0xb47342)
   oval(n+R(v/2),y-1,R(v/2)-2,L(3,1),0xefd2b9)
  }
 }
}
function doveMini(q,x,y,fly=false,color=0xffe6b5){
 const {L,t,big,shine}=q
 oval(x,y,L(3,2),L(2,1),color)
 box(x+2,y-2,L(2,1),2,color);p(x+3,y-2,ink);p(x+4,y-1,shine)
 box(x-3,y,2,1,0x918999)
 if(fly){
  let v=y+R(L(4,2)*sin(t*3+x))
  path(color,x-3,v,x,y,x+3,v)
 }else p(x,y+2,shine)
}
function pigeonRoom(q,x,y,u,n){
 const {L,plank,shine,big,frame}=q
 const h=L(12,7),k=floor(u/2)
 poly(ink,x-3,y,x+k,y-L(8,5),x+u+3,y)
 poly(0xa7382c,x-1,y,x+k,y-L(7,4),x+u+1,y)
 frame(x,y,u,h*n,plank)
 for(let i=0;i<n;i++){
  for(let j=0;j<2;j++){
   const a=x+R(k/2)+j*k,b=y+i*h+floor(h/2)
   oval(a,b,k/2-1,L(5,2),ink);box(a-floor(k/2)+1,b,k-2,floor(h/2),ink)
   if(!mod(j+i,2))doveMini(q,a-1,b+1,false,i?0x9a9098:0xffe4aa)
  }
  box(x+1,y+i*h,u-2,1,shine)
 }
}
insetPlaces[18]=q=>{
 const {L,w,h,big,t,X,Y,plank,light,ivory,red,frame,coast,desk,strip,pile}=q
 let y=L(48,25),x=L(65,48)
 coast(0,0,w,L(57,30),0)
 for(let j=0;j<4;j++){
  let a=R(mod(t*(12+j*2)+j*37,289))-16
  doveMini(q,X(a),Y(17+9*j+R(5*sin(t*.41+j))),true,j%2?0xb8a3a0:ivory)
 }
 strip(0,y-L(11,5),w);box(x,L(6,2),2,y,ink);box(x,L(6,2),1,y,q.shine)
 for(let i=0;i<18;i++){
  let z=i%6
  box(x+i,L(11,6)+R(sin(i*.29+1.6*t)*L(2,1)),1,L(8,4)-floor(i/3),red)
 }
 pigeonRoom(q,3,L(20,11),L(27,19),3)
 desk(x-10,y+5,L(33,25),L(15,7))
 frame(x+6,y-L(3,1),L(10,7),L(8,6),ivory)
 for(let j=0;j<3;j++)doveMini(q,X(66+j*20),Y(74),false,j%2?0x857786:ivory)
 let a=w-L(33,25)
 frame(a,y-L(13,7),L(31,24),L(29,14),0x56364b)
 for(let i=a+3;i<w;i+=3)box(i,y-L(13,7),1,L(29,14),ink)
 return ()=>{
  pigeonRoom(q,a+4,h-L(24,12),L(24,18),2)
  doveMini(q,L(22,17),h-L(13,6));doveMini(q,L(33,24),h-L(8,4),false,0x958692)
 }
}
insetPlaces[19]=q=>{
 const {L,w,h,t,big,plank,shine,ivory,red,light,pile,pane,desk,frame,shelf,canvas,lamp,strip}=q
 let y=L(51,26)
 pane(-2,L(11,5),L(32,23),L(39,20),2,1)
 pocketCurtain(q,L(19,14),3,L(15,11),L(53,27),0xdc745c)
 shelf(w-L(33,24),L(6,3),L(29,22),L(29,15),2,'药')
 canvas(w-L(57,43),L(8,3),L(16,13),L(25,13),0xe68453,1)
 strip(L(38,27),L(41,19),L(39,30))
 let last=[28,L(7,4)]
 for(let i=0;i<5;i++){
  let a=L(39,29)+i*L(9,7),b=L(18,9)+R(L(4,2)*sin(i)+sin(t*.87+i))
  line(last[0],last[1],a,b,plank)
  poly(i%2?light:0xffc664,a-4,b,a+3,b,a+2,b+5);last=[a,b]
 }
 desk(L(35,27),y,L(52,39));pile(L(42,32),y,L(15,11),L(3,2))
 frame(L(75,57),y-L(8,5),L(12,9),L(8,5),ivory)
 lamp(L(51,38),L(21,11))
 return ()=>{
  let a=L(9,6),b=w-L(37,27)
  cot(q,a,h-L(25,12),L(28,22),1);cot(q,b,h-L(24,11),L(31,23),1)
  fanMini(q,b+L(24,17),h-L(33,17),L(4,2))
 }
}

// 戏园的灯与幕只归舞台用。镜中倒影必须随本人离开。
function littleStage(q,x,y,u,v,calm=false){
 const {L,ivory,red,shine,light,suns,t}=q
 const end=y+v,moon=x+R(u*.68),bz=y+R(v*.43),r=L(8,4)
 for(let i=0;i<v;i++)box(x,y+i,u,1,mix(0x35203d,0xcf7042,i/v))
 oval(moon,bz,r,r,0xffdfa0)
 for(let i=0;i<6;i++){
  const l=x+ri(0,u-L(16,11)),a=y+ri(2,L(17,8))
  box(l,a,L(15,9),1,0xd87e69);box(l+3,a-1,L(6,4),1,0xf29476)
 }
 const base=end-L(10,5)
 for(let j=0;j<2;j++)for(let k=0;k<u;k++){
  let z=R(L(12,6)-j*L(5,3)+sin(k*.103+j*4)*L(7,4)+sin(k*.233)*L(3,1))
  box(x+k,base-z,1,z+1,j?0x563058:0x78425d)
 }
 box(x,base,u,end-base,calm?0x6a4f71:0x402441)
 for(let i=0;i<L(54,29);i++){
  let a=ri(x,x+u-6)
  box(a,ri(base+1,end-1),ri(2,6),1,abs(moon-a)<r?0xfb9451:0x985761)
 }
 suns.push([moon,bz,L(17,9),.16])
 if(!calm){
  let u1=x+R(u*.54),e=end-L(6,3)
  poly(0xe3634a,u1-L(7,4),e,u1,e-L(12,7),u1,e-2)
  box(u1,e-L(12,6),1,L(12,6),0xf89e55)
  box(u1-6,e,L(10,7),1,ink);box(u1-4,e+1,L(6,4),1,red)
 }
}
function littleVelvet(q,x,y,u,v,n=1){
 const {L,t,shine}=q
 let r=L(4,3)
 for(let i=0;i<v;i++){
  let z=floor(u*(.42+.54*((i/v-.6)/.62)**2)+sin(i*.05+t)*1)
  for(let j=0;j<z;j++)p(x+j*n,y+i,[0x471a31,0x9d2634,0xd0423b,0x821c36][(j+floor(z/3))%r])
  if(i===floor(v*.62))for(let k=0;k<z+1;k++)p(x+k*n,y+i,shine)
 }
}
insetPlaces[20]=q=>{
 const {L,w,h,big,t,s,red,ivory,light,shine,plank,shelf,lamp,frame,canvas,desk,plant,strip,pile,suns}=q
 const x=L(15,10),y=L(6,3),u=L(40,31),v=L(39,21),a=s.cast[0],b=w-L(37,28)
 littleVelvet(q,0,0,L(24,17),L(63,33));littleVelvet(q,w-1,0,L(16,11),L(62,32),-1)
 frame(x,y,u,v,0xc15a40)
 frame(x+L(4,3),y+L(4,3),u-L(8,6),v-L(8,6),0x743956,0x4c2946)
 for(let j=0;j<8;j++){
  let k=R(j*(u-5)/7)
  for(let e of [y+2,y+v-3]){if(big)oval(x+2+k,e,1,1,0xffbf4d);p(x+2+k,e,ivory)}
  if(j&&j<7)for(let e of [x+2,x+u-3]){let z=y+2+floor(j*(v-5)/7);if(big)oval(e,z,1,1,0xffc067);p(e,z,ivory)}
 }
 for(let j=-1;j<1;j++)line(x+5,y+floor(v*.54)+j*2,x+R(u*.52)+j*2,y+5,0x9a6170)
 if(a&&a.x<147&&!s.away){
  const m=x+floor(u*.52)+R((a.x-103)*.15),b=y+v-L(16,10)
  let left=max(m-7,x+5)
  poly(0xbb2542,left,y+v-L(6,4),m-2,b+L(5,3),m+L(6,3),b+L(5,3),m+L(7,4),y+v-L(6,4))
  oval(m,b,L(5,3),L(6,3),ink);oval(m,b+1,L(4,2),L(5,2),0xf1a579)
  for(let i of [-1,1]){
   oval(m+i*L(4,2),b-L(4,2),L(3,2),L(3,1),ink)
   p(m+i*L(2,1),b+1,ink)
  }
  oval(m-L(5,3),b-L(3,2),L(2,1),L(2,1),red);p(m,b+L(4,2),red)
  if(a.post==='paint')line(m+L(8,5),b+L(8,5),m+2,b+L(4,2)+sin(t*2),shine)
 }
 shelf(b,L(35,18),L(28,21),L(15,7),1,'药')
 canvas(b+L(3,2),L(5,3),L(23,17),L(28,15),0xae4945)
 paperLantern(q,x+u+8,L(19,8),L(4,2))
 suns.push([x+R(u/2),y+R(v/2),L(32,20),.15])
 desk(4,y+v+1,L(52,37))
 for(let i of [0,2,4,7]){box(8+i*4,y+v-4,3,5,i%2?red:plank);box(8+i*4,y+v-3,3,1,light)}
 return ()=>{
  let v=h-L(19,8)
  desk(b,v,w-b,L(18,9),0x77334a,1);plant(w-15,v,true);pile(b+3,v,L(9,6),L(3,2))
  oval(L(56,41),h-5,L(6,4),2,plank)
 }
}
insetPlaces[21]=q=>{
 const {L,w,h,big,t,s,red,ivory,light,shine,plank,lamp,frame,desk,strip,pile,suns}=q
 const v=L(59,31),m=floor(w*.5),x=L(26,19)
 littleStage(q,0,0,w,v,s.response===0)
 for(let i of [-1,1]){
  littleVelvet(q,i<0?0:w-1,0,L(36,25),v+L(10,6),-i)
  paperLantern(q,i<0?x:w-x,L(22,12),L(5,3))
 }
 box(1,0,w-2,2,plank)
 for(let k=0;k<5;k++)path(0xe48652,k*L(25,19),0,k*L(25,19)+L(10,7),L(9,5),k*L(25,19)+L(22,16),1)
 frame(m-L(19,14),1,L(39,29),L(13,6),0x85312f)
 if(big)shopSign(m-15,4,'沧海一声',ivory)
 let a=v+L(6,3)
 oval(m,a,L(36,26),L(8,4),0xb16535)
 oval(m,a,L(34,25),L(7,3),0xf28c38)
 oval(m,a,L(33,24),L(6,2),0xa52c31)
 for(let i=0;i<12;i++)p(m+R(cos(i*TAU/12)*L(28,21)),a+R(sin(i*TAU/12)*L(5,2)),ivory)
 const j=w-L(23,17)
 oval(j,v-L(8,4),L(8,5),L(9,5),ink);oval(j,v-L(8,4),L(7,4),L(8,4),0xf9c467)
 box(j+4,v-L(8,4),2,2,red)
 return ()=>{
  let k=h-L(10,5)
  strip(-1,k,w+1)
  for(let i=0;i<5;i++){
   let x=L(9,7)+i*L(26,20)
   oval(x,k,L(3,2),L(2,1),light);suns.push([x,k,L(11,7),.3])
  }
  for(let i=0;i<L(11,8);i++){
   let v=h+1-i%2*3
   oval(i*L(12,13),v,L(5,6),4,ink)
  }
 }
}
function smallDoll(q,x,y,k=0,cord=false){
 const {L,big,t,ivory,light,plank,red}=q
 if(cord){
  box(x,1,1,y,light)
  x+=R(1.1*sin(x+t))
 }
 let u=L(3,2),v=L(6,3)
 box(x-u,y+1,u*2+1,v+3,ink);box(x-u+1,y+1,u*2-1,v+1,[0x924553,0x474381,0xc53637,0xd48836][k%4])
 box(x-u,y+v,u*2+1,1,light)
 oval(x,y,u,u,ink);oval(x,y+1,u-1,u-1,0xffc689)
 box(x-u,y-u,u*2+1,2,ink)
 if(big){p(x-1,y+1,ink);p(x+1,y+1,ink);p(x,y+2,red)}
}
insetPlaces[22]=q=>{
 const {L,w,h,s,red,ivory,plank,shine,desk,lamp,shelf,pane,cabinet,pile,frame}=q
 let x=L(53,40),u=L(34,26),y=L(52,27),a=x+u+3
 pane(x,L(12,6),u,L(22,11),2,1);lamp(x+7,L(18,9))
 for(let j=0;j<4;j++)smallDoll(q,L(6,5)+j*L(11,8),L(16,7)+(j%2)*L(6,3),j%2?3:1,true)
 shelf(2,L(33,18),x-5,L(15,8),1,'书')
 frame(a,3,w-a,L(34,17),0x4e2738,0x34213c)
 for(let j=0;j<4;j++)smallDoll(q,a+L(7,5)+j%2*L(14,10),L(10,5)+floor(j/2)*L(14,7),j%2?3:2)
 desk(x-6,y,w-x+2)
 if(s.cast[0]?.post!=='pluck')smallDoll(q,L(64,49),L(42,21),2,true)
 return ()=>{
  let b=h-L(25,13)
  desk(2,b,L(28,20),L(22,11),plank,1)
  desk(w-L(28,20),b,w/3,L(22,11),plank,1)
  for(let i=0;i<3;i++)smallDoll(q,5+i*L(9,6),b-L(8,5)+i%2,3)
  smallDoll(q,w-L(16,11),b-L(7,4),3)
 }
}
insetPlaces[23]=q=>{
 const {L,w,h,big,t,plank,red,ivory,light,shine,strip,pane,desk,lamp,frame,shelf,canvas}=q
 let x=L(13,10),y=L(6,3),u=L(65,49),v=L(45,23),a=w-L(29,22)
 frame(x-3,y-2,u+6,v+4,0x733f4c)
 littleStage(q,x,y,u,v)
 frame(a,7,L(25,19),L(51,26),0x8b493e);frame(a+4,L(14,9),L(17,11),L(18,9),0x663344);box(a+2,L(35,18),3,2,light)
 strip(x-3,y+v,u+7)
 box(L(52,39),2,L(32,26),2,ink);box(L(52,39),2,L(31,25),1,ivory)
 for(let i of [x+2,x+8]){
  let n=L(33,18)
  box(i,n,1,L(22,11),ink);box(i-2,n-L(6,3),4,L(8,4),0xe0954b)
 }
 desk(0,L(53,27),L(34,23),L(18,9),0x782f34,1)
 return ()=>{
  let b=h-L(17,8)
  desk(a-8,b,w-a+8);desk(0,b,L(20,14))
  for(let j=0;j<3;j++){
   const x=a+j*L(9,6)-3
   frame(x,b-L(7,4),L(8,6),L(8,5),j===1?red:0x544567);box(x,b-L(7,4),L(8,6),1,shine)
   if(j===0)line(x+4,b-5,x-2,b-L(21,11),light)
  }
 }
}
