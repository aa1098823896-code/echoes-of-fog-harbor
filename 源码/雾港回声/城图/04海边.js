function beacon(x,y){
 oval(x-3,y+2,29,7,DB);oval(x-3,y,28,7,S);oval(x-3,y-2,24,5,O)
 for(let i=0;i<32;i++){
  let dx=ri(-25,22),v=y+ri(-5,3)
  box(x+dx,v,ri(1,7),ri(1,3),pick([T,M,S]));box(x+dx,v,3,1,stone)
 }
 box(x-11,y-6,22,6,T);box(x-11,y-6,19,4,buff)
 for(let i=0;i<32;i++){
  let w=9-floor(i/8),v=y-7-i,light=i%16<8
  box(x-w,v,2*w+1,1,T)
  box(x-w+1,v,2*w-1,1,light?buff:M)
  box(x-w+1,v,2*w-5,1,light?L:Rd)
  p(x-w+1,v,light?Q:F)
  if(i%11===5){box(x-2,v,2,4,M);p(x-2,v,E)}
 }
 box(x-9,y-42,19,4,S);box(x-9,y-41,15,1,O)
 box(x-6,y-51,12,9,T);box(x-4,y-50,8,7,G)
 box(x-3,y-50,4,7,I)
 box(x-7,y-52,14,2,S);poly(S,x-8,y-52,x,y-59,x+8,y-52);poly(Rd,x-6,y-52,x-1,y-58,x+4,y-52)
 line(x,y-60,x,y-63,T);p(x,y-63,G)
 for(let j=-4;j<=4;j++)box(x+j*2,y-44,1,3,M)
 box(x-10,y-44,20,1,S)
 lamp(x-15,y-5)
}
function slip(x,y){
 house(x-1,y-4,22,15,4)
 box(x-6,y-15,33,14,E);box(x-5,y-13,31,13,S)
 windows(x-4,y-11,7,1,3,3,4,4,.77)
 box(x+5,y-7,10,7,M);box(x+6,y-6,8,6,G)
 pitched(x-8,y-15,37,7,leaf);box(x-7,y-13,35,2,G)
 for(let j of [-4,2,17,23]){box(x+j,y-13,1,12,E);box(x+j+1,y-6,4,3,stone)}
 box(x+1,y-22,18,6,T);box(x+2,y-21,16,4,L)
 for(let z=0;z<4;z++)box(x+3+z*4,y-20,2,2,Rd)
 lamp(x-10,y);lamp(x+30,y)
}
function market(x,y){
 for(let i=0;i<3;i++){
  let u=x+i*16-40
  box(u+1,y-23,18,16,S);box(u+2,y-20,15,9,M)
  windows(u+2,y-19,4,1,2,3,4,4,.68)
  pitched(u,y-22,17,5,K)
  box(u+1,y-11,18,10,O)
 }
 for(let j=0;j<4;j++){
  let u=x-40+j*18,v=y+(j%2===1?-1:2),k=j%2?F:Rd
  box(u-1,v-10,19,12,T);box(u,v-9,17,10,M)
  box(u,v-9,2,10,E);box(u+15,v-9,2,10,A)
  for(let z=0;z<4;z++){
   const w=u+z*4-1,q=z%2?k:L
   poly(q,w,v-13,w+4,v-13,w+2,v-8,w-2,v-8)
   box(w-2,v-8,4,2,mix(q,S,.2))
   box(w,v-3,3,3,buff)
   oval(w+1,v-4,1,1,[F,G,U,Rd][mod(z+j,4)])
  }
 }
 for(let z=0;z<12;z++){
  let u=x-34+z*5,v=y-19+R(3*sin(z*.5))
  p(u,v-1,T);oval(u,v,1,2,F);p(u,v,G);line(u,v-2,u+5,y-21+R(3*sin((z+1)*.5)),S)
 }
 lamp(x+30,y-6)
}
function ironWharf(){
 for(let [x,y,w,h] of [[334,154,24,17],[364,152,20,14],[396,147,33,12],[425,157,25,24],[460,144,23,11]]){
  house(x,y,w,h,4)
  for(let k=0;k<2;k++){
   let u=x+4+9*k,v=y-h-17-mod(k*7+x,13)
   box(u,v,5,y-h-v+3,T);box(u+1,v+1,3,y-h-v+2,leaf)
   box(u+1,v+3,3,4,E);box(u+1,v+10,3,2,stone);box(u-1,v,7,2,S);p(u,v,G)
  }
 }
 for(let [x,y,h,sign] of [[381,162,39,-1],[432,163,45,1]]){
  for(let j of [-1,1]){
   let u=x+4*j
   line(u,y-h,x+10*j,y,T);line(u+1,y-h,x+10*j+1,y,O)
   line(u,y-h,x-10*j,y,M)
  }
  box(x-9,y-h+6,19,6,T);box(x-7,y-h+7,16,3,amber)
  box(x-5,y-h-3,11,9,M);box(x-4,y-h-2,8,6,F);box(x-3,y-h-1,5,3,K)
  const u=x+32*sign,v=y-h-14
  for(let j=0;j<5;j++)line(x,y-h+j,u,v+j,j===1?E:j===2?F:T)
  line(x-sign*6,y-h+4,x-sign*3,y-h-12,T);line(x-sign*3,y-h-12,u,v,T)
  line(u,v,u,v+36,T);line(u+2,v,u+2,v+36,T)
  box(u-5,v+35,12,8,T);box(u-4,v+36,10,6,Rd);box(u-4,v+36,10,1,E)
  for(let j=-3;j<6;j+=3)box(u+j,v+36,1,6,M)
  p(u,v-1,G)
 }
}
function byTheSea(){
 earthenBeach()
 ironWharf()
 // 余湾白盐。田埂上晾着雨衣，湾口亮着最后一盏灯。
 house(271,180,18,12,3);house(286,182,16,14,4)
 slip(316,185)
 for(let j=0;j<4;j++){
  const x=294+j*15,y=198-abs(2-j)*2
  poly(stone,x-7,y,x,y-7,x+8,y)
  poly(L,x-7,y,x,y-7,x+2,y-2)
 }
 house(0,164,22,18,4);house(16,166,17,11,3)
 for(let j=0;j<4;j++)crown(3+6*j,171+ri(-3,3),ri(5,9))
 slip(64,181);market(150,174);beacon(35,188)
 barge(6,205,17,1);barge(106,213,27,-1,true)
 barge(431,191,32,-1,true)
 lamp(362,190);lamp(172,197)
 moorings()
}


