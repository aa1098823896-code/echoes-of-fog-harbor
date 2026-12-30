// 架空道从河东绕到码头。高架上跑的是红线，低处是街车。
function railY(u){return 90+R(3*cos((u-365)*.045)+.07*(u-330))}
function railway(){
 for(let x=264;x<480;x+=12){
  let v=railY(x)
  box(x-3,v,6,13,S);box(x-3,v+3,2,9,stone)
  box(x-5,v,10,6,M);box(x-4,v+5,7,2,M)
  box(x-6,v+12,10,1,T)
 }
 for(let x=259;x<480;x++){
  const j=railY(x)
  box(x,j-1,1,5,T);box(x,j-1,1,3,O);box(x,j,1,1,E)
  if(x%3===0)p(x,j+1,S)
 }
 for(let x=270;x<480;x+=18){
  const y=railY(x)
  box(x,y-10,1,12,S)
  line(x,y-10,x+18,railY(x+18)-10,M)
  p(x,y-10,G)
 }
 const x=326,y=88
 box(x-24,y-13,47,11,T);box(x-23,y-16,46,14,E);box(x+19,y-16,4,14,O)
 windows(x-21,y-8,10,2,3,3,4,5,.77)
 for(let u of [x-27,x-12,x+4]){
  box(u,y-19,15,3,K)
  poly(S,u-1,y-20,u+4,y-25,u+14,y-20,u+14,y-18,u-1,y-18)
  poly(U,u,y-20,u+4,y-24,u+13,y-20)
  line(u,y-20,u+4,y-24,Q)
  box(u+1,y-19,12,2,M);box(u+3,y-19,7,1,L)
 }
 for(let j=0;j<4;j++)box(x-25+j*15,y-9,1,8,S)
 box(x-31,y-11,53,3,S);box(x-31,y-11,51,1,G)
 house(x+26,y+2,11,15,3)
 for(let i=0;i<4;i++)crown(287+i*3,y+ri(-3,5),ri(3,6))
}
function cinema(x,y){
 for(let v of [-1,1]){crown(x+v*26,y,10);crown(x+v*31,y,7)}
 box(x-22,y-21,45,22,T);box(x-21,y-21,42,21,Rd)
 box(x-22,y-22,43,3,E);box(x-19,y-25,36,4,Rd);box(x-16,y-26,30,4,E)
 for(let j=-2;j<=2;j++){
  let v=x+j*7
  box(v-2,y-11,5,11,M);box(v-2,y-10,4,9,S)
  box(v-2,y-10,1,9,G);if(j%2===0)box(v-1,y-9,3,2,U)
 }
 box(x-17,y-21,31,9,S)
 // 胶片上的双圆，背光雨棚上嵌一圈灯珠。
 box(x-16,y-20,29,7,T)
 for(let i=0;i<9;i++){p(x-15+i*3,y-20,E);p(x-15+i*3,y-14,E)}
 for(let i of [-1,1]){
  let u=x+4*i
  oval(u,y-22,6,6,T);oval(u,y-22,5,5,E)
  for(let j=0;j<4;j++)oval(u+3*cos(j*PI*.5),y-22+3*sin(j*PI*.5),1,1,M)
 }
 box(x-23,y-12,44,4,T);box(x-24,y-12,43,3,E);box(x-22,y-11,39,1,F)
 for(let i=0;i<12;i++)p(x-20+3*i,y-11,I)
 box(x+16,y-26,8,18,S);box(x+17,y-26,6,17,Rd)
 for(let j=0;j<3;j++){let v=y-25+5*j;box(x+18,v,4,4,L);box(x+19,v+1,2,2,indigo)}
 box(x-19,y+1,37,2,stone);box(x-22,y+3,42,1,S)
 lamp(x-22,y+2,12);lamp(x+24,y+2,12)
}
function postOffice(x,y){
 const v=x-18
 box(v-15,y-19,35,19,M);box(v-14,y-18,30,18,E)
 windows(v-12,y-8,7,2,2,3,4,6,.67)
 for(let j=0;j<5;j++)box(v-13+6*j,y-6,4,6,leaf)
 pitched(v-15,y-19,35,6,K)
 box(v-4,y-26,10,25,S);box(v-4,y-24,8,23,A)
 box(v-6,y-25,14,2,K)
 pitched(v-6,y-26,14,4,S)
 box(v-4,y-20,9,6,T);box(v-3,y-19,7,4,L);path(Rd,v-3,y-19,v,y-17,v+3,y-19)
 box(v-2,y-8,4,8,S);box(v-2,y-6,2,6,G)
 box(v-6,y-3,2,4,Rd);lamp(v+9,y)
 for(let u of [-1,1])crown(v+u*21,y+2,7)
 const r=211,k=126
 for(let i=0;i<43;i++){
  let p=i/42,top=k-R(7*sin(PI*p)),a=r+i-21
  let bottom=R(10*(1-sin(PI*p)))
  box(a,top,1,k+bottom-top,S);box(a,top,1,k+bottom-top-1,stone)
  box(a,top,1,2,L);box(a,top+2,1,1,M)
  if(i%4===1)box(a,top-3,2,4,E)
  if(i%3===2)box(a,k+bottom-3,1,2,O)
 }
 for(let j of [-1,1]){box(r+20*j-3,k-1,7,13,S);box(r+20*j-3,k,4,10,A);lamp(r+j*19,k+1,11)}
}
function stageHouse(x,y){
 crown(x-24,y-5,10);crown(x+24,y-4,12)
 box(x-27,y-14,55,15,T);box(x-25,y-15,51,14,Rd)
 for(let u=-22;u<=22;u+=7){
  box(x+u-1,y-10,6,10,S);box(x+u-1,y-8,5,7,G)
  box(x+u+1,y-8,1,7,O);box(x+u-1,y-6,5,1,O)
  box(x+u-2,y-11,1,12,E)
 }
 function ridge(w,v){
  for(let a=-w;a<=w;a++){
   let h=R(v-4*pow(abs(a/w),4))
   const r=R(lerp(0,6,sat((w-abs(a))/9)))
   box(x+a,h-r,1,r+3,T);box(x+a,h-r,1,r+1,a%4?K:U)
   box(x+a,h,1,1,E)
  }
  for(let d of [-1,1]){line(x+d*w,v-4,x+d*(w+2),v-7,M);p(x+d*(w+2),v-7,G)}
 }
 ridge(30,y-13)
 box(x-14,y-25,29,10,S);box(x-12,y-25,25,7,Rd)
 windows(x-10,y-23,5,1,3,3,4,3,.9)
 ridge(20,y-24)
 box(x-8,y-35,17,5,Rd);box(x-9,y-36,18,1,E)
 for(let z of [-7,7]){oval(x+z,y-36,2,2,M);p(x+z,y-37,L)}
 for(let b of [-22,-13,13,22]){
  let u=x+b
  box(u,y-12,1,10,M);oval(u,y-8,2,3,F);box(u-1,y-10,2,4,G)
 }
 box(x-7,y-13,15,6,T);box(x-6,y-12,13,4,Rd)
 for(let j=-4;j<5;j+=4)box(x+j,y-11,2,2,G)
 box(x-14,y+1,28,2,E);box(x-16,y+3,34,1,stone)
}
function acrossTown(){
 railway()
 cinema(51,123)
 postOffice(176,132)
 stageHouse(276,136)
 for(let x of [13,89,109,124,238,318,340,362,379,468])crown(x,ri(112,146),ri(6,9))
}

