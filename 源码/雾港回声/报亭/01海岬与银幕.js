function lampCase(a,b,c=blue){
 shadow(a,b,25)
 Rm(a-19,b-12,38,12,ash,blue)
 O(a,b-30,23,24,ink);O(a,b-30,21,22,c);O(a,b-30,19,20,night)
 O(a,b-30,17,18,sun);O(a,b-30,15,16,peach)
 for(let i=-12;i<16;i+=4){let h=R(sqrt(226-i*i));B(a+i,b-30-h,1,2*h,cream)}
 O(a,b-30,5,7,wax);B(a-16,b-30,32,2,paper)
 bloomHere(a,b-30,32,32,0xffc55b,.43)
}
function recordDisk(a,b,r,c=red){
 O(a,b,r,r,black);O(a,b,r-1,r-1,ash);O(a,b,r-2,r-2,ink)
 for(let j=r-4;j>r*.36;j-=3){
  for(let i=0;i<128;i++){
   const v=i*PI/64
   D(a+sin(v)*j,b+cos(v)*j,abs(sin(v+.92))>.89?lilac:ash)
  }
 }
 O(a,b,R(r*.35),R(r*.35),c);O(a,b,2,2,black);D(a,b+2,wax)
}
function rackChair(a,b,c=clay){
 shadow(a,b,31)
 for(let i of [-1,1]){
  B(a+i*19-2,b-77,6,76,black);B(a+i*19,b-76,3,72,c);B(a+i*19,b-71,1,53,peach)
  B(a+i*24-2,b-35,6,35,ink);B(a+i*24-1,b-34,3,32,c)
 }
 Rm(a-22,b-75,46,17,c,peach);Rm(a-22,b-54,46,9,c,peach)
 F(ink,a-21,b-39,a+21,b-39,a+31,b-29,a+30,b-23,a-30,b-23,a-30,b-30)
 F(c,a-20,b-38,a+20,b-38,a+29,b-29,a-29,b-29)
 B(a-29,b-29,59,2,peach);B(a-29,b-27,58,2,wood)
}
function handPrint(a,b,c=red){
 O(a,b,15,18,c);F(c,a-12,b+4,a+5,b+24,a+12,b+3)
 for(let j=0;j<4;j++){
  let d=a-11+j*8,h=[21,29,32,27][j]
  O(d,b-h,3,4,c);B(d-3,b-h+4,7,h-6,c)
 }
 F(c,a-3,b+8,a-15,b-16,a-26,b-24,a-29,b-21,a-24,b-10,a-11,b+8);O(a-27,b-22,3,3,c)
}
art.push(
 ()=>{ // 一圈水印
  paperAt(-49,-46,80,39,paper,2);lines(-43,-40,63,5,wood);stampOn(-28,-16,0,red)
  O(-24,-1,22,5,wood);O(-24,-1,20,4,umber);O(-24,-1,19,3,wood);B(-42,-3,15,1,peach)
  cup(16,0,0x82bacc,true)
 },
 ()=>{news(-46,-82);paperAt(0,-66,37,62,wax);B(2,-64,31,3,red);for(let j=0;j<6;j++)lines(4,-56+j*8,26-j*3,2,ink,3);pencil(50,-62,28,-7)},
 ()=>{workTop(-6,0,blue);for(let i=0;i<5;i++)L(-22+i*2,-62+i*2,-20+i*2,-63+i*2,red);cotton(28,2,red)},
 ()=>{shadow(0,0,51);Rm(-47,-72,95,73,deep,sky,3);for(let j=0;j<3;j++)for(let i=0;i<3;i++){
  let a=-43+i*29,b=-68+j*21
  Rm(a,b,29,21,blue,sky);B(a+6,b+4,16,7,paper);mark(a+10,b+5,String(j*3+i+1).padStart(2,'0'),ink);B(a+9,b+13,10,3,night)
 }Q(-14,-47,29,21,1,black);ticket(-8,-41,peach,'07');Rm(14,-49,29,25,blue,sky)},
 ()=>{paperAt(-46,-77,70,74,cream,3);print(-46,-70,68,'本人意愿',red);lines(-41,-50,56,7,wood,6);pencil(35,-81,10,-20);keyRing(26,-28)},
 ()=>{lampCase(-23,-8,blue);lampCase(23,0,red);B(-8,-34,12,2,orangeWood(red))},
 ()=>{bellClock(-22,-8,29,7,0,red);bellClock(27,2,22,7,0,blue)},
 ()=>{Rm(-45,-82,78,84,lac,sun,2);B(-31,-78,3,74,black);B(-29,-78,1,73,honey);for(let j=0;j<5;j++)Rm(-50,-74+j*15,17,6,brass,cream,1);tag(-22,-65,'合订',red,47);paperAt(-7,-43,49,44,cream);B(-3,-40,38,2,red);lines(-3,-34,39,7,wood,4);stampOn(27,-12)},
 ()=>{paperAt(-34,-70,71,57,sky);lines(-29,-62,49,3,deep);paperAt(-47,-39,94,29,wax,1);mark(-37,-29,'  '+ROOM[2].number.split('').join(' '),ink);L(-41,-20,33,-22,lac);pencil(-23,-1,35,-6)},
 ()=>{shadow(0,0,47);Rm(-30,-46,64,48,wood,clay);for(let j=0;j<4;j++)B(-19,-26+j*6,41,3,black);B(-15,-57,10,17,ink);F(black,-23,-61,-19,-43,23,-30,23,-84);F(honey,-24,-59,-18,-46,27,-36,23,-80);O(23,-56,13,27,ink);O(24,-56,11,25,peach);O(24,-56,9,22,clay);O(21,-56,5,13,lac);B(-10,-37,27,4,sun)},
 ()=>{news(-27,-81);card(-52,-57,1);B(14,-59,21,36,cream);for(let j=0;j<4;j++)mark(18,-54+j*7,'?',red)},
 ()=>{for(let j=0;j<4;j++)post(-42+j*8,-65+8*j,66,39,j===1?peach:cream);post(-35,-39,74,42,wax,true)}
)
function keyRing(a,b){
 O(a,b,14,14,ink);O(a,b,12,12,brass);O(a,b,11,11,peach);O(a,b,9,9,wood)
 for(let d of [1,-1]){
  const x=a+9*d
  Rm(x-5,b-2,10,27,d>0?sun:blue,cream)
  O(x,b,8,8,ink);O(x,b,6,6,d>0?sun:sky);O(x,b,2,2,wood)
  B(x-6,b+16,6,4,ink);B(x+1,b+19,4,3,ink)
 }
}
art.push(
 ()=>{workTop(0,0,red,1);for(let i of [-10,12]){O(i,-40,5,5,ink);O(i,-40,4,4,peach);O(i,-39,3,3,coral)}},
 ()=>{workTop(-9,0,lilac);F(ink,12,-61,25,-58,48,-23,32,-9,17,-31);F(blue,14,-59,24,-56,46,-23,33,-12,21,-29);for(let j=0;j<8;j++)L(22+3*j,-51+4*j,22+3*j,-49+4*j,paper);S(red,27,-39,19,-28,28,-14,45,-7,52,-15)},
 ()=>{card(-46,-77,2);Rm(-52,-39,104,38,ink,clay);for(let i=0;i<14;i++){B(-46+i*7,-35,3,3,cream);B(-46+i*7,-10,3,3,cream)}for(let i=-1;i<=1;i++){B(i*31-14,-30,28,18,wood);O(i*31,-24,4,4,peach);O(i*31,-15,8,5,peach);B(i*31-14,-12,28,2,ink)}},
 ()=>{B(-2,-38,5,37,black);L(0,-19,-31,0,ink);L(0,-19,31,0,ink);Rm(-54,-76,108,57,black,orangeWood(ash));B(-50,-72,100,47,wax);B(-47,-68,94,2,cream);B(5,-61,1,25,paper);bloomHere(0,-49,57,46,peach,.31)},
 ()=>{tag(-53,-64,'影院',lac,60);for(let j of [1,-1]){L(j*14+14,-89,j*14-10,0,black);L(j*14+16,-89,j*14-8,0,peach);L(j*14+17,-89,j*14-7,0,clay)}for(let j=0;j<8;j++)Rm(-2-3*j,-83+j*11,30,5,clay,peach,1)},
 ()=>{for(let j=0;j<3;j++){let a=-52+j*18,b=-71+j*24;ticket(a,b,j===1?pink:paper,'0'+(j+1));B(a+5,b+10,16,1,red)}pencil(44,-69,22,-27)},
 ()=>{rackChair(0,0,clay);B(-16,-70,33,5,orangeWood(red));B(-11,-69,22,3,red);L(-17,-34,-8,-30,brass)},
 ()=>{paperAt(-39,-83,78,82,cream);handPrint(4,-36,lac);O(3,-34,8,5,red);for(let i=0;i<3;i++)L(-8+i,-40,-1+i,-33,peach)},
 ()=>{Rm(-52,-73,70,71,pink,cream);recordDisk(7,-42,39,red);L(30,-78,51,-27,black);L(31,-78,52,-27,brass);Rm(26,-24,28,15,ash,lilac)},
 ()=>{workTop(0,-1,red);S(ink,-32,-63,-13,-38,24,-21,10,-5,-19,-4);for(let i=0;i<9;i++){let a=-51+i*10;B(a,-15,10,11,sun);B(a,-15,1,6,ink);B(a+5,-15,1,3,wood);B(a,-6,10,2,brass)}cotton(38,0,blue)},
 ()=>{workTop(0,0,sky,2);B(-11,-31,6,5,red);O(-9,-33,3,3,red);D(-12,-35,wax);Rm(-41,-24,30,21,brass,cream);mark(-33,-16,'07',ink)},
 ()=>{paperAt(-45,-83,65,68,sky);lines(-39,-78,51,2,deep);stampOn(-29,-42,0,red);paperAt(-14,-67,58,67,cream,2);B(-8,-59,41,3,wood);lines(-8,-49,44,8,wood,5);stampOn(26,-16)}
)
