// 长波。那天的比赛过了半场。
function beacon(x,y,w,h,lit){
 oval(x,y,w,14,I);box(x-w-1,y,2*w+3,h,D)
 oval(x,y+h,w+1,7,I)
 for(let i=-w;i<=w;i++){
  let a=i/w,col=mix(I,RD,lit*(1-a*a))
  box(x+i,y,1,h,col);oval(x+i,y,R(1),R(13*sqrt(1-a*a)),col)
 }
 oval(x,y+h,w,5,BR);box(x-w+6,y-4,2,h-2,RO)
 box(x-w+9,y-8,5,3,SK)
}
pen(96,'fuse@0.54 tick@4.05',(t,s)=>{
 stripeWall(V,I);planks(0,91,150,23,K)
 rim(10,82,130,21,3,B)
 for(let x of [15,133])bolt(x,89)
 let f=.87+.06*sin(t*TAU)-(t>4&&t<4.28?.53:0)
 beacon(75,26,56,53,f)
 for(let j=0;j<2;j++){
  let x=55+38*j,c=j?0xffd68e:K
  cylinder(x,67,9,10,EB,BR)
  oval(x,47,13,18,j?RO:BR);box(x-7,53,15,11,j?OR:BR)
  if(j){
   glow(x,48,41,40,RU,f);oval(x,48,8,12,OR);oval(x,48,5,9,A)
   glow(x,46,19,31,A,.63)
  }
  path(c,x-4,65,x-4,45,x-2,46,x+1,44,x+4,46,x+4,65)
  box(x-8,37,3,6,j?WH:F)
 }
 for(let x of [27,118])box(x,26,2,42,0xe48369)
 glow(88,55,81,79,RO,f*.27)
})
pen(97,'cloth@1.5 tick@2.88',(t,s)=>{
 stripeWall(0x6f2b49,EB,12)
 let b=R(2*sin(t*PI/3))
 rim(92,76,10,49,2,B)
 rim(77,18,43,75,19,SL);rim(82,23,33,48,16,I)
 for(let y=32;y<=63;y+=4)box(84,y,29,2,SL)
 rim(83,74,29,9,2,NV)
 for(let j=0;j<4;j++)cord(101+j,79,51+j,109,-24,SL)
 circle(63+b,54,44,NV,0x342738)
 for(let x=-38;x<39;x++)for(let y=-38;y<39;y++)if(x*x+y*y<1490&&(x+y)%3===0)p(63+x+b,54+y,B)
 for(let i=0;i<60;i++){
  let a=TAU*i/60
  p(63+b+42*cos(a),54+42*sin(a),i<10?P:SL)
 }
 rim(67+b,69,37,21,4,BR);type(71+b,73,'别笑',L,2)
 glow(35,22,48,51,RO,.18)
})
pen(98,'motor@0.2 tick@1.99 tick@4.99',(t,s)=>{
 stripeWall(BR,K)
 rim(6,8,138,98,5,SL);rim(11,13,128,65,5,0x292036)
 for(let i=0;i<2;i++){
  let a=TAU*(t/3+1/12),x=44+i*62,y=45
  filmReel(x,y,28,a,i?G:ash)
  if(i){
   const b=R(x+17*cos(a)),h=R(y+17*sin(a))
   poly(IV,b-5,h-4,b+5,h-4,b+5,h+2,b+1,h+5,b-5,h+5);box(b-3,h-1,6,1,F)
  }
 }
 path(mahog,21,57,24,81,124,81,130,58)
 for(let x of [24,124])circle(x,80,7,B,LT)
 rim(47,71,56,16,2,B)
 for(let i=0;i<6;i++)rim(39+i*13,90,11,10,2,i===1?RD:i===4?G:I)
 glow(57,91,17,15,RO,.33+.17*sin(t*TAU))
})
pen(99,'bird@1.17 doves@4.4',(t,s)=>{
 bay(s,t,84)
 let f=.58+.4*sin(t*PI-.65)
 for(let x of [5,131])rim(x,-5,12,123,2,B)
 beacon(74,29,47,52,.61+f*.49)
 glow(74,49,70,71,RO,.72*f)
 for(let x of [54,91]){
  let r=x===54?1:-1,y=R(52+sin(t*PI+x)*2)
  oval(x,61,14,9,K);oval(x+7*r,y,7,7,K)
  poly(K,x-5*r,59,x-21*r,53,x-11*r,65)
  poly(K,x+12*r,y-1,x+18*r,y+3,x+11*r,y+2)
  p(x+9*r,y-2,G)
 }
 for(let j=0;j<41;j++){
  const x=ri(22,99),y=ri(67,84)
  line(x,y,x+ri(14,43),y+ri(-7,7),pick([BR,I,V,G]))
 }
 rim(18,86,113,23,4,B);for(let x of [29,57,95,121])bolt(x,96)
})
pen(100,'gull@0.18 motor@1.8',(t,s)=>{
 bay(s,t,88)
 rim(61,65,21,69,2,B)
 for(let y of [80,98,108])box(62,y,21,3,SL)
 // 侧面的抛物锅，焦点随锅口转向
 let a=.8+.28*sin(t*PI/3),b=cos(a),h=sin(a)
 const pt=(u,v)=>[R(70+u*b+v*h),R(60+u*h-v*b)]
 for(let j=-52;j<53;j++){
  const u=R(j*j/128),[x,y]=pt(j,u),[m,n]=pt(j,21)
  let col=j%16===0?B:mix(SL,B,(j+52)/110)
  for(let i=0;i<2;i++)line(x+i,y,m+i,n,col)
  const [p1,p2]=pt(j,u-4)
  line(p1,p2,x,y,NV);line(p1,p2+1,x,y+1,NV)
 }
 for(let j=0;j<5;j++){
  let [x,y]=pt(0,j+18),f=R(53*b),r=R(53*h)
  line(x-f,y-r,x+f,y+r,j===4?WH:LT)
 }
 const [u,v]=pt(0,51)
 for(let j of [-42,-19,40]){const [x,y]=pt(j,20);line(x,y,u,v,B)}
 rim(u-6,v-5,13,10,2,RU)
 gull(176-37*t,R(10+38*t/6),t,-1)
})
pen(101,'cloth@1.62 metal@3.65',(t,s)=>{
 bay(s,t,50)
 for(let x of [33,98]){rim(x,-21,13,59,4,umber);bolt(x+6,25)}
 rim(12,29,119,79,11,0x834031);rim(13,32,117,33,7,0xa95935)
 grain(20,36,104,23,G,174)
 for(let x of [30,91]){
  rim(x,32,14,58,5,mahog);rim(x-3,54,21,19,2,G)
  box(x+1,58,13,10,BR);bolt(x+7,62)
  for(let k=38;k<53;k+=3)box(x+2,k,1,2,P)
 }
 circle(71,49,7,G,umber)
 let a=R(4*sin(t*PI/3))
 for(let j=0;j<5;j++)path(j?mahog:G,59,110-j,81,91-j,117,84-j,135+a,56-j)
 path(mahog,111,84,122+a,64,118+a,46)
 path(mahog,130+a,65,143+a,54,146+a,38)
 cord(70,48,110,81,20,RD,3)
 for(let j=0;j<3;j++)line(104+j,79,109+j,87,RO)
})

pen(102,'fuse@0.67 metal@2.34',(t,s)=>{
 stripeWall(NV,V)
 planks(0,93,150,21,BR,11)
 let light=.79+.05*sin(t*PI)-(t>.5&&t<.83?.42:0)
 for(let j=0;j<9;j++)path(j===1?ash:B,35+j,96,20+j,37,78+j,14,95+j,27)
 for(let [x,y] of [[40,93],[24,37],[82,14]])circle(x,y,7,SL,NV)
 rim(20,91,45,12,2,B)
 for(let j=0;j<44;j++){
  const a=j*TAU/44
  p(49+R(5*cos(a)),28+R(5*sin(a)),j%4===0?F:ash)
 }
 poly(EB,63,54,81,30,93,22,107,22,117,31,135,55)
 poly(SB,65,54,82,31,93,23,106,23,115,31,133,55)
 poly(C,76,48,91,27,96,27,87,48)
 oval(99,54,36,7,K);oval(99,54,33,5,OR);oval(99,54,23,4,L)
 glow(100,64,69,67,A,light*.64)
 for(let y=59;y<110;y++){
  const w=R(22+(y-59)*.58)
  for(let x=99-w;x<99+w;x++)glaze(x,y,OR,light*.22)
 }
 oval(99,56,10,7,IV);glow(100,98,53,13,L,light*.56)
})
pen(103,'fuse@0.5 bell@2.38',(t,s)=>{
 rim(3,3,145,109,9,SL)
 for(let x of [9,141])for(let y of [11,104])bolt(x,y)
 rim(12,13,103,86,14,NV);chamfer(17,18,93,76,10,0x24162b)
 for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++){
   box(62+i*10,56+j*10,2,1,BR);box(62+i*10,55+j*10,1,3,BR)
 }
 box(20,56,87,1,M);box(62,21,1,69,M)
 let h=1-.48*(ramp(t,2.25,2.86)-ramp(t,4.8,5.45)),a=20,b=56
 for(let j=0;j<87;j++){
  let x=R(20+j*h),y=R(56+sin(.19*j+t*PI)*17+cos(t*TAU+j*.28)*9)
  line(a,b+1,x,y+1,RU);line(a,b,x,y,A);a=x;b=y
 }
 glow(a,b,20,17,OR,.57)
 for(let y of [34,58,82]){circle(130,y,10,NV,I);line(130,y,134,y-5,LT)}
})
pen(104,'wood@0.5 tick@2.32',(t,s)=>{
 stripeWall(EB,K,17);planks(0,95,150,19,umber)
 rim(7,12,137,91,8,umber)
 grain(9,15,128,80,BR,551,5)
 rim(12,17,126,60,4,G)
 box(16,21,118,52,BR)
 for(let x=17;x<134;x+=4)box(x,22,2,50,mahog)
 for(let y=23;y<72;y+=3)box(17,y,116,1,G)
 for(let y=25;y<72;y+=6)for(let x=18;x<130;x+=4)p(x,y,L)
 paper(19,26,27,41,P)
 for(let j=0;j<3;j++)for(let k=0;k<(j===2?2:4);k++)line(24+4*k,31+j*12,23+4*k,38+j*12,EB)
 for(let j=0;j<2;j++)line(22,37+j*12,39,32+j*12,K)
 for(let x of [25,125]){circle(x,89,10,G,BR);box(x-1,82,2,6,L)}
 rim(44,79,60,18,3,EB)
 for(let j=0;j<12;j++)box(48+j*4,82,1,j%3?2:4,P)
 box(59,81,1,13,RD)
 micro(65,88,'90.9',IV)
 glow(74,87,46,17,OR,.28+.13*sin(t*PI))
})
pen(105,'metal@0.2 metal@1.64 metal@3.17 metal@4.65',(t,s)=>{
 bay(s,t,90)
 rim(68,53,12,77,2,B);rim(60,51,28,17,4,SL)
 const arms=[]
 for(let j=0;j<3;j++){
  const a=t*TAU*4/6+j*TAU/3
  arms.push([R(74+48*cos(a)),R(52+22*sin(a)),j===0?IV:SL,cos(a)>0?1:-1])
 }
 for(let [x,y,c,r] of arms.sort((l,r)=>l[1]-r[1])){
  line(75,53,x,y,D);line(75,52,x,y-1,ash)
  oval(x,y,16,12,c);oval(x+6*r,y,9,12,mix(c,I,.48));oval(x+6*r,y,7,10,V)
  line(x-10*r,y-7,x-6*r,y-10,WH)
  if(c===IV)for(let y1=-3;y1<6;y1+=3)box(x-7,y+y1,3,1,SB)
 }
 circle(75,52,7,B,ash)
})
pen(106,'chalk@1.1 chalk@1.66',(t,s)=>{
 desk(K)
 paper(14,7,122,100,LT)
 for(let x=20;x<134;x+=9)line(x,9,x,103,0x9bb8cf)
 for(let y=16;y<104;y+=9)line(18,y,134,y,0x9bb8cf)
 path(B,19,27,37,30,43,54,82,60,110,86,119,87,134,102)
 for(let j=0;j<39;j++){
  let a=ri(51,99),b=ri(54,74)
  oval(a,b,ri(4,9),ri(3,7),j<15?C:IV)
 }
 for(let r of [-1,1]){
  let x=75+r*36
  for(let i=0;i<3;i++)cord(75+22*r,56+i*7,75+(40+i*4)*r,64+i*7,-4,IV,3)
  for(let j=0;j<10;j++)oval(x+R(r*5*sin(.4*j)),57-j*2,4,3,IV)
  oval(x,34,11,10,IV);poly(LT,x-5,22,x+6,22,x,34)
  if(t>=1.36+r*.29&&t<5.78){oval(75+r*12,52,3,4,RD);p(75+r*12,51,L)}
 }
 for(let i=0;i<5;i++)line(99+i,112,127+i,62,i===1?RO:RD)
 poly(G,127,62,131,64,133,55)
})
pen(107,'rain@0.25 pour@1.72 pour@3.72 pour@5.72',(t,s)=>{
 bay(s,t,64)
 for(let i=0;i<46;i++){
  let x=ri(0,149),y=R(mod(i*11+t*152,114))
  line(x,y,x-1,y+5,LT)
 }
 planks(0,77,150,37,umber)
 for(let i=0;i<3;i++){
  let x=21+32*i,h=64-i*14
  cylinder(x,78-h,13,h,B,LT,4)
  box(x-9,81-h,18,h-5,SB);box(x-7,81-h,2,h-5,C)
  for(let j=0;j<h-8;j+=5)box(x+1,82-h+j,j%10?3:6,1,LT)
 }
 oval(111,94,27,9,I)
 poly(0xa4a7ad,74,74,146,74,136,95,85,95)
 oval(110,75,37,11,IV);oval(110,75,34,9,SB);oval(110,76,30,7,LT)
 poly(BR,87,82,93,83,92,86,96,89,90,94,89,88)
 path(NV,93,83,98,87,96,90,99,94)
 pourDrop(112,49,76,t,2,0,ICE)
 let z=mod(t,2)
 if(z>1.69){let w=R(2+(z-1.69)*53);oval(112,75,w,R(w*.27),SB);oval(112,75,w-2,R(w*.27)-1,LT)}
})

