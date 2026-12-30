function planes(q){
 const {i,r,z,mark,age,jaw,long,round,female,skin,lit,mid,deep,sh,hi,top,blush,lip,cold,P,F,O,L,A,B}=q
 const h=jaw==='阔'||jaw==='方',cut=jaw==='凿'||jaw==='削'
 const cx=-4+(i%3),chin=h?8:jaw==='梨'||round?6:cut?4:5
 const a=-r+(h?2:cut?5:long?3:2),b=r-(cut?5:round?3:4),u=z-(h?5:cut?10:8),v=z-(h?6:cut?12:10)
 const contour=[-r+1,-6,-r+4,-15,-5,-21,6,-19,r-1,-11,r,2,b,v,cx+chin+3,z-2,cx+chin,z,cx-chin+1,z,cx-chin-2,z-2,a,u,-r,7]
 F(night,...contour)
 F(deep,-r+1,-6,-r+5,-15,-5,-21,6,-19,r-1,-11,r-1,2,b,v-1,cx+chin+3,z-3,cx+chin,z-1,cx-chin+1,z-1,cx-chin-1,z-3,a+1,u,-r+1,7)
 F(sh,-r+1,-7,-r+6,-16,-2,-19,r-4,-12,r-2,4,b-1,v-1,cx+chin+2,z-4,cx+chin-2,z-1,cx-chin+2,z-1,cx-chin-1,z-3,a+1,u-1,-r+1,7)
 F(mid,-r+1,-8,-r+6,-15,1,-18,10,-11,11,4,7,11,cx+chin,z-3,cx+2,z-1,cx-chin+2,z-1,cx-chin,z-3,a+1,u-1,-r+1,6)
 const edge=round?10:long?6:8
 F(skin,-r+1,-6,-r+4,-13,-2,-17,edge,-13,edge-2,-5,edge+1,-2,edge,5,edge-4,8,4,13,3,z-5,cx+3,z-2,cx-3,z-2,cx-chin+1,z-4,a+2,u-1,-r+1,6)
 F(lit,-r+1,-5,-r+4,-13,-8,-14,2,-15,-3,-8,-7,-7,-11,-5)
 A(hi,-r+1,-7,-r+3,-11,-r+8,-14)
 F(lit,-r+1,1,-r+4,3,-r+3,6,-r+5,10,-r+3,10,-r+1,7)
 if(round)F(mid,9,2,r-4,1,10,11,6,13,4,9)
 else F(sh,9,5,r-3,1,9,9,8,13,4,14)
 const u1=r-1,v1=age===3?3:1+(i*3)%2
 O(u1,v1,4,6,night);O(u1,v1,4,5,deep);O(u1,v1,3,5,mid)
 B(u1-1,v1-4,3,1,lit);P(u1+2,v1-3,lit)
 A(deep,u1-2,v1,u1,v1-2,u1+2,v1-2,u1,v1+2,u1+1,v1+2)
 L(u1,v1+4,u1+1,v1+4,skin);P(u1+3,v1,cold)
 if(!female&&(jaw==='凿'||[6,8,12,15,22,24,28,31,34,40,43,46,49,51,54].includes(i))){
  const stubble=mix(deep,cold,.31)
  for(let j=0;j<17;j++){
   let u=ri(3,12),v=ri(8,z)
   if(u<b-1&&v<z-2-(u-cx-chin)*.92&&(u>7||v>z-6)&&rng()<.75)P(u,v,stubble)
  }
 }
 if(age>1){
  A(mid,-10,-10,-5,-9,2,-10)
  A(mid,-9,-8,-2,-7,3,-8)
  if(age===3){
   A(sh,-11,-9,-8,-9,-6,-8)
   F(mid,-7,9,-10,12,-11,15,-9,13)
   A(sh,0,8,3,11,4,15);L(4,12,5,14,lit)
   A(deep,9,10,7,15,6,15)
   P(-8,15,mid);P(-7,16,lit)
  }else if(long||!female)A(mid,1,8,4,12,4,14)
 }
 if([0,2,3,5,7,9,10,14,16,18,20,21,23,29,30,32,35,39,41,45,46,50,52,56,57].includes(i)){
  F(mix(blush,skin,.43),1,4,7,3,8,5,4,7,0,6)
  L(5,5,8,4,blush);L(-r+2,5,-r+6,6,blush)
  B(3,4,3,1,lit);P(-r+3,4,hi)
 }
 if(mark==='点'||i===29){
  for(const [a,b] of [[-12,5],[-10,6],[-8,5],[1,5],[4,7],[7,5],[2,6],[3,4]])P(a,b,i===18?lip:sh)
 }
 if(mark==='痣'||i===20)B(i===5?-10:6,i===32?8:7,1,i===5?1:2,top)
 if(mark==='疤'){
  A(hi,4,-10,7,-4,5,1,9,6,9,9);A(deep,5,-10,8,-4,6,1,10,6,10,9)
 }
 if(i===42)A(sh,-14,-4,-13,0,-13,5)
 if([0,5,10,14,16,20,21,23,32,39,46,47,50,56].includes(i)){
  const e=i===5?0x9da8b2:0xffb34b
  O(r-1,v1+5,2,2,top);O(r-1,v1+5,1,1,e);P(r-2,v1+5,milk)
  if(i===5){P(r-1,v1+6,night);P(r,v1+5,night)}
  if([14,20,21,39,46].includes(i)){
   L(r-1,v1+6,r-1,v1+10,lemon);O(r-1,v1+11,1,2,i===21?0xfb3b32:e);P(r-1,v1+10,milk)
  }
 }
}
function bridge(q){
 const {i,age,jaw,mark,female,long,r,lit,skin,sh,mid,deep,hi,lip,top,blush,F,P,A,B,L}=q
 const broad=jaw==='阔'||jaw==='方',down=long||age>1||i===21?8:7
 const nose=-5-(long?2:female?0:i%3?1:0)
 F(lit,-5,-4,-3,0,-3,down-2,nose,down-1,nose+2,down-4)
 A(mid,-5,-3,-5,2,nose-1,down-2,nose,down-1)
 F(mid,-3,1,-1,down-2,0,down,-4,down+1,nose,down,-3,down-2)
 B(nose,down-2,2,1,hi);P(nose+1,down-3,lit)
 if(age>1||broad)P(nose,down-1,blush)
 if(!female)A(sh,-3,-2,-2,1,-2,down-3,0,down-2)
 L(nose-1,down-1,nose+1,down,deep);L(-3,down,-1,down-1,deep)
 if(broad)L(-2,down,0,down,deep)
 P(-4,down,sh);P(-3,down+2,mid)
 if(i===20||i===21){P(-5,down-4,milk);L(-5,1,-5,down-5,hi)}
}
