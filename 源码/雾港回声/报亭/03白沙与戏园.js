function windWheel(a,b,r,kind=0){
 for(let j=0;j<4;j++){
  const angle=j*PI/2+sin(t*.7)*.6+t*(kind===1?-1.1:1.41)
  const ax=a+R(sin(angle)*r),ay=b+R(cos(angle)*r),bx=a+R(sin(angle+.93)*r*.7),by=b+R(cos(angle+.93)*r*.7)
  let c=[red,sky,peach,blue][mod(j+kind,4)]
  F(ink,a,b,ax,ay,bx,by)
  F(c,a,b,ax-1,ay,bx,by);L(ax,ay,bx,by,wax)
  F(mix(c,ink,.29),a,b,a+(ax-a)*.61,b+(ay-b)*.61,bx,by)
 }
 O(a,b,4,4,ink);O(a,b,3,3,sun);D(a,b,wax)
}
function slipIn(a,b,w=50,h=52){
 paperAt(a,b,w,h,wax)
 B(a+4,b+4,w-11,3,red);lines(a+4,b+12,w-11,4)
}
function sideGate(a,b,c=blue){
 shadow(a,b,36)
 Rm(a-31,b-86,62,87,c,sky)
 Rm(a-25,b-77,50,77,black,clay)
 Rm(a-18,b-71,35,64,deep,sky)
 B(a-14,b-69,26,62,ash)
 for(let j=-17;j<21;j+=8)Rm(a+j,b-73,6,71,c,sky)
 B(a-26,b-60,52,4,blue);B(a-25,b-10,50,6,blue)
 O(a-18,b-48,6,6,ink);O(a-18,b-49,4,4,brass);D(a-19,b-50,wax)
}
function boxCamera(a,b){
 shadow(a,b,47)
 Rm(a-35,b-58,27,16,ink,lilac)
 Rm(a-44,b-52,89,52,black,ash,4);Rm(a-43,b-50,87,11,brass,cream)
 Rm(a-41,b-38,83,33,ash,night)
 Q(a-32,b-60,25,13,3,ink);B(a-29,b-58,20,9,sky)
 for(let i=0;i<9;i++)B(a-28+i*2,b-56,1,6,wax)
 B(a+25,b-56,12,6,black);B(a+25,b-56,12,2,peach)
 O(a+6,b-26,22,22,black);O(a+6,b-26,20,20,lilac);O(a+6,b-26,18,18,night)
 O(a+6,b-26,15,15,blue);O(a+6,b-26,12,12,deep);O(a+6,b-26,9,10,black)
 O(a+1,b-34,4,3,cream);O(a+8,b-31,2,2,sky);B(a-35,b-32,11,5,cream);B(a-35,b-30,11,2,red)
 B(a-39,b-4,74,2,umber);L(a-40,b-49,a-55,b-11,ink)
}
function puppet(a,b,c,small=0){
 let dx=R(sin(t*2+small)*3),dy=R((sin(t)+1)*1.8)
 Rm(a-18,b-78,37,6,wood,peach)
 for(let d of [-1,1]){
  const end=small===2&&d<0?b-65+dy:b-24-d*7+dy
  L(a+d*16,b-73,a+17*d+dx,end,paper)
  for(let j=0;j<6;j++){
   L(a+d*6+j-2,b-36+dy,a+17*d+dx+j-2,end,j===0?ink:clay)
   L(a+j-3+d*4,b-19+dy,a+j-3+7*d,b-5+dy,j===0?ink:blue)
  }
  O(a+17*d+dx,end,4,4,flesh);Q(a+d*7-6,b-6+dy,12,6,2,ink)
 }
 L(a,b-78,a,b-49,cream)
 Rm(a-9,b-44+dy,19,26,c,hotWhite)
 B(a-9,b-24+dy,18,3,peach)
 O(a,b-50+dy,12,12,black);O(a,b-49+dy,10,10,peach)
 for(let d of [-1,1]){O(a+5*d,b-51+dy,2,2,ink);D(a+5*d,b-52+dy,wax);O(a+6*d,b-46+dy,2,1,pink)}
 Q(a-13,b-64+dy,26,7,2,c);B(a-15,b-58+dy,29,2,ink);B(a-2,b-46+dy,4,1,wood)
}
function sunrisePhoto(a,b,w=53,h=49,k=0){
 paperAt(a,b,w,h,brass)
 let l=w-6,v=h-7
 for(let j=3;j<v+3;j++)B(a+3,b+j,l,1,j<h*.6?mix(deep,coral,j/(h*.6)):mix(blue,deep,j/h))
 O(a+w*.52,b+h*.45,6,6,lemon)
 for(let i=0;i<24;i++){
  let y=ri(floor(h*.65),h-5),x=ri(3,w-11)
  B(a+x,b+y,ri(2,6),1,i%3===0?sun:sky)
 }
 S(ink,a+4,b+h-7,a+11,b+h-10,a+17,b+h-18-k%4,a+w-4,b+h-9)
}
art.push(
 ()=>{for(let j=-1;j<=1;j++){
  const u=33*j,v=-55+12*j
  L(5*j,0,u,v,ink);L(5*j+1,0,u+1,v,peach)
  windWheel(u,v,20,j+1)
 }Rm(-18,-15,35,15,red,peach)},
 ()=>{L(0,0,0,-73,brass);L(1,0,1,-74,cream);L(-23,-54,23,-54,peach);paperAt(-35,-34,67,35);lines(-30,-26,53,5,blue,4)
  windWheel(-23,-56,24,1);windWheel(23,-56,24,0)},
 ()=>{Rm(-53,-65,106,66,wood,brass);for(let j=0;j<2;j++){
  let a=-48+50*j
  Rm(a,-58,45,34,night,ink,1);post(a+3,-49,37,23,j?sky:paper)
  B(a,-25,46,5,brass);B(a+11,-17,22,11,cream);mark(a+17,-14,j?'06':'05',ink)
 }},
 ()=>{for(let i=0;i<2;i++){
  const a=-52+i*46,b=i?-66:-82
  paperAt(a,b,58,66,i?cream:sky,2);B(a+23,b+4,14,5,red);B(a+28,b,4,13,red)
  B(a+6,b+16,44,1,ash);lines(a+4,b+22,44,4)
  mark(a+7,b+50,'NO. 0'+(5+i),blue)
 }},
 ()=>{card(-34,-78,2);Q(-43,-44,87,43,4,black);Q(-42,-43,85,40,3,wax);B(-42,-41,85,4,sky);B(-1,-40,2,37,wood)
  for(let j=-39;j<40;j+=9)B(j,-29,2,20,paper)
 },
 ()=>{O(0,-10,46,12,ink);O(0,-13,45,11,blue);O(0,-14,34,8,deep);Q(-24,-35,53,24,8,ink);Q(-23,-36,51,23,7,coral);Q(-23,-38,51,19,6,pink);B(-16,-35,32,2,cream)
  for(let j=0;j<16;j++){let q=ri(2,7),a=ri(-35,32),b=-20-R(mod(t*6+9*j,63));O(a,b,q,q,sky);O(a,b,q-1,q-1,blue);D(a-1,b-2,wax)}
 },
 ()=>{sideGate(0,0);Q(-11,-33,23,33,6,ink);Q(-8,-29,18,29,4,peach);O(-1,-12,6,7,black);F(black,-7,-15,-5,-22,-1,-17,4,-21,6,-12);D(-4,-13,hotWhite);D(1,-13,hotWhite)},
 ()=>{bag(-15,-8,sun);bird(26,0,sky,-1,1);for(let i=0;i<21;i++)B(ri(-36,7),ri(-4,3),3,1,peach)},
 ()=>{S(blue,-44,-10,-29,-37,-4,-11,27,-34,44,-22);Q(-38,-18,75,19,4,wood);bird(-3,-18,cream,1);B(15,-31,18,4,red);B(15,-31,6,2,peach)},
 ()=>{for(let i=0;i<6;i++){
  let a=-40+i*2,b=-4-i*9
  Rm(a,b-16,74,19,i%2?sky:cream,wax,6);B(a+4,b-12,64,1,paper)
 }icePop(2,-6,pink);B(-27,-40,60,6,cream);B(5,-18,4,14,mix(pink,red,.25))},
 ()=>{card(-40,-82,3);boxCamera(0,-1)},
 ()=>{card(-28,-65,1);S(cream,-9,-33,-18,-39,-20,-55);for(let j=0;j<4;j++)L(-21,-56,-26+j*3,-60-j%2,peach);paperAt(-48,-16,88,16,cream);lines(-41,-11,70,2,wood,4)},
 ()=>{for(let j=0;j<2;j++)for(let i=0;i<4;i++){
   const a=i*25-50,b=-74+j*33
   Rm(a,b,24,30,j?red:lac,peach,5);Rm(a-1,b+20,26,12,j?coral:red,paper,2)
   B(a+2,b+32,3,6,wood);B(a+19,b+32,3,6,wood);mark(a+9,b+9,String(1+j*4+i),cream)
 }},
 ()=>{Q(-18,-12,35,12,4,ink);B(-3,-33,6,27,clay)
  O(0,-50,33,32,lac);O(0,-51,31,30,coral);O(0,-51,27,29,peach)
  for(let j=-15;j<=15;j+=6)lines(-21,-52+j,43,1,lac)
  Rm(-19,-84,38,7,clay,peach);Rm(-19,-24,38,7,clay,peach);bloomHere(0,-49,45,50,sun,.31+.12*sin(3*t))
 },
 ()=>{for(let i of [-1,1]){let a=i*24;for(let k of [0,1,2]){let c=[black,peach,ink][k],r=23-k
  S(c,a-r,-33,a-r,-53,a-r+7,-59+k,a+r-6,-59+k,a+r,-53,a+r,-31,a+r-7,-24-k,a-r+6,-24-k,a-r,-33)
 }}B(-6,-48,13,4,brass);S(peach,-45,-55,-52,-15,-38,-9);S(peach,46,-54,53,-24,35,-6)},
 ()=>{for(let j=0;j<4;j++)sunrisePhoto(-49+j%2*50,-83+floor(j/2)*42,46,39,j)},
 ()=>{Rm(-47,-71,94,68,ink,clay);F(red,-44,-66,-6,-66,-30,-43,-27,-12,-42,-8);F(red,44,-66,7,-66,26,-40,32,-16,42,-8);O(0,-43,9,13,cream);O(5,-46,9,11,ink);B(-39,-25,78,3,brass);tag(-28,-21,'夜场',lac,56)},
 ()=>{for(let j of [-1,1]){
  const a=j*21
  Q(a-15,-57,30,49,10,ink);Q(a-13,-57,27,48,9,sun);Q(a-15,-18,30,17,4,wood);B(a-12,-13,24,8,honey)
  for(let i=0;i<4;i++)Rm(a-15+i*7,-76+abs(i-1)*5,9,29,sun,peach,4)
  Q(a-j*14-6,-51,13,34,5,honey);B(a-8,-43,2,17,cream);B(a-10,-13,22,1,peach)
 }},
 ()=>{puppet(0,-2,red,2)},
 ()=>{puppet(-20,-4,blue,1);puppet(20,-1,red);L(-38,-80,38,-80,brass);L(-22,-80,20,-55,wax);L(22,-80,-20,-55,wax)},
 ()=>{S(red,-30,-86,-2,-59,13,-61,38,-89);Rm(-47,-64,95,62,sky,cream);Rm(-4,-71,11,13,ash,lilac);B(-39,-54,77,43,cream);print(-37,-49,73,'扮自己',red,1);lines(-30,-30,58,4,ink,4)},
 ()=>{Rm(-47,-38,64,39,deep,sky);B(-45,-36,60,5,blue);B(-36,-29,19,14,paper);lines(-35,-26,15,3,ink,3);shoes(-15,-35,red);shoes(16,0,red);D(13,-21,cream);D(19,-23,wax)},
 ()=>{Rm(-47,-77,94,77,wood,brass);B(-41,-70,82,62,paper);for(let j=0;j<4;j++)L(-41,-11-j,41,-64-j,clay)
  L(-41,-71,41,-71,cream);L(-41,-10,39,-64,peach);lines(-36,-61,29,3);lines(5,-24,29,2);mark(12,-16,'07',lac)
 },
 ()=>{sideGate(0,0,clay);B(-18,-72,38,68,wood);F(ink,-20,-74,27,-65,27,-8,-20,-1);F(clay,-18,-71,25,-64,25,-10,-18,-3);S(peach,-16,-7,-16,-68,21,-61,21,-13,-16,-7);O(15,-36,4,4,ink);O(15,-37,3,3,sun)}
)
