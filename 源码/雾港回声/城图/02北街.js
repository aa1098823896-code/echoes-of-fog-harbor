function hillInn(x,y){
 for(let j=0;j<2;j++){
  let b=x+j*20,v=y-j*6
  box(b-13,v-11,28,11,S);box(b-14,v-10,24,9,buff)
  windows(b-11,v-5,5,2,2,2,4,4,.78)
  pitched(b-14,v-11,26,5,j?S:Rd)
  box(b-14,v-2,24,2,leaf)
  if(!j){box(b-3,v-7,4,7,S);box(b-1,v-6,2,6,K);towerFlag(b-7,v-20,-1)}
 }
 let u=x-25
 for(let j of [-1,1])line(u+j*4,y-13,u+j*6,y,S)
 line(u-5,y-9,u+5,y-2,M);line(u+5,y-9,u-5,y-2,M)
 box(u-6,y-20,13,9,S);box(u-5,y-21,10,9,A);box(u-2,y-20,4,8,E)
 box(u-6,y-18,13,1,M);box(u-6,y-15,13,1,M)
 pitched(u-6,y-21,12,3,M)
 for(let j=0;j<6;j++)pine(x+24+3*j,y+ri(-4,6),ri(8,17))
 crown(x-20,y+2,6);crown(x+11,y+4,5)
}
function whiteWard(x,y){
 box(x-23,y-15,48,16,S);box(x-22,y-14,39,14,L);box(x+17,y-15,7,14,U)
 box(x-24,y-17,48,3,K);box(x-24,y-17,43,2,Q)
 windows(x-21,y-5,10,2,2,3,4,5,.48)
 for(let u of [x-22,x+13]){
  box(u,y-20,8,20,buff);box(u-1,y-22,10,3,S);box(u,y-22,9,2,Q)
  windows(u+1,y-5,2,3,2,2,3,5,.75)
 }
 box(x-8,y-23,16,24,buff);box(x-8,y-23,13,22,L)
 box(x-10,y-24,20,2,S);box(x-10,y-25,19,2,U)
 box(x-3,y-20,3,8,Rd);box(x-6,y-18,9,3,Rd)
 box(x-5,y-8,7,8,K);box(x-4,y-7,1,6,U)
 box(x-9,y-10,15,3,S);box(x-9,y-10,14,2,Q)
 box(x-6,y,8,2,stone)
 for(let j=0;j<3;j++){crown(x-25-j*4,y+1,5+j*2);crown(x+23-j*3,y+3,4+j)}
}
function central(x,y){
 for(let j=-1;j<=1;j+=2){
  const u=x+(j>0?7:-25)
  box(u-2,y-27,22,26,M)
  box(u-1,y-26,17,26,A)
  windows(u+1,y-4,4,6,2,2,4,4,.45)
  box(u-2,y-29,21,3,S);box(u-1,y-29,19,2,L)
  if(j===1)box(u+3,y-33,9,4,M)
 }
 box(x-11,y-38,23,38,S);box(x-10,y-37,17,37,E);box(x+7,y-37,4,37,O)
 box(x-13,y-39,26,3,T);box(x-13,y-40,26,2,L)
 towerFlag(x-2,y-49)
 for(let i=0;i<5;i++){
  let u=x-8+i*3
  box(u,y-25,2,14,M);box(u,y-23,1,10,O)
  for(let j=0;j<4;j++)p(u,y-23+3*j,win(.55))
 }
 oval(x-2,y-31,5,5,S);oval(x-2,y-31,4,4,L);line(x-2,y-31,x-2,y-34,S);line(x-2,y-31,x+1,y-30,S)
 box(x-17,y-10,35,11,M);box(x-17,y-10,30,10,K)
 for(let i=0;i<6;i++){box(x-16+i*5,y-9,2,10,L);box(x-14+i*5,y-7,2,7,G)}
 box(x-19,y-11,36,3,Rd);box(x-19,y-12,36,1,E);box(x-21,y-1,42,2,stone)
 crown(x-24,y+1,7);crown(x+22,y-1,8);lamp(x+14,y+3)
}
function broadcast(x,y){
 const b=x+5
 for(let j=-1;j<=1;j+=2){
  line(b,y-52,b+13*j,y,T);line(b,y-50,b+11*j,y,Rd)
  line(b+2*j,y-39,b+30*j,y-7,M)
  for(let n=0;n<5;n++){
   let v=y-42+8*n,w=2+2*n
   line(b+j*w,v,b-j*(w+2),v+8,S);line(b+j*w,v+1,b-j*(w+2),v+9,A)
  }
 }
 box(b-7,y-39,15,4,T);box(b-6,y-39,11,2,L)
 box(b-10,y-23,21,4,T);box(b-9,y-23,17,2,Rd)
 box(b-1,y-53,3,31,S)
 for(let j=0;j<5;j++)box(b-1,y-51+7*j,3,4,L)
 house(x-27,y,22,9,2);house(x+15,y,13,7,4)
 oval(x-19,y-14,7,4,M);oval(x-20,y-15,6,3,Q)
 line(x-20,y-15,x-26,y-21,S);p(x-26,y-21,G)
 for(let j=0;j<6;j++)pine(x+27+3*j,y+4-j,ri(6,15))
}
function wardFronts(){
 hillInn(48,67);whiteWard(136,80);central(235,78);broadcast(414,69)
 acrossTown();byTheSea()
}


