// 风在两座山之间拉着一条老电话线。穗坐下之后，两只鞋总也停不齐。
function ridge(y,c,k,h){
 for(let i=0;i<480;i++){
  let a=y-h*(.38*sin(i*.019+k)+.41*sin(i*.044)+.09*cos(i*.15+k)+.06*sin(i*.29+k))
  a-=ri(0,2)
  box(i,a,1,173-a,c)
 }
}
function treeDark(x,y,h,c){
 box(x-1,y-h,3,h,c)
 for(let k=0;k<5;k++){
  let w=R(h*(.07+k*.027)),a=R(y-h+k*h*.142)
  poly(c,x,a-3,x-w,a+h*.24,x+w,a+h*.22)
 }
}
function homeHill(t,x,y,i){
 let w=18+i%5
 box(x,y,w,13,plum);poly(deep,x-3,y+2,x+9,y-7,x+w+4,y+1)
 for(let a=0;a<2;a++)box(x+3+a*8,y+4,4,6,(a+i)%3?0xffb652:deep)
 if(i%3===0){
  box(x+2,y-6,3,5,deep)
  for(let j=0;j<6;j++)oval(x+4+R(j*1.5+t*.28),y-9-j*2,2+R(j*.7),2,0x975577)
 }
}
function hillGirl(t){
 const x=279,y=96+R(sin(t*2.9)),rise=ramp(t,14.0,18.27),turn=R(4*rise),a=299-R(19*rise),b=85-R(25*rise)
 // 连到耳边的电木听筒
 strung(a+16,b+18,386,63,41,deep,3)
 strung(a+16,b+17,386,62,41,plum)
 for(let j=0;j<2;j++){
  let swing=(sin(t*3.6+2.5*j)*.52+.5)*(.36+.64*ramp(t,10.9,13.15))*(1-.8*rise)
  let u=x+17+j*5,v=y+11,dx=R(21*swing-8),dy=R(sqrt(24*24-dx*dx)),sx=u+dx,sy=v+dy,c=j?0xff9065:0xb45451
  dowel(u,v,sx,sy,4,B);dowel(u,v,sx,sy,3,c)
  dowel(sx-R(dx*.45),sy-R(dy*.42),sx,sy,3,0xffd198)
  dowel(sx,sy,sx+8,sy-R(dx*.36),5,D)
  dowel(sx-3,sy+3,sx+10,sy-R(dx*.36)+3,1,hot);line(sx+1,sy-3,sx+4,sy-4,sun)
 }
 poly(D,x-10,y-24,x+11,y-25,x+12,y-5,x+30,y+5,x+27,y+20,x-17,y+14)
 poly(rose,x-8,y-22,x+10,y-21,x+9,y-3,x+29,y+5,x+25,y+17,x-18,y+11)
 poly(hot,x-7,y-20,x+4,y-19,x+5,y-2,x+19,y+9,x-15,y+10)
 path(0xffcd82,x-15,y+10,x+9,y+9,x+13,y+13,x+25,y+14)
 for(let i=0;i<5;i++)box(x-9+i*6,y+4+i%2,2,2,sun)
 dowel(x-4,y-15,x-18,y+11,4,bark);dowel(x-5,y-16,x-19,y+10,3,0xfb9666)
 oval(x-19,y+11,5,3,sand)
 let hx=x+2+turn,hy=y-39+turn
 oval(hx-3,hy-2,19,20,I)
 oval(hx+4,hy+2,14,15,0xe3754e)
 poly(0xffa865,hx-6,hy-3,hx+16,hy-7,hx+17,hy+3,hx+20,hy+6,hx+16,hy+8,hx+14,hy+14,hx+7,hy+16,hx-4,hy+10)
 oval(hx+10,hy+8,4,2,0xf38155)
 if(mod(t+1.7,4.73)>.23&&t<21)oval(hx+12,hy+1,2,3,D)
 else line(hx+9,hy+3,hx+14,hy+4,B)
 line(hx+13,hy+10,hx+16,hy+10,bark)
 if(t>19&&t<22&&sin(t*12)<.4)oval(hx+14,hy+11,2,1,bark)
 poly(K,hx-19,hy-8,hx-14,hy-19,hx+1,hy-23,hx+17,hy-14,hx+19,hy-6,hx+12,hy-7,hx+7,hy-12,hx+5,hy+1,hx-2,hy-2,hx-7,hy+14,hx-17,hy+17,hx-24,hy+10)
 path(hot,hx-19,hy-12,hx-14,hy-19,hx+1,hy-23,hx+12,hy-18)
 oval(hx-4,hy+4,3,5,0xf49365)
 const flow=R(sin(2*t)*3)
 for(let j=0;j<4;j++)oval(hx-19-j*5,hy-4+j*5+R(flow*j*.66),6-j,6-j,D)
 poly(rose,hx-24,hy-9,hx-31,hy-15,hx-32,hy-4,hx-20,hy-6,hx-17,hy-11,hx-26,hy-17)
 oval(hx-23,hy-9,3,3,sand)
 // 右手托着沉甸甸的一头
 const sx=x+9,sy=y-17,tx=a+9,ty=b+11,m=R(12*rise),ex=x+15+m,ey=y-5-m
 dowel(sx,sy,ex,ey,5,0xad4643);dowel(sx,sy,ex,ey,3,0xe46145)
 dowel(ex,ey,tx,ty,4,bark);dowel(ex,ey,tx,ty,3,0xfe975c)
 dowel(a-3,b-4,a+13,b+18,5,K);dowel(a-3,b-4,a+13,b+18,2,V)
 oval(a,b,7,8,I);oval(a+15,b+18,8,6,I);oval(a,b-2,5,5,indigo);line(a-4,b-6,a,b-7,air)
 oval(a+6,b+10,6,4,sand);box(a+1,b+9,7,1,0x953e47)
}
paintings[9]=t=>{
 skyfade(t,112,170,31,0)
 ridge(91,0xd56b66,7,37);ridge(109,0x9e4f6a,9,29)
 for(let i=0;i<12;i++)homeHill(t,i*27,105+R(10*cos(i*1.75)),i)
 ridge(130,0x593759,4,27)
 for(let i=0;i<18;i++)treeDark(ri(0,218),163,ri(29,55),V)
 for(let i=0;i<10;i++)treeDark(ri(398,485),122,ri(43,84),deep)
 gulls(61,59,t,Rd)
 for(let j=0;j<3;j++)strung(0,12+j*6,421,2+j*2,17+j*6+R(sin(t*1.8)),plum)
 for(let x of [28,111,388]){
  let v=x===111?26:x===28?23:5
  box(x,v-5,6,157,D);box(x+6,v-5,1,154,rose)
  for(let j=0;j<2;j++)box(x-18,v+4+j*12,45,4,D)
  line(x,v+31,x+21,v+5,K)
 }
 box(395,7,54,82,D);box(397,12,49,74,0x914133)
 for(let j=0;j<5;j++)pine(400,18+j*13,43,13,0xc46740,0x984431,bark,6)
 box(390,6,64,9,K);box(391,6,62,2,air)
 oval(420,59,17,17,D);spoolRoll(420,59,14,air)
 box(382,27,12,36,D);box(378,28,9,9,deep);box(378,59,9,9,deep)
 // 挂铃
 let k=R(11*(ramp(t,6.28,6.58)*(1-ramp(t,7.3,11.8))+ramp(t,18.2,18.6)*(1-ramp(t,18.6,22.8)))*sin(t*8.7))
 box(311,12,81,4,K);line(360,15,389,40,B)
 let x=329+k
 line(329,12,x,29,D);oval(x,34,9,9,0xb96237)
 poly(0xf79743,x-8,34,x+8,34,x+13,48,x-14,48)
 poly(sun,x-6,31,x-3,32,x-6,45,x-10,45)
 box(x-15,47,31,4,B);box(x-15,46,31,2,air);oval(x-k,52,4,4,bark)
 poly(I,0,162,98,153,183,144,211,132,254,122,312,146,388,141,480,111,480,172,0,172)
 poly(V,188,150,225,133,275,134,317,167,214,162)
 poly(D,193,141,231,111,259,106,294,108,305,153,263,167,209,154)
 poly(0x53314d,200,140,232,112,255,109,245,136,214,150)
 poly(plum,232,112,253,105,292,108,269,116,230,117)
 for(let j=0;j<172;j++){
  let x=ri(0,479)
  if(x>204&&x<329)continue
  let y=162-(x>290?R((x-300)*.14):0)
  line(x,y,x-4+R(sin(t*2+j)*3),y-ri(3,26),pick([K,D,B,deep]))
 }
 hillGirl(t)
 halo(170,79,149,118,0xff9942,.25)
 breeze(t,84,6,14,455,158,sun)
}
