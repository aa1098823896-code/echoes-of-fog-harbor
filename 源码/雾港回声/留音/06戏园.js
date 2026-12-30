// 拉住十七个替身的，只有四双手。
function curtain(t,flip){
 const at=(x,y=0)=>flip?479-x:x
 for(let j=0;j<82;j++){
  const U=at(j),s=R(3*sin(.8*t+j*.024)),m=.52+.48*cos(j*.295)
  let b=mix(0x47182f,0xdd4634,m)
  box(U,0,1,max(1,j<39?172:129-j+s),mix(b,0x42162a,j/164))
  if(j<42){
   let v=R(88-j*.16)
   box(U,v,1,6,0xca7a37);box(U,v+1,1,1,sand)
   box(U,160+s+R(m*4),1,5,0xa25934)
  }
 }
 const a=at(41),b=at(44)
 line(a,80,b,109,sand);oval(b,111,4,5,hot);box(b-4,112,9,12,0xb96135)
 for(let j=-4;j<=4;j+=2)box(b+j,114,1,14-j%3,sand)
}
function marionette(x,t,i){
 const k=t*2.4+i*2.92,s=R(3*sin(k)),tock=i===2?(1-ramp(t,7.24,7.44))*ramp(t,6.19,6.32):0
 const y=69+R(3*sin(k))+R(3*tock*sin((t-6.63)*22))
 const [coat,hi,hat]=[[0x953946,hot,Rd],[0x4d5392,0x9d9ada,indigo],[0x945234,0xf7be58,D],[0x992847,0xff6965,0x801d40]][i]
 const lace=0xd78a55,fx=x+s
 const hands=[]
 for(let d of [-1,1]){
  let a=x+d*22+R(4*cos(k+d)),b=y+20+R(16*sin(t*2.8+i+d*3.9)),u=x+d*13,j=y+26
  hands.push([a,b,u,j,d])
  line(a,8,a,b,0x995659);line(a+1,9,a+1,b,0x71394a)
 }
 line(fx,1,fx,y-4,0xb35e4e)
 oval(x,137,23,3,Rd)
 for(let d of [-1,1]){
  let f=max(0,sin(k+d*1.57)),n=R(6*f)
  if(tock>0&&d===1)n=R(11*tock*(1-cos((t-6.64)*22))*.5)
  let a=x+d*(9+n),b=133-n
  dowel(x+d*8,y+41,a,b-2,4,K)
  dowel(x+d*8,y+42,a,b-4,2,coat)
  line(x+d*8-2,y+46,a-2,b-4,hi)
  box(a-4,b-4,10,6,K);oval(a+d*5,b+1,7,3,K)
  box(a-3-(d<0?7:0),b+3,13,1,sand);line(a,b-4,a+d*6,b-3,rose)
 }
 for(let [a,b,u,j,d] of hands){
  dowel(x+d*8,y+12,u,j,5,K);dowel(u,j,a,b,4,K)
  dowel(x+d*8,y+12,u,j,4,coat);dowel(u,j,a,b,3,coat)
  line(x+d*8-2,y+12,u-2,j-2,hi);line(u-2,j-1,a-2,b,hi)
  oval(a,b,4,4,0xe57842);oval(a-1,b-1,3,3,sun);box(a-3,b,3,1,bark)
  oval(u,j-1,2,2,sun)
 }
 poly(K,x-10,y+9,x+9,y+6,x+19,y+45,x-19,y+45)
 poly(coat,x-9,y+7,x+10,y+9,x+17,y+43,x-17,y+43)
 poly(hi,x-8,y+11,x-1,y+16,x-4,y+38,x-13,y+40)
 path(sun,x-10,y+7,x+1,y+18,x+9,y+9)
 box(x-13,y+27,27,3,bark);box(x-14,y+27,28,1,corn);oval(x,y+28,3,2,L)
 box(x-16,y+40,32,2,lace)
 for(let j=-12;j<13;j+=6)oval(x+j,y+36,1,1,sun)
 oval(fx,y-5,15,17,I);oval(fx,y-4,12,14,0xe98d59);oval(fx-1,y-6,11,12,0xffd78f)
 oval(fx-9,y+1,3,2,hot);oval(fx+8,y+1,3,2,hot)
 for(let d of [-1,1]){
  line(fx+d*3,y-8,fx+d*9,y-10,K)
  if(mod(t+i*.81,3.6)<.23)line(fx+d*3,y-3,fx+d*8,y-4,B)
  else oval(fx+d*5,y-5,1,2,K)
 }
 path(rose,fx-5,y+3,fx,y+5,fx+4,y+3)
 if(i===2){
  oval(fx,y+3,8,2,B);poly(D,fx-7,y+5,fx+8,y+4,fx-2,y+23)
  line(fx+5,y+7,fx,y+17,S)
 }
 if(i===3){
  for(let d of [-1,1]){
   oval(fx+d*11,y-18,7,8,K);oval(fx+d*12,y-17,4,4,hot)
   line(fx+d*14,y-20,fx+d*14,y+9,corn);oval(fx+d*14,y+9,2,2,sun)
  }
 }else{
  poly(K,fx-13,y-15,fx-9,y-27,fx+9,y-27,fx+14,y-15)
  poly(hat,fx-11,y-15,fx-7,y-25,fx+9,y-25,fx+12,y-15)
  box(fx-14,y-16,29,5,K);box(fx-11,y-16,22,2,hi)
  if(i===0)for(let d of [-1,1]){line(fx+d*9,y-22,fx+d*17,y-31,sand);oval(fx+d*18,y-33,5,5,hot)}
  if(i===1){box(fx-21,y-17,42,4,indigo);box(fx-18,y-17,37,1,sun)}
 }
 oval(fx,y-17,4,4,lace);oval(fx,y-18,2,2,L)
}
paintings[5]=t=>{
 stripe(0,0,480,172,K,D,0x923243,D)
 for(let j=0;j<7;j++){
  let x=57+j*62
  poly(0x6a394d,x,119,x+28,71+(j%3)*7,x+59,107,x+86,125)
 }
 oval(228,93,56,48,0xaf403d);oval(230,94,50,44,0xe35539)
 for(let n=0;n<3;n++){
  const h=91+n*13+R(3*cos(t+n))
  for(let j=0;j<35;j++){
   let x=18+j*14
   oval(x,h+R(5*sin(x*.071+n+t)),18,6,[Rd,S,0x391d39][n])
  }
 }
 for(let i=0;i<3;i++)pine(0,120+12*i,480,12,0xb86448,0x803742,B,81)
 for(let i=0;i<2;i++){
  const x=104+259*i
  halo(x,113,93,79,0xff872f,.42)
  for(let y=27;y<134;y++){
   let k=(y-27)/108,w=R(17+k*55),a=x+R((1-k)*(i?-42:42)+17*sin(t*.63+i*2))
   for(let j=-w;j<=w;j++)glaze(a+j,y,0xffc15e,.16*(1-j*j/(w*w)))
  }
 }
 for(let j=0;j<4;j++)marionette(101+j*88,t,j)
 // 后台只开一条缝
 let h=R(22*(ramp(t,12.66,13.6)-ramp(t,17.2,17.83)))
 box(407,38,22,85,D);box(408,41,h,80,0xf58c4a)
 box(412,42,h-5,79,0xffdfa1)
 if(h>0)halo(410,91,35,60,0xffc044,.57*h/22)
 for(let j=0;j<8;j++){
  let x=j*63+25
  oval(x,-5,47,30,bark);oval(x,-7,48,30,corn);oval(x,-11,48,32,Rd);oval(x,-16,46,30,0xab3340)
 }
 curtain(t,false);curtain(t,true)
 // 一只要藏住秘密的靴子，压住纸的前半截
 const r=R(57*(1-ramp(t,19.26,20.1)))
 poly(B,346-r,142,405-r,135,437-r,151,354-r,161)
 poly(sun,345-r,140,405-r,134,435-r,149,354-r,158)
 for(let j=0;j<4;j++)line(354-r,143+j*3,390-r,139+j*3,rose)
 poly(K,376,144,381,135,412,130,415,99,454,95,459,141,453,151,378,151)
 poly(0x532134,378,142,389,135,415,132,419,103,451,98,454,136,444,142)
 poly(0x983141,390,138,414,130,421,107,434,104,428,132,415,138)
 box(411,96,46,10,K);box(412,96,42,3,corn);box(414,101,41,2,Rd)
 oval(406,127,11,4,plum);oval(407,127,6,3,corn);oval(408,126,4,3,bark)
 box(377,145,79,2,0xa7593f)
 box(0,159,480,13,I)
 for(let j=0;j<17;j++){
  let x=15+j*28
  box(x-6,152,13,8,D);oval(x,152,4,3,sand);oval(x,151,3,2,L)
  halo(x,151,17,16,0xfe6823,.51+.07*sin(t+j))
 }
 breeze(t,91,20,19,441,130,sun)
}
