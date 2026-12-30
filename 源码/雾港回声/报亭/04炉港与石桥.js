function coin(a,b,r=18){
 O(a,b,r,r,ink);O(a,b-1,r-1,r-1,wood);O(a,b-2,r-2,r-2,peach);O(a,b-2,r-4,r-4,honey)
 O(a,b-2,r-6,r-6,brass);O(a,b-2,6,6,sun);O(a,b-2,4,4,black)
 for(let j=0;j<12;j++)O(a+R(sin(j*PI/6)*(r-7)),b-2+R(cos(j*PI/6)*(r-7)),1,1,peach)
 D(a-3,b-9,wax)
}
function bucket(a,b,c=blue,v=sky){
 shadow(a,b,28)
 O(a,b-4,22,6,ink);O(a,b-5,20,4,c)
 F(ink,a-21,b-4,a-28,b-49,a+28,b-49,a+21,b-4)
 F(c,a-19,b-4,a-26,b-49,a+26,b-49,a+19,b-4)
 F(mix(c,night,.39),a+8,b-3,a+14,b-41,a+25,b-42,a+19,b-4)
 O(a,b-49,28,8,ink);O(a,b-49,26,7,cream);O(a,b-49,24,5,deep)
 O(a,b-48,23,4,v);B(a-14,b-49,17,1,wax)
 S(ink,a-24,b-41,a-23,b-60,a-16,b-72,a-9,b-78,a+8,b-78,a+16,b-72,a+24,b-59,a+24,b-41)
 S(brass,a-22,b-41,a-22,b-60,a-15,b-72,a-9,b-77,a+8,b-77,a+15,b-72,a+23,b-59,a+23,b-41)
 Rm(a-11,b-81,22,7,wood,brass)
 for(let j of [-1,1]){O(a+j*23,b-36,4,5,ink);O(a+j*23,b-37,2,3,brass)}
 S(mix(c,wax,.72),a-19,b-36,a-15,b-9,a-12,b-8);L(a-14,b-35,a-12,b-20,wax)
 S(ink,a-19,b-12,a-8,b-9,a+5,b-9,a+20,b-12)
}
function bottle(a,b,h=63){
 shadow(a,b,23)
 Q(a-18,b-46,36,46,8,ink);Q(a-16,b-45,32,42,7,blue)
 Q(a-9,b-h,18,h-31,4,ink);B(a-6,b-h+2,12,h-32,sky)
 Q(a-15,b-39,30,35,7,sky);B(a-13,b-26,27,18,blue)
 B(a-9,b-8,18,3,blue)
 B(a-12,b-22,25,1,wax);B(a-9,b-18,9,1,cream);B(a-3,b-12,16,1,sky)
 B(a-12,b-33,3,18,wax);B(a-9,b-36,4,3,wax);O(a+3,b-27,3,2,wax)
 B(a+7,b-28,3,20,deep);Rm(a-12,b-h-4,24,10,brass,peach)
}
function tapebox(a,b,c=ink){
 shadow(a,b,47)
 Rm(a-46,b-58,92,59,c,lilac,4)
 Rm(a-41,b-54,82,37,cream,wax);B(a-37,b-48,73,6,red)
 Q(a-31,b-40,62,19,6,black)
 for(let i of [-1,1]){
  const q=a+20*i,r=b-31
  O(q,r,7,7,paper);O(q,r,4,4,ink)
  for(let j=0;j<6;j++){
   const k=PI*j/3+t*1.27
   D(q+4*sin(k),r+4*cos(k),cream)
  }
 }
 B(a-9,b-37,18,11,wood);B(a-4,b-37,2,11,lac)
 F(ash,a-31,b-3,a-27,b-15,a+29,b-15,a+32,b-3)
 for(let j of [-23,-14,14,23])O(a+j,b-8,2,2,ink)
}
function hat(a,b,c=blue){
 O(a,b-9,46,11,black);O(a,b-11,45,10,c);O(a,b-11,39,7,mix(c,ink,.31))
 Q(a-26,b-47,53,38,10,ink);Q(a-25,b-45,51,34,9,c)
 B(a-21,b-35,3,12,mix(c,peach,.4));B(a-14,b-42,26,2,orangeWood(c))
 O(a,b-19,27,5,ink);B(a-26,b-22,53,4,ink);B(a-8,b-21,19,5,brass)
 O(a,b-20,5,6,honey);O(a,b-21,3,4,sun);S(cream,a-3,b-20,a,b-17,a+4,b-22)
}
function leaflet(a,b,s,c){
 paperAt(a,b,65,80,cream,2)
 B(a+4,b+3,54,2,c)
 print(a,b+8,60,s,c,1);lines(a+4,b+26,53,9,wood,5)
 stampOn(a+43,b+65,0,c)
}
art.push(
 ()=>{bowl(-18,-1,blue,2);coin(23,-21,22);L(23,-23,41,-33,lac);S(red,23,-23,40,-32,51,-24,51,-11,44,-4)},
 ()=>{Rm(-46,-11,92,12,wood,peach);Q(-40,-72,80,60,4,ink);Q(-38,-70,76,56,3,blue);Q(-35,-67,70,50,3,deep)
  coin(0,-41,23);S(sky,-34,-44,-10,-68);S(cream,-34,-51,-17,-68);S(sky,-23,-47,-13,-57);L(14,-20,33,-39,sky);B(-20,-12,40,10,peach);mark(-13,-10,'01',wood)
 },
 ()=>{workTop(-6,0,deep);S(lac,-24,-63,-2,-35,10,-61);S(coral,-23,-63,-2,-35,9,-61);coin(0,-22,18);ticket(12,-21,paper,'01')},
 ()=>{bowl(1,-1,red,2)
  for(let i=0;i<5;i++){
   const a=-20+(i%3)*13+floor(i/3)*6,b=-45+floor(i/3)*10
   Rm(a,b,14,12,lac,coral);B(a+2,b+3,9,3,flesh);B(a+3,b+3,4,1,cream)
  }S(wood,22,-37,48,-76);S(honey,27,-37,54,-73)
 },
 ()=>{leaflet(-45,-84,'检验',deep);paperAt(2,-58,41,56,paper);lines(6,-52,31,7,wood);stampOn(25,-16,0,lac);B(5,-17,6,2,wood);B(4,-20,4,6,wood)},
 ()=>{bucket(-7,-1,clay,wax);Rm(25,-73,15,73,wood,peach);Rm(14,-81,36,37,brass,paper);B(16,-80,31,17,cream);for(let i=0;i<31;i+=2)B(i+16,-81,1,ri(6,16),sky)
  B(-25,-49,14,16,wax);O(-15,-31,4,9,cream);O(-20,-25,3,8,wax)
 },
 ()=>{sunrisePhoto(-49,-73,98,63);for(let a of [-44,-2,39])Rm(a,-70,7,64,wood,brass);Rm(-53,-13,105,13,clay,peach);B(-47,-43,91,5,wood);B(-43,-43,88,1,peach);for(let i=0;i<6;i++)B(-36+i*12,-34+i%3*5,10,1,wax)},
 ()=>{Rm(-52,-37,103,36,ink,honey);Rm(-31,-79,62,43,wood,brass,9);B(-25,-72,50,30,ink);for(let i of [-1,1]){O(12*i,-56,9,10,lac);O(12*i,-56,7,8,sin(t*3+i)>.3?lemon:red);O(12*i-2,-59,2,2,cream)}for(let i=0;i<5;i++)B(-44,-30+i*5,70,3,clay);O(37,-20,8,8,brass);O(37,-20,4,4,ink)},
 ()=>{for(let a of [-48,48])Rm(a-4,-77,8,77,wood,peach)
  S(ink,-48,-74,-7,-64,14,-63,49,-73);S(sun,-48,-73,-7,-63,14,-62,49,-72)
  for(let j=0;j<5;j++){
   let a=-45+j*18,b=R(-62-(j-2)**2*1.8),u=R(sin(t*2+.66*j)*4)
   F(j%2?sky:cream,a,b,a+15,b,a+15+u,b+36,a+u,b+38);B(a+5,b-4,2,8,red);B(a+u,b+32,15,3,j%2?blue:pink)
  }
 },
 ()=>{Rm(-42,-11,84,12,clay,peach);Rm(-2,-85,6,80,wood,brass);B(-31,-82,62,6,wood);O(0,-70,6,9,sun)
  let a=R(7*sin(t*1.4));O(a,-26,9,9,ink);O(a,-27,6,7,honey)
  Q(-24,-67,48,40,19,ink);Q(-22,-65,44,35,16,honey);B(-21,-48,42,12,honey);F(brass,-20,-53,-30,-32,31,-32,21,-53);Rm(-32,-37,64,10,brass,peach)
  S(lemon,-20,-41,-18,-56,-11,-62,-5,-63);S(wood,14,-56,16,-48,19,-42)
 },
 ()=>{for(let i=0;i<4;i++)ticket(-51+i*11,-69+15*i,i%2?sky:peach,'47');stampOn(21,-24);B(-19,-11,58,4,wood);B(-17,-10,48,1,peach)},
 ()=>{bowl(0,0,blue,2);L(0,-41,28,-78,ink);L(1,-41,29,-78,brass);L(9,-39,34,-74,wood);L(10,-39,35,-74,paper);B(-12,-39,9,2,blue);B(-9,-36,16,3,wood)},
 ()=>{post(-52,-48,76,43,paper);Q(0,-82,36,80,15,ink);Q(2,-80,32,76,14,wood);Q(5,-78,27,47,11,clay)
  for(let j=0;j<6;j++)S(ink,5,-70+j*6,18,-63+j*6,29,-69+j*6)
  B(5,-23,26,3,black);B(9,-18,17,2,brass);B(9,-12,14,2,brass)
 },
 ()=>{for(let i=0;i<5;i++)paperAt(-48+i*4,-71+i*4,76,50,i%2?sky:cream);tag(-32,-48,'中学',red,74);post(-14,-25,59,29,wax)},
 ()=>{for(let i=0;i<3;i++)Rm(-33+i*19,-66+i*6,25,65-i*6,blue,sky,9);post(-44,-35,76,37,wax);B(-31,-42,40,16,cream);lines(-28,-37,34,2,deep,3)},
 ()=>{bottle(-5,-3,75);B(-19,-38,27,3,wax);L(-17,-32,7,-22,sky);B(-26,-25,43,4,clay);B(-25,-25,42,1,brass);S(lac,2,-75,24,-65,27,-46);ticket(5,-41,peach,'01')},
 ()=>{bucket(-1,0,blue,sky);O(-42,-5,7,2,sky);D(-44,-6,wax);O(-23,-2,2,1,lilac);O(-29,-41+floor(mod(t*37,36)),2,3,sky)},
 ()=>{for(let j of [-1,1]){
   let a=j*16,b=j===1?-52:-36,c=j===1?clay:night
   Q(a-13,b,26,2-b,6,c);B(a-11,b+12,4,-b-9,mix(c,cream,.15));B(a+5,b+15,2,-b-13,mix(c,peach,.12));O(a,b,14,12,c);F(c,a-12,b-4,a-12,b-18,a-4,b-9,a+5,b-9,a+12,b-18,a+13,b-2)
   for(let i of [-1,1])O(a+i*5,b,2,mod(t+j,4.4)>.18?1:0,lemon);B(a-1,b+3,3,2,pink);for(let i of [-1,1])L(a+i*7,b+5,a+i*18,b+4,paper)
  }O(0,-7,41,9,ink);O(0,-9,39,8,red);O(0,-10,36,6,cream);O(0,-10,32,5,sky);B(-16,-10,12,1,wax)
 },
 ()=>{post(-45,-62,90,58,cream);B(6,-67,34,36,sky);B(9,-64,28,30,lilac);stampOn(12,-42,0,deep);tag(-53,-28,'明天',lac,49)},
 ()=>{Rm(-45,-83,84,67,red,peach);print(-40,-77,72,'另一面',cream,1);tapebox(4,-1,ink)},
 ()=>{workTop(-4,-3,deep);for(let j=0;j<6;j++)L(19+3*j,-51+2*j,17+3*j,-48+2*j,lemon);cotton(-28,0,coral)},
 ()=>{post(-44,-58,89,57,cream);S(ink,-32,-17,-29,-32,-18,-42,-7,-47,9,-46,22,-50,28,-59,28,-67);S(ash,-31,-19,-27,-34,-17,-43,-5,-46)},
 ()=>{for(let j=0;j<5;j++)post(-37+ri(-9,10),-79+j*10,75,40,j%2?sky:cream);tag(-25,-33,'退回',red,50)},
 ()=>{hat(0,-4,deep);Rm(-29,-20,58,21,brass,peach);B(-25,-17,50,14,cream);print(-24,-16,48,'新来的',ink)}
)
