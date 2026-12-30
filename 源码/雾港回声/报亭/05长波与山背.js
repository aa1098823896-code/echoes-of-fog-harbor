function radio(a,b,c=red){
 shadow(a,b,48)
 L(a+32,b-46,a-27,b-85,ink);L(a+33,b-46,a-26,b-85,lilac);O(a-26,b-85,2,2,peach)
 Rm(a-46,b-55,92,54,c,peach,7);Rm(a-42,b-50,82,17,ink,honey)
 B(a-38,b-46,74,9,peach)
 for(let i=-34;i<34;i+=3)B(a+i,b-46,1,i%2?3:5,wood)
 B(a+13,b-46,2,9,red)
 for(let i=0;i<6;i++)B(a-38,b-29+i*4,46,2,night)
 for(let i of [18,34]){O(a+i,b-17,7,8,ink);O(a+i,b-18,5,6,brass);B(a+i,b-23,1,6,cream)}
}
function home(a,b,coat=peach,no=0){
 shadow(a,b,39)
 Rm(a-29,b-48,60,48,coat,cream)
 F(black,a-37,b-42,a-4,b-73,a+5,b-73,a+39,b-42)
 F(red,a-32,b-45,a-2,b-71,a+2,b-71,a+34,b-45)
 F(wood,a+1,b-69,a+1,b-46,a+32,b-46)
 B(a+13,b-66,8,17,wood);B(a+11,b-67,12,4,ink);B(a+11,b-67,12,1,cream)
 for(let i=0;i<4;i++)B(a+R(3*sin(t+i))+16,b-71-i*4,i+2,2,paper)
 Rm(a-9,b-32,19,32,wood,brass);B(a-4,b-27,9,10,deep);O(a+5,b-12,1,1,peach)
 for(let j of [-1,1]){
  let u=a+j*18
  Rm(u-6,b-35,13,18,blue,sky);B(u-5,b-28,10,1,ink);B(u,b-33,1,13,ink)
 }
 if(no)mark(a-4,b-26,'07',wax)
}
function narcissus(a,b,fl=true){
 for(let j=-2;j<3;j++){
  const k=R(j*13+2*sin(t+j)),d=a+k,h=b-74+R(9*cos(j*4))
  F(j%2?blue:deep,a-2,b-20,d,h,a+j*6,b-22)
  L(a+j*5,b-30,d,h,sky)
  if(!fl&&j%2)continue
  for(let n=0;n<6;n++)O(d+R(6*sin(n*PI/3)),h+R(6*cos(n*PI/3)),4,4,fl?cream:pink)
  O(d,h,4,4,red);O(d+1,h-1,3,3,sun)
 }
 shadow(a,b,30)
 Rm(a-23,b-31,46,31,blue,sky,7);O(a,b-29,26,8,ink);O(a,b-29,24,6,paper)
 for(let j=-1;j<2;j++){O(a+12*j,b-31,7,7,brass);O(a+12*j,b-32,6,6,cream)}
 B(a-17,b-17,33,1,sky);B(a-17,b-15,24,1,cream);B(a-17,b-13,7,1,lilac)
}
function spoon(a,b,dir=1,c=sky){
 L(a,b,a+dir*23,b-47,black);L(a+1,b,a+dir*23+1,b-47,c);L(a+2,b,a+dir*23+2,b-47,lilac)
 O(a+1,b-3,6,10,black);O(a,b-3,5,9,c);O(a+1,b-3,3,6,mix(c,ink,.23))
 B(a-3,b-9,1,7,cream)
}
function blanket(a,b,c=red){
 shadow(a,b,49)
 for(let i=0;i<3;i++){
  let q=i===1?paper:c,u=a-42+ri(-3,2),v=b-17-i*16
  Rm(u,v,86,19,q,orangeWood(q),7)
  for(let j=0;j<7;j++)B(u+8+j*11,v+4,4,12,mix(q,ink,.26))
  B(u+3,v+7,78,2,mix(q,ink,.27))
  B(u+4,v+14,77,1,mix(q,black,.36))
  O(u+6,v+9,4,6,mix(q,ink,.61));B(u+5,v+9,6,1,q)
 }
}
art.push(
 ()=>{radio(-4,-2,lac);F(lemon,18,-88,38,-88,28,-76,39,-76,18,-57,22,-71,13,-71);bloomHere(27,-79,22,16,sun,.21+.1*sin(2.7*t))},
 ()=>{post(-49,-71,66,43,wax,true);cup(-16,-1,cream);bottle(34,0,63);B(18,-41,32,20,paper);print(21,-38,26,'醋',wood)},
 ()=>{paperAt(-35,-83,70,78,wax,5);B(-32,-45,63,1,paper);B(-31,-44,60,1,cream);F(paper,18,-6,34,-19,34,-5);L(19,-6,34,-19,brass);pencil(-56,-17,-8,0)},
 ()=>{Rm(-49,-73,98,73,deep,sky,4)
  for(let i=0;i<7;i++){
   const x=i%4*22-42,y=-62+31*floor(i/4)
   S(cream,x,y+21,x,y,x+15,y,x+15,y+21,x,y+21);O(x+10,y+13,1,1,peach);D(x+7,y+5,pink)
  }L(28,-9,43,-21,paper);L(29,-8,44,-20,wax)
 },
 ()=>home(0,-2,paper,1),
 ()=>{Rm(-46,-73,92,64,blue,sky);for(let i=-37;i<=38;i+=9)B(i,-67,3,51,deep);nest(0,0);bird(2,-14,cream);post(-19,-23,41,23,cream)},
 ()=>{Rm(-53,-67,84,55,ink,clay)
  for(let a=0;a<8;a++)B(-49+a*10,-65,1,50,ash)
  for(let a=0;a<6;a++)B(-51,-63+a*9,80,1,ash)
  B(-53,-67,88,4,cream);B(-53,-64,4,54,cream);B(30,-64,4,54,cream)
  shadow(26,0,28);O(26,-25,25,25,black);O(26,-26,24,23,cream)
  for(let i=0;i<5;i++){
   const u=26+R(sin(i*TAU/5)*19),v=-26+R(cos(i*TAU/5)*19)
   L(26,-26,u,v,ink);O(u,v,5,5,ink)
  }F(ink,17,-29,26,-36,35,-29,32,-18,20,-18)
 },
 ()=>{B(-6,-69,4,42,lac);S(red,-53,-72,-35,-77,-5,-66,30,-70,45,-84);B(-7,-65,4,34,coral);O(-12,-24,21,21,ink);O(-12,-25,19,19,blue);O(-12,-28,16,15,sky);O(-12,-26,11,11,deep);Rm(2,-32,44,14,blue,peach);B(15,-32,8,6,ink);L(-45,-15,-25,0,red);L(-41,-17,-26,-3,coral)},
 ()=>{bowl(-15,-5,blue,3);bowl(22,2,red,3);spoon(-10,-23,-1);spoon(20,-25,1);spoon(-28,-9,1)},
 ()=>{bag(0,-1,cream);tag(-47,-35,'白米',lac);for(let j=0;j<17;j++)B(ri(21,51),ri(-5,1),3,1,cream)},
 ()=>{rotary(-7,-3,blue);paperAt(4,-39,44,32,wax);lines(7,-34,33,2);mark(9,-19,'19:24',red)},
 ()=>{narcissus(0,-1);for(let i=0;i<3;i++)L(12,-21+i*4,20,-21+i*4,cream)},
 ()=>{bottle(16,-5,78);B(-23,-69,41,6,brass);B(-25,-71,42,2,peach);B(-28,-68,7,17,brass);O(-24,-47+R(mod(17*t,31)),2,3,sky);O(-25,-6,17,5,ink);O(-25,-8,16,4,sky);B(-35,-9,11,1,wax);L(-20,-67,-24,-59,cream)},
 ()=>{bellClock(-7,0,35,2,0,blue);paperAt(-5,-32,56,30,paper);mark(1,-20,'14 - 15',ink);L(0,-12,43,-12,red)},
 ()=>{blanket(0,0,blue);B(-45,-50,86,4,ink);S(peach,-39,-56,-51,-69,-34,-78,13,-68,42,-73,53,-62);F(sun,3,-78,13,-78,7,-70,15,-70,0,-58,6,-68,-2,-68)},
 ()=>{for(let i=0;i<3;i++){const a=-45+i*19,b=-64-i*8;paperAt(a,b,46,62,wax);lines(a+5,b+6,34,3,wood,3)}
  F(ink,-51,-48,52,-48,47,-1,-45,-1);F(brass,-49,-46,50,-46,45,-4,-43,-4)
  Rm(-31,-37,61,26,paper,cream);print(-31,-31,60,'到家了',red)
 },
 ()=>{Rm(-41,-79,82,78,wood,peach);for(let i=0;i<8;i++){let v=-70+i*8;B(-24,v,ri(11,46),1,brass);B(-31,v,6,1,hotWhite)}
  B(22,-76,2,69,cream);B(23,-73,2,66,brass);L(-37,-24,23,-45,ink);L(-37,-23,23,-44,sky);O(-37,-24,6,7,black);O(-38,-25,5,5,lilac);D(-39,-26,wax)
 },
 ()=>{Rm(-35,-25,70,26,brass,peach);B(-31,-25,61,8,cream);for(let i=0;i<3;i++)spoon(-23+i*19,-31,1,i===1?coral:sky);steam(-19,-44,5)},
 ()=>{rotary(-10,-1,night);Rm(20,-23,38,22,blue,sky);print(21,-19,36,'听',wax);D(51,-17,red);B(32,-25,16,1,cream)},
 ()=>{for(let i=0;i<6;i++)paperAt(-50+2*i,-80+3*i,84,56,cream)
  S(blue,-24,-42,-1,-58,21,-43,21,-23,-24,-23,-24,-42)
  S(red,-9,-23,-9,-34,1,-34,1,-23)
  B(4,-58,6,11,wood);B(12,-61,5,18,blue);L(13,-62,18,-62,red);pencil(-43,-5,32,-8)
 },
 ()=>{paperAt(-43,-78,86,77,sky);S(cream,-27,-63,23,-63,31,-52,30,-45,-21,-45,-35,-33,-23,-27,22,-27,35,-14,-32,-14)
  for(let j=0;j<6;j++){let a=-26+j*9;O(a,-44,3,3,red);D(a,-44,wax)}mark(-25,-57,'01',deep);mark(24,-22,'06',deep)
 },
 ()=>{blanket(-3,1,lilac);tag(4,-64,'48',red,33);B(18,-47,3,8,wood);B(16,-45,6,1,clay)},
 ()=>{slipIn(-34,-84,68,83);for(let j=0;j<2;j++){let a=-48+18*j;Rm(-30,a,12,12,blue,sky,1);B(-28,a+2,7,7,cream);B(-14,a+4,36,2,ink)}
  S(red,-27,-40,-22,-38,-12,-51);pencil(49,-65,28,-12)
 },
 ()=>{narcissus(-9,-7,false);Rm(-39,-17,79,19,wood,peach);mark(-32,-11,'48',cream);for(let i=0;i<5;i++)O(-11+i*10,-8,3,3,ink);S(peach,7,-29,19,-22,34,-17,34,-11,19,-8);S(sun,10,-29,20,-24,37,-15,35,-12,46,-8)}
)
