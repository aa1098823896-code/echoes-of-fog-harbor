function bowl(a,b,c=blue,meal=0){
 shadow(a,b,32)
 Rm(a-13,b-8,26,9,cream,peach)
 O(a,b-27,31,13,black)
 F(ink,a-32,b-27,a-26,b-13,a-14,b-5,a+14,b-5,a+26,b-13,a+32,b-27)
 F(cream,a-30,b-25,a-24,b-14,a-13,b-7,a+12,b-7,a+24,b-15,a+30,b-25)
 F(umber,a+8,b-7,a+15,b-22,a+29,b-24,a+23,b-15,a+13,b-7)
 S(c,a-24,b-17,a-10,b-13,a+11,b-13,a+24,b-17)
 B(a-12,b-9,24,1,c)
 O(a,b-28,31,9,c);O(a,b-28,29,7,wax);O(a,b-27,27,6,paper)
 if(meal===1||meal===2){
  O(a,b-27,26,5,meal===1?wood:wax)
  if(meal===2){
   O(a,b-32,23,8,wax)
   for(let i=0;i<38;i++)B(a+ri(-18,19),b-ri(26,37),2,1,paper)
  }else{
   for(let j=0;j<8;j++){
    let u=a+ri(-19,12),v=b+ri(-29,-25)
    S(sun,u,v,u+3,v-2,u+11,v-2,u+16,v)
   }
  }
 }else if(meal===3){O(a,b-27,26,5,clay);B(a-18,b-28,14,1,peach)}
 if(meal)steam(a-8,b-40,3)
}
function receiver(a,b,c=red){
 O(a,b-8,35,8,night);O(a,b-10,35,7,c)
 O(a,b-4,25,7,wood)
 for(let q of [-1,1]){
  let x=a+q*28
  Q(x-10,b-13,21,16,4,black);Q(x-9,b-12,19,12,3,c)
  B(x-6,b-11,11,2,orangeWood(c));B(x-7,b-1,15,3,ink)
 }
 S(orangeWood(c),a-26,b-14,a-14,b-15,a+13,b-15,a+26,b-14)
}
function rotary(a,b,c=red){
 shadow(a,b,43)
 F(ink,a-37,b-6,a-27,b-38,a+28,b-38,a+37,b-6,a+36,b,a-36,b)
 F(c,a-35,b-8,a-26,b-37,a+25,b-37,a+34,b-8)
 B(a-34,b-8,68,4,mix(c,black,.23));B(a-32,b-8,32,1,orangeWood(c))
 O(a,b-21,17,13,black);O(a,b-21,15,12,paper);O(a,b-21,9,7,night);O(a,b-21,7,5,brass)
 for(let j=0;j<10;j++)O(a+R(12*cos(.55*j)),b-21+R(9*sin(.55*j)),2,2,ink)
 for(let j=0;j<8;j++){
  let z=a-43-R(4*sin(j*.67))
  O(z,b-39+j*5,4,3,ink);B(z-2,b-41+j*5,5,1,clay)
 }
 receiver(a,b-36,c)
}
function bird(a,b,c=sky,d=-1,up=0){
 const body=mix(c,ash,.68)
 const peek=mod(t+abs(a)*.14,5.2),hop=peek>4.35?min(1,sin((peek-4.35)*PI/.85)):0
 for(let j of [-1,1]){
  let u=j*d>0?R(hop*4):0
  L(a+j*3,b-9,a+j*5+u*d,b-u,red);B(a+j*5+u*d-3,b-u-1,7,1,orangeWood(red))
 }
 a+=R(hop*d*2);b+=R(hop)
 F(ink,a-7*d,b-9,a-29*d,b-15,a-32*d,b-22,a-4*d,b-23)
 F(body,a-7*d,b-10,a-27*d,b-16,a-28*d,b-21,a-6*d,b-18)
 O(a,b-17,18,12,ink);O(a,b-17,16,11,c)
 O(a+9*d,b-27,10,12,ink);O(a+9*d,b-27,9,11,c)
 F(sun,a+17*d,b-27,a+25*d,b-26-up,a+17*d,b-23)
 if(mod(t,3.6)<.13)B(a+12*d-2,b-29,5,1,black)
 else{O(a+12*d,b-30,2,2,black);D(a+13*d,b-31,wax)}
 O(a-5*d,b-17,12,8,body);O(a-7*d,b-18,9,4,mix(body,c,.4))
 for(let i=0;i<3;i++)L(a-(7+i*3)*d,b-17,a-(11+i*3)*d,b-20,c)
 B(a+5*d-3,b-36,7,1,wax)
}
function nest(a,b){
 shadow(a,b,36)
 O(a,b-14,34,13,ink);O(a,b-14,33,10,honey);O(a,b-16,30,6,wood)
 for(let i=0;i<60;i++){let u=ri(-30,20),v=ri(5,13);L(a+u,b-v,a+u+ri(4,19),b-v+ri(-4,4),pick([clay,brass,sun,honey,wood]))}
}
function shoes(a,b,color=red,k=0){
 shadow(a,b,31)
 for(let j=0;j<2;j++){
  let z=a-9+j*23,v=b-7+j*7
  O(z-2,v-6,18,7,black)
  O(z-2,v-7,16,5,cream);O(z-2,v-10,16,6,color)
  if(k!==1){
   Q(z-4,v-24,18,16,2,black);B(z-3,v-23,16,14,color)
   B(z-3,v-22,13,3,mix(black,color,.62));B(z-3,v-15,12,2,orangeWood(color))
   for(let i=0;i<3;i++)L(z-8+i*2,v-14-i*3,z-3+i*2,v-12-i*3,wax)
  }else{O(z+4,v-12,9,3,peach);B(z-11,v-16,6,7,cream)}
  B(z-15,v-12,6,1,wax);B(z-15,v-5,28,2,wood)
 }
}
function icePop(a,b,c=pink){
 Rm(a-4,b-28,9,30,brass,peach)
 Q(a-14,b-70,28,55,6,ink);Q(a-12,b-69,24,52,5,c)
 B(a-9,b-62,3,35,cream);B(a+8,b-61,2,39,mix(c,wood,.4))
 B(a-5,b-65,10,2,wax);B(a-10,b-22,20,2,mix(c,cream,.48))
 O(a+7,b-17,2,5,c);D(a+6,b-16,cream)
}
function bag(a,b,beans=peach,c=brass){
 shadow(a,b,27)
 F(ink,a-24,b-45,a-28,b-19,a-24,b-3,a-8,b,a+22,b,a+28,b-13,a+24,b-46)
 F(c,a-22,b-45,a-26,b-20,a-21,b-5,a-7,b-3,a+20,b-2,a+26,b-16,a+23,b-45)
 F(wood,a+14,b-5,a+23,b-28,a+22,b-44,a+19,b-34,a+22,b-18)
 for(let i=0;i<93;i++)B(a+ri(-19,18),b-ri(7,35),2,1,mix(c,wood,.39))
 O(a,b-44,27,9,black);O(a,b-44,26,7,peach)
 O(a,b-45,23,6,wood);O(a,b-47,21,6,beans)
 for(let i=0;i<44;i++)B(a+ri(-18,17),b+ri(-51,-46),3,1,pick([cream,c,honey]))
 for(let i=0;i<4;i++)L(a-21,b-34+i*4,a-16,b-35+i*4,cream)
 B(a+11,b-21,9,1,wood);B(a-19,b-12,8,1,clay)
}
art.push(
 ()=>{Rm(-46,-80,92,68,ash,brass);for(let a of [-38,32])B(a,-13,5,13,wood);print(-44,-71,87,'孩子',cream);print(-44,-54,87,'没来过',wax);bowl(10,0,red,1)},
 ()=>{for(let j=0;j<6;j++){
  let a=-47+32*(j%3)+ri(-2,2),b=-69+34*floor(j/3)+ri(-2,1),c=j%2?blue:paper
  Rm(a,b,32,33,c,cream,1)
  for(let i=0;i<4;i++){B(a+2,b+6+i*6,27,1,orangeWood(c));B(a+4+i*6,b+4,1,24,orangeWood(c))}
 }S(lac,-43,-31,-24,-31,-24,-45,2,-45,2,-25,27,-25,27,-44);B(20,-53,17,5,deep);B(26,-59,5,17,deep)},
 ()=>{shadow(0,0,54);Rm(-21,-10,42,10,wood,peach);Rm(-3,-73,7,69,brass,peach)
  Rm(-46,-60,94,5,wood,peach,1);O(0,-57,5,5,ink);O(0,-57,3,3,peach)
  for(let i of [-32,32]){
   S(cream,i-16,-25,i,-58,i+16,-25);F(black,i-17,-26,i+18,-26,i+11,-18,i-12,-18);B(i-17,-26,34,2,sun)
  }
  for(let j=0;j<10;j++)L(ri(-43,-23),-26,ri(-41,-26),-29,ink)
  Rm(27,-34,10,8,honey,peach)
 },
 ()=>{bowl(-19,-19,red);bowl(19,0,blue);O(-42,-5,9,4,ink);O(-42,-6,8,3,sun);B(-45,-6,6,2,wood)},
 ()=>{for(let j=0;j<3;j++){let a=-50+j*18,b=-84+j*17;paperAt(a,b,60,50,cream);lines(a+4,b+5,49,5);print(a,b+32,56,'小满',blue)}},
 ()=>{bowl(0,-17,red);bowl(0,0,blue);receiver(0,-48,red)},
 ()=>{bird(0,-12,peach,-1,1);Rm(-41,-11,82,12,wood,brass)
  for(let j=-35;j<40;j+=10){let d=R(sqrt(36**2-j*j));B(j,-50-d,2,40+d,brass);B(j,-50-d,1,40+d,giltGold)}
  for(let i=-38;i<=38;i++)B(i,-46-R(37*sqrt(1-(i/38)**2)),1,3,honey)
  Rm(-39,-49,78,6,brass,peach)
 },
 ()=>{recordDisk(18,-41,39,pink);paperAt(-52,-42,73,33,cream)
  for(let i=0;i<59;i++){let h=R(abs(sin(i*.3)*sin(i*3.5))*12)+1;B(i-46,-25-h,1,2*h,blue)}
 },
 ()=>{Rm(-37,-19,76,18,wood,brass);bird(3,-19,sky,1,2);for(let i=0;i<3;i++)S(cream,34,-51+i*6,38,-52+i*6,45,-52+i*6,51,-54+i*6)},
 ()=>{Rm(-48,-77,91,77,red,peach);paperAt(-42,-73,79,67,wax);print(-42,-68,74,'联系人',red);lines(-37,-51,65,5,ink);print(-29,-24,49,'南市',blue);pencil(54,-68,34,-12)},
 ()=>{for(let i=0;i<4;i++){
  let a=-48+25*i,b=-66+R(sin(i*5)*8)
  S(sun,a+4,b+7,a+7,b-9,a+12,b-8,a+16,b+7)
  Rm(a,b,22,53,[lac,blue,wood,red][i],peach);O(a+11,b+8,2,2,ink)
  for(let j=0;j<4;j++)B(a+5,b+17+j*6,ri(4,11),2,cream)
 }},
 ()=>{Rm(-43,-82,86,82,wood,brass);for(let i=0;i<9;i++){
  let a=-39+i%3*26,b=-77+floor(i/3)*24
  Rm(a,b,26,24,i===5?brass:clay,paper,1)
  B(a+5,b+5,15,8,cream);B(a+7,b+9,12,1,wood);O(a+12,b+17,4,3,ink);O(a+12,b+16,3,2,honey);D(a+11,b+15,peach)
 }B(12,-27,25,22,black);Rm(17,-21,27,23,clay,peach);B(20,-18,20,9,cream);O(30,-5,4,3,peach)},
 ()=>{Rm(-51,-34,64,36,clay,peach);B(-47,-31,57,5,brass);B(-39,-21,20,9,paper);lines(-37,-18,16,2,ink,3);shoes(-20,-31,sky);shoes(19,0,red);S(peach,-18,-19,-13,-14,-21,-3,-30,-5)},
 ()=>{Rm(-47,-80,94,80,deep,sky);print(-44,-73,88,'退潮',wax);for(let j=0;j<3;j++){let b=-54+j*16;B(-36,b,72,1,lilac);mark(-28,b+6,['06:31','12:43','18:56'][j],peach);B(14,b+7,16,3,sky)}},
 ()=>{for(let j=-1;j<=1;j++)icePop(j*31,-5+R(sin(j*2)*5),[sky,lemon,pink][j+1])},
 ()=>{ticket(-50,-31,cream,'00');O(-8,-54,29,29,black);O(-8,-54,27,27,brass);O(-8,-54,24,24,cream);O(-8,-54,22,22,blue);O(-7,-54,18,19,sky);S(wax,-24,-51,-23,-63,-16,-69,-7,-71);S(wax,-26,-50,-25,-64,-16,-71);for(let j=0;j<10;j++)L(8+j,-35,36+j,-5,[ink,wood,peach,brass,wood,wood,wood,plum,ink,ink][j])},
 ()=>{paperAt(-36,-84,72,82,cream,3);print(-34,-78,66,'停电',ink);lines(-31,-61,59,8,wood);B(-33,-19,61,1,red);lines(-31,-15,59,4,lac,3)},
 ()=>{paperAt(-36,-79,73,78,wax,2);B(-36,-79,71,17,red);print(-35,-78,68,'十月',wax);for(let i=0;i<32;i++)mark(-31+i%7*9,-54+10*floor(i/7),String(i+1),i===31?red:ink);S(red,-9,-17,0,-17,0,-7,-9,-7,-9,-17);for(let j=0;j<6;j++)Rm(-30+j*10,-85,4,9,ash,lilac,1)},
 ()=>{Rm(-4,-72,10,72,blue,sky);Rm(-44,-10,88,11,deep,lilac);tag(-46,-69,'车库　等人',red,92);tag(-31,-44,'环线',blue,62)},
 ()=>{ticket(-48,-57,sky,'07');ticket(-7,-44,peach,'02');for(let j=0;j<3;j++){let a=21*j-21;for(let i=0;i<=j+1;i++){O(a,-5-i*5,13,5,ink);O(a,-6-i*5,12,4,brass);O(a,-7-i*5,11,3,sun);B(a-2,-8-i*5,4,2,wood)}}},
 ()=>{for(let a of [-30,30])Rm(a-3,-58,7,58,ash,brass)
  F(black,-35,-74,34,-74,54,-34,-54,-34);F(blue,-34,-72,33,-72,51,-37,-51,-37)
  for(let i=-3;i<=3;i++)L(i*9,-71,i*14,-37,sky);B(-49,-38,99,3,deep);tag(-37,-34,'桥　头',blue,75)
 },
 ()=>{Rm(-27,-13,54,13,wood,peach);O(0,-38,26,28,ink);O(0,-38,23,25,honey);O(0,-38,19,23,sun);O(0,-40,10,15,wax);S(ink,-17,-57,-16,-73,-9,-83,9,-83,16,-73,17,-57)
  Rm(-23,-70,46,17,red,peach);for(let i of [-17,17])B(i,-60,2,52,darkCord)
  B(-21,-21,42,2,clay);bloomHere(0,-39,48,48,lemon,.61)
 },
 ()=>{O(-4,-45,44,44,ink);O(-4,-45,42,42,brass);O(-4,-45,39,39,cream);for(let a of [-17,9]){S(blue,a-5,-45,a-2,-52,a+3,-52,a+7,-45)}S(red,-28,-39,-18,-30,-6,-26,7,-29,18,-39);cotton(35,-1,red)},
 ()=>{nest(0,-2);for(let j=-1;j<=1;j+=2){O(j*9,-25,8,12,ink);O(j*9,-24,7,10,cream);O(j*9-2,-28,3,4,wax)}}
)
const giltGold=0xffc864,darkCord=0x622437
