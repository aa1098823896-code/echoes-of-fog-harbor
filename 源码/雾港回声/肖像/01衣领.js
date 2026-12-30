// 领口落在下颌后。袖山、衣襟、铜扣、背带、臂章和套袖按各人衣料收笔。
function jacket(q){
 const {i,r,z,neck:n,collar:k,coat:a,coatL:l,coatS:s,coatD:h,coatR:b,trim:c,trimH:t,trimS:v,skin,mid,sh,deep,lit,age,P,F,O,L,A,B}=q
 const top=z+1,shldr=top+7,w=17+n
 F(night,-42,44,-w-5,shldr+2,-w-2,shldr,-n-4,top-1,1,z-2,n+6,top-2,w,shldr-1,w+5,shldr+2,42,44)
 F(h,-40,43,-w-4,shldr+3,-w-2,shldr+1,-n-4,top,0,z,n+5,top-1,w,shldr,w+4,shldr+3,39,44)
 F(a,-38,43,-w-3,shldr+3,-w+1,shldr,-n-4,top,6,top,n+10,top+2,w-6,shldr+7,w-3,44)
 F(l,-36,42,-w-3,shldr+3,-w+1,shldr,-n-4,top,-n+2,top+3,-w+7,shldr+1,-w-3,shldr+5)
 A(lemon,-w-3,shldr+3,-w+4,shldr-1,-n-6,top+1)
 F(s,n,top-2,w,shldr,w+2,shldr+4,w+6,43,w-10,43,w-15,shldr+3)
 A(b,n+6,top-1,w,shldr,w+4,shldr+3,w+8,shldr+10)
 A(h,w,shldr+3,w-4,shldr+7,w-5,43)
 A(l,-w-1,shldr+4,-w+3,shldr+8,-w+5,43)
 A(s,-w+1,shldr+4,-w+4,shldr+7,-w+6,43)
 F(deep,-n-1,11,n,9,n+4,top+3,0,top+12,-n-2,top+4)
 F(sh,-n,16,n,13,n+2,top+5,-2,top+11,-n-1,top+3)
 F(mid,-n+1,18,-4,z+2,n-1,z-2,n+1,top+3,-1,z+8,-n,z+4)
 F(skin,-n+1,20,-4,z+3,5,z+1,0,z+6,-4,z+7,-n,top+4)
 if(age>1)A(sh,-n+2,top+2,-4,top+5,2,top+1)
 const y=top+2
 if(['翻','扣','领','船','章','天','坎','带','挂'].includes(k)){
  const shirt={'扣':a,'天':milk,'翻':t,'挂':0xf2c48b,'带':t}[k]||0xf9deb0,selvedge=mix(shirt,h,.34)
  F(selvedge,-n-2,y-1,-2,y+6,n+2,y-2,-1,46)
  F(shirt,-n-1,y-1,-2,y+6,n+1,y,-1,43)
  A(selvedge,-1,y+6,-1,y+18)
  if(k==='领'||k==='章'){
   F(v,-6,y+5,-2,y+3,3,y+5,0,y+9,3,43,-4,43,-3,y+9)
   F(c,-5,y+5,2,y+5,-2,y+8)
   A(c,-1,y+10,1,y+16,-3,y+17);P(-2,y+5,t)
  }else{
   for(let j=0;j<2;j++){
    O(0,y+8+6*j,1,1,selvedge);P(0,y+8+6*j,milk)
   }
  }
  F(h,-n-5,y-1,-n,y-4,-2,y+5,-n+1,y+11)
  F(mix(shirt,a,.28),-n-4,y-1,-n,y-4,-3,y+5,-n+1,y+9)
  A(milk,-n-3,y,-n+1,y+8,-4,y+5)
  F(h,n+3,y-4,n+7,y,6,y+12,-1,y+6)
  F(selvedge,n+3,y-4,n+6,y,6,y+10,0,y+6)
  F(shirt,n+2,y-4,n+4,y-1,5,y+9,0,y+6)
  L(1,y+5,n+2,y-4,milk)
  if(k==='领'||k==='坎'||k==='章'||k==='船'){
   F(s,-n-6,y,-n-2,y-2,-3,42,-10,43,-n-7,y+8,-n-4,y+6)
   F(a,-n-7,y-1,-n-2,y-3,-3,42,-10,43,-n-5,y+8,-n-3,y+6)
   A(l,-n-7,y,-n-2,y-3,-4,y+13)
   F(h,n+2,y-4,n+10,y+3,n+6,y+6,n+9,y+9,4,43,0,43)
   F(a,n+2,y-4,n+8,y+2,n+4,y+6,n+7,y+9,3,43,1,43)
   L(1,42,n+1,y-3,l)
  }
 }
 if(k==='布'||k==='围'||k==='挂'){
  const u=i===55?0xf8e3ac:c,m=mix(u,h,.49),e=mix(u,milk,.56)
  for(let a of [-18,15]){
   const j=a<0?4:-4
   F(h,a,y+2,a+4,y,a+j+4,42,a+j,43)
   F(u,a+1,y+2,a+3,y+1,a+j+3,43,a+j+1,42)
   L(a+1,y+3,a+j+1,40,e)
  }
  const v=k==='挂'?y+12:k==='布'?y+7:y+5
  F(h,-16,v-1,-5,v+1,16,v-2,18,43,-18,43)
  F(m,-15,v,-5,v+2,15,v-1,17,43,-17,43)
  F(u,-15,v,-5,v+2,9,v,11,43,-17,43)
  A(e,-15,v,-5,v+2,15,v-1)
  if(k==='挂')O(-12,v+3,1,1,h)
  if(i===9||i===27)for(let j=0;j<8;j++)L(-14+j*4,v+3,-15+j*4,44,mix(u,m,.32))
  for(let a of [-13,13]){O(a,v+1,1,1,h);P(a,v,e)}
 }else if(k==='旗'||k==='戏'||k==='绣'){
  F(h,-n-4,y-3,-3,y+2,n+5,y-5,n+6,y+2,-8,y+10,-12,y+5)
  F(c,-n-3,y-3,-3,y+3,n+4,y-5,n+4,y,-7,y+9,-11,y+4)
  A(t,-n-3,y-3,-4,y+3,n+4,y-5)
  F(v,n+5,y-4,n+7,y,n-1,y+8,n-3,43,1,43,4,y+9)
  A(c,n+6,y,n-1,y+10,n-3,43)
  for(let j=0;j<2;j++){
   let xx=n+1-j*2,yy=y+6+j*6
   L(xx-4,yy,xx+3,yy,v);O(xx,yy,1,1,t);P(xx-1,yy,milk)
  }
  if(k!=='旗'){
   for(let j=0;j<3;j++){
    const xx=-21+j*4,yy=y+7+j*3
    pathRosette(q,xx,yy,c,t,v)
    L(xx,yy+1,xx+3,yy+4,l)
   }
  }
 }else if(k==='暖'||k==='披'){
  F(h,-n-5,y-3,-4,y+1,n+4,y-5,n+9,y+4,2,y+13,-n-7,y+7)
  F(v,-n-5,y-4,-4,y+2,n+4,y-5,n+8,y+3,n,y+8,8,43,-7,43,-10,y+10,-n-6,y+7)
  F(c,-n-5,y-4,-4,y+2,n+4,y-5,n+1,y,2,y+6,-9,y+10,-n-5,y+5)
  A(t,-n-4,y-3,-4,y+3,3,y+1,n+3,y-4)
  A(t,-n-4,y+2,-6,y+6,-2,y+6)
  A(c,n+5,y,n,y+4,2,y+8,-7,y+10)
  if(k==='暖')for(let j=0;j<4;j++){L(-11+j*2,y+11,-9+j*2,y+18,j%2?t:c)}
  else F(c,1,y+8,-5,y+7,1,43,8,43)
 }else if(k==='带'||k==='船'){
  F(h,-21,y+4,-13,y,18,43,3,44)
  F(v,-20,y+4,-13,y+1,16,43,5,44)
  F(c,-19,y+4,-14,y+1,11,43,5,43)
  L(-15,y+2,11,42,t)
  L(-17,y+4,6,42,v)
  O(-10,y+6,2,2,h);O(-11,y+5,1,1,t)
 }
 if(k==='天'||k==='扣'){
  B(9,36,9,5,s);B(9,35,9,5,milk);B(10,36,4,1,c);B(10,38,7,1,v)
 }
 if(k==='章'||i===2||i===28){
  F(h,n+7,y+1,w-1,shldr-1,w+2,shldr+2,n+7,y+4)
  L(n+7,y+1,w+1,shldr+1,c);O(n+7,y+2,1,1,t)
  B(11,36,8,4,h);B(11,35,7,2,c);P(12,35,lemon)
 }
 if(i===3||i===4||i===7||i===23||i===41||i===53){
  const col=i===23?0x6595af:i===3?0xc23243:0xe29541
  L(10,31,13,40,h);L(11,31,14,40,col);B(10,31,2,2,lemon);L(14,34,16,40,h)
  B(9,38,10,5,s);B(9,38,9,1,l)
 }
}
function pathRosette({P,B},x,y,c,t,v){
 B(x-2,y,5,1,v);B(x,y-2,1,5,c);B(x-1,y-1,3,3,c);P(x,y,t);P(x-1,y-2,t)
}
