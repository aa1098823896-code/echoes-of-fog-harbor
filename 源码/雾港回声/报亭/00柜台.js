// 净空 136 × 104，中心锚定在木面。手里带来的东西按实际大小画，轮廓、切角与光边都是整格。
const art=[]
const ink=0x24152d,black=0x130f22,ash=0x4a3350,night=0x312039,plum=0x713248,wood=0x8f4131,clay=0xb45b38
const red=0xcc3028,lac=0x7f222c,coral=0xff683b,flesh=0xffad6f,peach=0xffd589,sun=0xffbc49,honey=0xd47723,lemon=0xffeb80
const cream=0xffe0ab,wax=0xfff2c8,brass=0xc6814d,paper=0xf3c281,umber=0xbb7652,blue=0x5381a3,deep=0x353961,sky=0x94bcd2,lilac=0xa492b7,pink=0xff9b8d
let x=341,y=165,t=0
const B=(u,v,w,h,c)=>box(x+u,y+v,w,h,c),O=(u,v,w,h,c)=>oval(x+u,y+v,w,h,c),D=(u,v,c)=>p(x+u,y+v,c)
const Q=(u,v,w,h,n,c)=>chamfer(x+u,y+v,w,h,n,c)
const L=(u,v,a,b,c)=>line(x+u,y+v,x+a,y+b,c)
const F=(c,...a)=>poly(c,...a.map((n,j)=>(j%2?y:x)+n))
const S=(c,...a)=>path(c,...a.map((n,j)=>(j%2?y:x)+n))
const Rm=(a,b,w,h,c,d=brass,r=2)=>{
 Q(a,b,w,h,r,black);Q(a+1,b+1,w-2,h-3,max(0,r-1),c)
 B(a+2,b+2,w-5,1,d);B(a+2,b+2,1,h-6,d)
 B(a+w-4,b+3,2,h-5,mix(c,black,.46));B(a+3,b+h-4,w-5,2,mix(c,black,.38))
}
const print=(a,b,w,s,c,gap=0)=>center(x+a,y+b,w,s,c,gap)
const mark=(a,b,s,c)=>micro(x+a,y+b,s,c)
const bloomHere=(a,b,u,v,c,f)=>lampBloom(x+a,y+b,u,v,c,f)
const shadow=(a,b,r,s=4)=>{O(a+4,b+1,r,s,0x6f2e30);O(a,b,r-3,max(1,s-2),0x461e2b)}
function paperAt(a,b,w,h,c=cream,stack=1){
 for(let i=stack-1;i>=0;i--){
  let x=a+i*2,y=b+i
  B(x-1,y-1,w+2,h+2,i===0?plum:ink);B(x,y,w,h,i>0?brass:c)
  B(x,y,w-1,1,wax);B(x,y,1,h-1,peach)
  B(x+w-3,y+1,3,h-1,umber);B(x+w-2,y+3,1,h-4,brass);B(x+1,y+h-2,w-3,2,paper)
 }
 for(let j=0;j<w*h/87;j++)B(a+ri(2,w-6),b+ri(2,h-3),ri(1,3),1,mix(c,wood,rng()*.15))
}
function lines(a,b,w,n=4,c=0x754039,dy=5){
 for(let j=0;j<n;j++){
  let i=a
  while(i<a+w-2){
   const q=min(a+w-i,ri(1,11))
   B(i,b+j*dy,q,1,c)
   if(j%3===2&&q>5)B(i+1,b+j*dy-1,q-3,1,mix(c,cream,.37))
   i+=q+ri(1,3)
  }
 }
}
function stampOn(a,b,k=0,c=red){
 O(a,b,9,9,c);O(a,b,8,8,cream);O(a,b,7,7,c);O(a,b,6,6,cream)
 if(k===0){
  B(a-4,b-4,9,2,c);B(a-4,b-4,2,8,c);B(a+3,b-4,2,8,c);B(a-2,b+2,5,2,c);B(a-1,b-1,3,2,c)
 }else if(k===1)S(c,a-4,b-1,a-1,b+3,a+5,b-4)
 else mark(a-5,b-2,String(k),c)
}
function post(a,b,w=65,h=40,c=cream,stamp=false){
 paperAt(a,b,w,h,c,1)
 const m=a+floor(w/2),v=b+floor(h*.63)
 S(umber,a+1,b+h-2,m,b+6,a+w-4,b+h-2)
 F(paper,a+1,b+1,a+w-3,b+1,m+2,v+3,m-2,v+3)
 F(c,a+1,b+1,a+w-4,b+1,m+2,v,m-2,v)
 S(wood,a,b+1,m-1,v,m+2,v,a+w-4,b+2)
 if(stamp)stampOn(m,v)
 else{
  O(m,v,6,6,lac);O(m,v-1,5,5,red);O(m,v-2,3,3,coral);O(m,v-2,2,2,red);B(m-3,v-4,3,1,peach)
 }
}
function pencil(a,b,u,v,c=red){
 const w=abs(a-u)>abs(b-v)?0:1
 for(let i=-3;i<=3;i++)L(a+w*i,b+(1-w)*i,u+w*i,v+(1-w)*i,[black,orangeWood(c),sun,c,c,lac,ink][i+3])
 const h=hypot(a-u,b-v)
 let dx=R(8*(u-a)/h),dy=R(8*(v-b)/h)
 F(ink,u-3*w,v-3*(1-w),u+dx,v+dy,u+3*w,v+3*(1-w))
 F(peach,u-2*w,v-2*(1-w),u+dx*.65,v+dy*.65,u+2*w,v+2*(1-w))
 for(let k=0;k<5;k++)L(a-3*w+dx*k/9,b-3*(1-w)+dy*k/9,a+3*w+dx*k/9,b+3*(1-w)+dy*k/9,k%3===0?goldTrim:clay)
}
const goldTrim=0xffb253,orangeWood=c=>mix(c,wax,.42)
function cup(a,b,c=sky,down=false){
 shadow(a,b,24)
 if(down){
  O(a,b-1,20,4,night);O(a,b-3,18,4,cream)
  O(a+18,b-14,9,11,ink);O(a+18,b-14,7,9,c);O(a+18,b-14,4,6,wood)
  F(ink,a-18,b-4,a-13,b-32,a+13,b-32,a+18,b-4)
  F(c,a-16,b-5,a-12,b-32,a+12,b-32,a+16,b-5)
  F(mix(c,deep,.5),a+4,b-5,a+8,b-32,a+12,b-32,a+16,b-4)
  O(a,b-32,13,4,ink);O(a,b-32,12,3,wax);O(a,b-32,9,2,umber);O(a,b-31,8,1,cream)
  B(a-10,b-26,2,16,wax);B(a-6,b-26,1,13,wax)
  B(a-17,b-5,34,2,deep);B(a-18,b-3,36,1,sky)
 }else{
  O(a+16,b-19,9,10,ink);O(a+16,b-19,7,8,c);O(a+17,b-19,4,6,plum)
  O(a,b-2,14,4,ink);O(a,b-4,13,4,c)
  F(ink,a-18,b-31,a+18,b-31,a+14,b-4,a-14,b-4)
  F(c,a-16,b-30,a+16,b-30,a+12,b-4,a-12,b-4)
  F(mix(c,deep,.31),a+6,b-28,a+16,b-30,a+12,b-4,a+6,b-4)
  B(a-11,b-25,2,13,wax);B(a-7,b-23,1,6,wax)
  O(a,b-31,18,6,ink);O(a,b-31,17,5,wax);O(a,b-31,15,4,umber);O(a,b-30,14,3,wood);B(a-12,b-30,10,1,flesh)
  B(a-6,b-20,11,8,red);B(a-4,b-17,6,1,wax)
 }
}
function steam(a,b,n=3){
 for(let i=0;i<n;i++){
  let v=i*9+a
  for(let j=0;j<17;j++){
   const z=mod(R(t*9+j),26),k=v+R(sin(z*.39+i)*2)
   if(z<21){glaze(x+k,y+b-z,wax,.52*(1-z/22));glaze(x+k+1,y+b-z,wax,.15)}
  }
 }
}
function clockFace(a,b,r,h,m,caseColor=red){
 O(a,b,r+1,r+1,black);O(a,b,r,r,caseColor);O(a,b-1,r-2,r-2,clay);O(a,b,r-4,r-4,ink);O(a,b,r-5,r-5,cream)
 for(let i=0;i<12;i++){
  let d=i*PI/6
  L(a+(r-7)*sin(d),b-(r-7)*cos(d),a+(r-(i%3?8:10))*sin(d),b-(r-(i%3?8:10))*cos(d),ink)
 }
 for(let i=0;i<2;i++){
  const v=i?m*TAU/60:h*TAU/12,R0=r*(i?.69:.46)
  for(let j=0;j<2-i;j++)L(a+j,b,a+j+R0*sin(v),b-R0*cos(v),ink)
 }
 O(a,b,2,2,red);D(a,b,peach)
}
function bellClock(a,b,r,h,m,c=red){
 shadow(a,b,r+4)
 const v=b-r-4
 Rm(a-r*.8,b-12,5,11,wood,orangeWood(wood));Rm(a+r*.6,b-12,5,11,wood,orangeWood(wood))
 Rm(a-3,b-r*2-9,7,8,brass,peach)
 for(let d of [-1,1]){
  let u=a+R(d*r*.63),j=v-R(.91*r)
  O(u,j,R(r*.41),R(r*.27),black);O(u,j-1,R(r*.37),R(r*.25),c);B(u-3,j-3,6,1,peach)
 }
 clockFace(a,v,r,h,m,c)
}
function news(a,b,s='雾港早讯',c=cream){
 paperAt(a,b,66,76,c,3);B(a+3,b+3,58,1,wood)
 print(a+2,b+6,60,s,ink,1);B(a+3,b+20,58,2,wood)
 lines(a+3,b+24,57,2);lines(a+3,b+53,57,5,wood,4)
 B(a+4,b+33,27,17,deep)
 O(a+24,b+38,3,3,peach);F(ash,a+4,b+49,a+10,b+37,a+17,b+42,a+23,b+39,a+30,b+49)
 lines(a+34,b+33,26,5,wood,4)
}
function workTop(a,b,c=blue,n=0){
 shadow(a,b,44)
 const body=(tone,j)=>F(tone,a-41+j,b-50,a-20+j,b-67+j,a+19-j,b-67+j,a+41-j,b-50,a+32-j,b-30-j,a+24-j,b-34-j,a+24-j,b-j,a-24+j,b-j,a-24+j,b-34-j,a-32+j,b-30-j)
 body(black,0);body(c,2)
 F(mix(c,deep,.32),a+16,b-62,a+21,b-54,a+21,b-3,a+13,b-5)
 B(a-21,b-5,41,2,mix(c,ink,.4))
 S(ink,a-37,b-44,a-27,b-39,a-25,b-53);S(ink,a+37,b-44,a+27,b-39,a+25,b-53)
 S(wax,a-37,b-48,a-29,b-44);S(cream,a+37,b-48,a+30,b-44)
 F(black,a-13,b-66,a+13,b-66,a+1,b-53)
 F(cream,a-14,b-67,a,b-55,a-12,b-48,a-19,b-62)
 F(paper,a+14,b-67,a,b-55,a+12,b-48,a+19,b-62)
 B(a-2,b-53,3,48,mix(c,deep,.48));for(let i=0;i<4;i++)O(a-1,b-48+i*11,1,1,wax)
 if(n!==0){
  for(let j of n===1?[-17,6]:[5]){
   Rm(a+j,b-37,14,15,n===2?red:cream,paper,1);B(a+j,b-35,13,3,lac);D(a+j+7,b-31,hotWhite)
  }
 }
}
const hotWhite=0xfff3c5
function cotton(a,b,c=red){
 shadow(a,b,13)
 O(a,b-2,10,3,ink);B(a-7,b-22,14,20,clay)
 for(let j=0;j<10;j++)B(a-7,b-22+j*2,15,2,j%3?c:mix(c,ink,.35))
 B(a-6,b-21,2,18,mix(c,peach,.5))
 O(a,b-22,10,3,black);O(a,b-23,9,2,brass);O(a,b-23,4,1,ink)
 L(a-3,b-18,a+4,b-36,ink);L(a-2,b-18,a+5,b-36,wax)
 S(c,a+6,b-35,a+14,b-36,a+21,b-23,a+16,b-14)
}
function tag(a,b,label,c=red,n=48){
 Rm(a,b,n,23,c,mix(c,peach,.92),2)
 print(a+2,b+5,n-4,label,wax)
}
function ticket(a,b,c=sky,s='18'){
 Rm(a,b,44,20,c,wax,1);B(a+4,b+5,16,2,ink);lines(a+4,b+9,18,2,ink,3)
 for(let i=0;i<6;i++)B(a+25,b+1+i*3,1,2,wood)
 mark(a+29,b+7,s,ink)
 O(a+1,b+9,2,2,night)
}
function card(a,b,n,kind=0){
 Rm(a-2,b-2,57,57,cream,wax,1)
 B(a+2,b+2,48,42,kind?0x6770a1:0x774a51)
 O(a+36,b+11,6,6,orangeWood(brass));F(kind?deep:ash,a+2,b+34,a+13,b+16,a+30,b+27,a+49,b+22,a+49,b+42,a+2,b+42)
 for(let j=0;j<n;j++){
  let x=R(a+26+(j-(n-1)*.5)*17),y=b+25+(j%2)*3
  O(x,y,6,8,black);B(x-4,y,9,6,paper);D(x-2,y+1,ink);D(x+2,y+1,ink)
  O(x,y+12,8,6,j%2?clay:blue);B(x-3,y+7,6,2,cream)
 }
 B(a+2,b+44,49,3,cream);B(a+28,b+48,20,1,brass)
}
