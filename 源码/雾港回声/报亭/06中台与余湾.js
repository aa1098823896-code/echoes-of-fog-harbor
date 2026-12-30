function stool(a,b,c=wood){
 shadow(a,b,28)
 for(let k of [-21,21]){
  Rm(a+k-4,b-34,9,34,wood,clay,2)
  B(a+k-1,b-28,2,22,brass)
 }
 B(a-20,b-15,40,4,clay);B(a-22,b-15,44,1,brass)
 Rm(a-29,b-42,58,15,c,brass);B(a-26,b-40,51,4,mix(c,peach,.49))
}
function lantern(a,b,c=red){
 shadow(a,b,24)
 Rm(a-17,b-17,34,15,wood,brass)
 S(ink,a-18,b-50,a-16,b-71,a-8,b-79,a+9,b-79,a+16,b-71,a+18,b-52)
 O(a,b-36,22,26,ink);O(a,b-37,21,24,c);O(a,b-37,16,24,mix(c,orangeWood(c),.65));O(a,b-37,10,24,mix(peach,c,.35))
 Rm(a-17,b-64,34,8,wood,brass)
 for(let j=0;j<5;j++)B(a-17,b-50+j*7,34,1,lac)
 B(a-6,b-13,12,3,brass)
 bloomHere(a,b-36,38,35,sun,.4+.06*sin(t*3))
}
function candleShape(a,b,c=cream){
 O(a,b,10,3,black);O(a,b-2,9,3,c)
 B(a-10,b-58,21,56,ink);B(a-9,b-58,18,56,c)
 B(a-8,b-57,4,53,mix(c,wax,.59));B(a+5,b-56,4,54,mix(c,red,.34))
 O(a,b-57,9,3,peach);O(a,b-58,8,3,wax)
 O(a-5,b-53,3,10,cream);O(a+2,b-55,3,6,paper);B(a-1,b-64,2,9,ink)
 const k=R(3*sin(t*4+a))
 O(a,b-68,5,7,coral);F(coral,a-4,b-70,a+k,b-85,a+4,b-70)
 O(a,b-67,3,5,lemon);O(a,b-65,2,3,wax)
 bloomHere(a,b-70,30,27,0xfda440,.4+.05*sin(t*5))
}
function sticks(a,b,c=wood){
 for(let i=0;i<2;i++){L(a+i*6,b,a+21+i*8,b-67,ink);L(a+1+i*6,b,a+22+i*8,b-67,c);L(a+1+i*6,b-4,a+21+i*8,b-66,peach)}
}
art.push(
 ()=>{rackChair(-4,0,wood);tag(-29,-70,'后排',lac,49);paperAt(-16,-42,36,14);lines(-13,-37,25,2,ink,3)},
 ()=>{stool(-14,0,brass);Rm(26,-8,29,8,deep,sky);Rm(38,-58,6,54,blue,sky);L(41,-57,24,-68,ink);L(41,-58,24,-69,sky);Q(10,-79,22,22,8,ink);Q(12,-77,17,17,5,ash)
  for(let j=0;j<4;j++)B(15,-74+j*3,11,1,lilac)
 },
 ()=>{rackChair(0,-4,red);F(lac,-23,-56,-11,-72,0,-58,14,-72,25,-56,16,-42,0,-53,-14,-44)
  O(0,-55,11,11,coral);O(0,-55,8,8,red);print(-12,-62,24,'囍',cream);S(peach,-1,-45,-16,-24,-29,-17);S(honey,1,-44,9,-31,26,-15)
 },
 ()=>{slipIn(-33,-73);B(-24,-30,31,2,wood);mark(-22,-33,'32',red);shoes(1,0,blue)},
 ()=>{news(-38,-83);paperAt(-28,-61,47,56,wax);print(-27,-40,44,'喝茶',lac,3);cup(25,0,lilac);steam(19,-36,2)},
 ()=>{paperAt(-52,-73,104,72,wax,2);card(-48,-63,1);lines(18,-36,25,2,deep);pencil(49,-72,22,-31)},
 ()=>{rackChair(-8,0,wood);Rm(10,-36,37,32,red,peach);B(15,-24,26,15,cream)
  for(let j=-1;j<=1;j++){O(27+j*8,-19,4,4,j===0?blue:coral);D(27+j*8,-20,cream)}
 },
 ()=>{paperAt(-54,-78,106,76,wax)
  for(let j=0;j<6;j++)for(let i=0;i<8;i++){
   let a=-46+i*12,b=-69+j*10
   O(a,b,4,4,ink);B(a-2,b,5,3,peach);B(a-5,b+3,10,3,j%2?blue:deep)
   L(a+4,b+2,a+2,b-2,cream);D(a-1,b,ink)
  }
  B(-51,-9,99,4,cream)
 },
 ()=>{stool(-4,0);Rm(-10,-77,13,46,wood,brass);O(-3,-81,8,6,brass);O(-4,-82,6,4,peach);Q(-18,-67,29,22,9,honey)
  F(ink,-12,-65,-24,-40,18,-40,8,-65);F(honey,-11,-65,-21,-42,15,-42,7,-65);Rm(-25,-47,44,8,brass,peach);L(-11,-61,-17,-49,wax)
 },
 ()=>{cup(-4,0,sky)
  for(let i=0;i<6;i++)pencil(-15+i*4,-31,-38+i*14,-67-ri(0,11),i%2?red:blue)
  for(let j=0;j<4;j++){let a=36+j*4;O(a,-4,7,3,honey);O(a,-3,5,2,wood)}
 },
 ()=>{paperAt(-39,-81,71,78,cream,3);lines(-31,-71,54,3);B(-35,-52,57,1,wood);B(-36,-30,59,1,wood);lines(-31,-24,54,3)
  stampOn(21,-20,0,lac);coin(33,-13,15)
 },
 ()=>{leaflet(-32,-82,'分配',blue);B(-28,-56,54,33,paper)
  for(let i=0;i<2;i++){
   let a=-22+i*25;Rm(a,-52,19,22,cream,peach)
   S(red,a+3,-42,a+8,-37,a+17,-53);S(red,a+2,-43,a+8,-38,a+16,-53)
  }
  pencil(-45,-75,-32,-8)
 },
 ()=>{for(let j=0;j<3;j++){
  Rm(-49+j*12,-49+j*17,85,54-j*17,wood,brass)
  shoes(-21+j*18,-48+j*23,[blue,lilac,red][j],1)
 }},
 ()=>{Rm(-13,-81,27,82,blue,sky);for(let j=0;j<12;j++){let y=-74+j*6;B(-9,y,j%3?8:18,2,j%3?paper:red)}
  for(let i=0;i<8;i++){
   const b=-15+R(sin(t*1.8+i)*3)+i*2
   B(-46+i*3,b,81-i*3,2,i%3?blue:sky);B(-27+i*3,b,12,1,peach)
  }tag(9,-59,'潮',red,33)
 },
 ()=>{hat(-13,-6,honey);paperAt(2,-33,49,34,cream)
  for(let j=0;j<5;j++){const a=9+j*8,b=-22+5*(j%2);O(a,b,2,4,wood);O(a,b+5,1,2,wood)}
 },
 ()=>{post(-30,-56,78,46,cream)
  for(let i=0;i<19;i++){
   const u=-23+ri(-7,6),v=-64-ri(1,23)
   L(u,-28,u+ri(-9,7),v,ri(0,2)?ink:wood);L(u,-28,u+ri(-6,9),-4,umber)
  }B(-31,-34,18,8,red);S(coral,-30,-31,-39,-39,-44,-33,-26,-32,-34,-20,-44,-14)
 },
 ()=>{O(0,-3,34,7,ink);O(0,-6,31,6,peach);O(0,-7,24,4,brass);candleShape(0,-8,pink);B(-22,-53,44,21,wood);B(-21,-52,42,19,red);print(-19,-49,38,'小满',wax,2)},
 ()=>{O(-15,-4,36,5,cream);O(-14,-4,34,4,brass);bowl(14,-1,pink);F(cream,-12,-32,-6,-24,-5,-11,0,-7,5,-12,3,-26,9,-31);O(6,-12,4,7,paper);B(-13,-31,47,4,wax);O(-8,-27,3,8,cream)},
 ()=>{leaflet(-43,-85,'菜单',lac);B(-40,-33,57,22,paper);print(-40,-28,57,'想吃啥',red)
  pencil(48,-77,32,-5);bowl(29,0,blue,1)
 },
 ()=>{bowl(-15,-17,red);bowl(2,1,blue);sticks(-16,-26);sticks(21,-6,red)},
 ()=>{slipIn(-44,-82,60,76);print(-43,-41,57,'少许',blue);O(6,-12,40,12,ink);O(6,-13,39,10,sky);O(6,-14,34,8,cream)
  for(let j=0;j<40;j++){let a=ri(-20,29),b=ri(-18,-11);O(a,b,3,2,deep);O(a,b,2,1,j%2?lemon:0x74a043)}
  L(22,-23,52,-57,blue);L(21,-22,50,-55,0x648343)
 },
 ()=>{rackChair(-7,0,wood);B(-31,-38,46,9,peach);Rm(-30,-60,49,26,brass,cream);B(-27,-57,43,15,lemon);B(-10,-60,6,25,red)
  for(let i=0;i<19;i++)B(ri(-26,11),ri(-55,-44),3,1,clay)
  L(-7,-60,-14,-67,red);L(-12,-66,2,-59,coral);steam(-19,-63,3)
 },
 ()=>{lantern(-26,-1,red);lantern(26,-1,honey);B(-49,-34,99,2,lac);B(-50,-34,99,1,peach)},
 ()=>{leaflet(-30,-80,'验收',red);B(-26,-40,53,27,cream);print(-26,-34,53,'刚好',lac,2);S(red,-56,-59,-43,-79,-32,-72,-39,-33,-50,-9,-20,-5)
  S(blue,51,-69,37,-73,40,-30,49,-15,36,-7,15,-5);Rm(-24,-10,20,9,red,peach);Rm(5,-10,20,9,blue,sky);B(-4,-8,4,4,brass);B(1,-8,4,4,brass)
 }
)
if(art.length!==144)throw Error('报亭物件未齐')
