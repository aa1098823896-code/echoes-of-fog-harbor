function mini(q,o){
 const {X:px,Y:py,L,big}=q,{shape:k,color:c,mount}=o.model
 const id=o.q?.id??(k==='封'?4:3)
 X=px(o.x);Y0=py(o.y);Q=o.q;T=ui.dim?1.7:q.m-(Q?.start||0)
 const u=L(5,3),w=u*2+1,h=L(8,5),g=pocketGlyphs[id]
 if(mount==='架'||mount==='前架'){b(-u,0,w,2,D);b(-u,0,w,1,WN)}
 else if(['脚','地','台','碟'].includes(mount))b(-u+1,0,w-2,1,K)
 if(g){
  for(let [i,j,col] of g[big?0:1])dot(i,j,col??c)
  // 让纸带、盖章、打孔灯、断掉的线在各个视野里保持同一件事。
  if(id===0){b(big?-4:-3,0,big?9:7,1,IC);for(let j of [-3,-1,0,3])dot(j,0,K)}
  if(id===14&&!ui.dim&&mod(T,2)>.4)dot(u,R(1+(mod(T,2)-.4)**2*L(7,4)),IC)
  if(id===13&&!ui.dim&&T<2&&sin(T*13)>.3){dot(0,-3,Y);dot(1,-3,IV)}
  if(id===42){b(-u,-h,3,3,SL);dot(1-u,-h+1,U)}
  if(id===89){for(let j=0;j<3;j++)dot(u-j*L(2,1),-1,J)}
  if(id===121){b(-u,-1,w,2,LE);b(1-u,-1,2,1,DB);dot(u-2,-1,U)}
  if(id===127){b(-u,-h+2,3,2,RD);dot(1-u,1-h,A)}
  if(id===172){const a=u-1;b(a-1,-4,3,1,J);b(a,-5,1,3,J);dot(a,-4,D)}
  if(id===78){b(-u,0,w-2,1,LE);dot(-u,-1,IV);b(u-1,-2,2,2,WN)}
  if(id===109&&(T>=1.8&&!ui.dim))e(0,-L(5,3),L(2,1),1,V)
  if(id===185)ribbon(A,1-u,-h+2,u-1,-h+2,u-1,-h+3)
  if(id===186){ribbon(BL,1-u,-2,u-1,-2,u-1,-4);dot(u-2,-3,(ui.dim||sin(T*3)>-.2)?IV:IC)}
 }else if(id===1){
  const v=L(9,6)
  b(-v,-h-2,2*v+1,h+4,D);b(1-v,-h-1,2*v-1,h+1,BZ)
  if(big){b(-7,-h-1,15,7,D);number(-6,-h,'018',LE,2)}
  else{b(-4,-h-1,9,3,K);b(-3,-h,3,1,WN);dot(2,-h,Y)}
  b(1-v,-3,2*v-1,2,K)
  for(let j=0;j<7;j++)dot((j-3)*L(2,1),-3,[0,2,3,6].includes(j)?A:SN)
  b(-u+1,0,2*u-1,1+R(L(4,2)*ramp(T,0,2)),PB)
 }else if(id===7){
  X=L(23,17);Y0=L(29,15);const r=L(9,6)
  q.dial(X,Y0,r,0xf9c387,21*60+40)
  if(big){b(-10,8,21,7,D);number(-9,9,'21:40',J)}
  else {b(-5,6,11,2,D);b(-4,6,3,1,J);dot(0,6,J);b(2,6,3,1,J)}
 }else if(id===23){
  let r=L(5,3);e(0,-r,r,r,D);e(0,-r,r-1,r-1,V);e(0,-r,r-2,r-2,K)
  e(0,-r,1,1,RO);dot(0,-r,J);l(u,-h,2,-3,SL);dot(-2,-r-1,IV)
 }else if(k==='钟'){
  let r=L(4,2)
  if(id===51){b(-u,-h,w,h,LE);b(1-u,-h+1,w-2,h-2,U)}
  if(id===154){for(let j of [-1,1])e(j*L(3,2),-2*r,L(2,1),1,RO)}
  let time=id===51?705:id===137?300:840
  q.dial(X-1,Y0-r,r,c,time)
  if(id!==51){b(u-1,-h+1,3,h-1,WN);dot(u,-2,RD);dot(u,-h+2,K)}
  else dot(-u,-h,WN)
 }else if(k==='带'){
  b(-u,1-h,w,h,D);b(1-u,2-h,w-2,h-2,c);b(1-u,2-h,w-2,L(3,2),Y)
  for(let i of [-1,1]){dot(i*(u-2),-L(4,2),K);if(big)dot(i*(u-2),-5,DB)}
  b(-1,-1,3,1,K)
  if(id===11){b(-1,-h+2,3,1,K);dot(u-1,-1,A)}
  if(id===39){b(-2,-h+2,u+1,1,J);dot(0,-h+2,RD)}
  if(id===128){b(-u,-1,u,1,RD);b(0,-2,u,1,BL)}
  if(id===136){for(let i of [-2,0,1])dot(i,-h+1,D)}
  if(id===139){b(1-u,-2,w-2,1,K);dot(1-u,-1,A)}
  if(id===162){b(1,-3,u-1,3,LE);dot(u-2,-2,A)}
 }else if(k==='封信'){
  if(id===46){shape(U,-u,2-h,0,-h-1,u,2-h);dot(0,-h,LE)}
  b(-u,2-h,w,h-1,K);b(1-u,3-h,w-2,h-3,c)
  ribbon(U,1-u,2-h,0,-2,u-1,2-h)
  if(id===26){b(1-u,-2,u-1,1,DB);dot(1-u,2-h,RD)}
  if(id===46)dot(0,-2,A)
  if(id===124){b(u-2,2-h,2,2,DB);dot(u-1,2-h,RD);dot(1-u,0,BL)}
 }else if(k==='照')tinyPhoto(id,big,u,h)
 else if(k==='碗'||k==='盆')tinyBowl(id,big,c,u)
 else tinyPaper(id,big,c,u,h)
}
function tinyPhoto(id,big,u,h){
 const w=2*u+1,v=big?-4:-2
 b(-u,-h,w,h+1,K);b(1-u,1-h,w-2,h-1,IV);b(1-u,1-h,w-2,h-2,id===25?SN:id===111?WN:DB)
 const heads=(...xs)=>xs.forEach((a,i)=>{if(big)b(a-1,v+1,3,2,[RD,BL,LIL][i]);dot(a,v-1,K);dot(a,v,WN)})
 if(id===15||id===17||id===75){
  const x=big?3:2
  heads(-x,0,x)
  if(id===15)b(x-1,v,2,1,Y)
  if(id===17){b(-1,v,3,1,J);dot(0,v+1,WN)}
  if(id===75){b(1-x,1-h,1,3,WN);dot(1-x,-h,IV)}
 }else if(id===25){
  const r=big?2:1
  b(-1,v-1,3,3,LE);b(0,v-1,1,3,DB);b(-1,v,3,1,DB);dot(-r,v,A);dot(r,v,A)
 }else if(id===28){heads(-1,1);b(1,v+1,2,1,Y);b(-1,v+1,1,1,K);dot(2,v-1,Y)}
 else if(id===82){heads(-u+2,0);dot(u-1,v-1,IV);dot(u-2,v,J)}
 else if(id===111){for(let j of [-1,1]){dot(j,v-1,RD);dot(2*j,v-1,DB);dot(j,v,DB);dot(j,v+1,RD)}}
 else if(id===152){heads(-1,1);ribbon(K,1-u,v,0,-h+1,u-1,v);dot(0,2-h,Y)}
 else if(id===159){heads(-2,1);b(u-1,v,1,3,V);dot(u-1,v+1,J)}
 else if(id===160){e(1-u+1,v,big?2:1,big?2:1,WN);dot(2-u,v,K);b(1,v-1,3,3,K);dot(2,v,U)}
 else if(id===181){b(-1,v,2,2,LE);dot(0,v-1,A);dot(u-2,1-h,Y)}
 else throw Error('小窗合影未登记 '+id)
}
function tinyBowl(id,big,c,u){
 function cup(x,r,col,liquid,stripe){
  let depth=big&&r>=4?3:2
  e(x,-depth,r,depth,D);e(x,-depth,r-1,depth-1,col)
  b(x+1-r,-depth-1,2*r-1,1,liquid)
  b(x+2-r,-depth+1,2*r-3,1,stripe);dot(x-1,-depth-1,IV)
 }
 if(id===182||id===184){let r=big?3:2;cup(-r,r,id===182?IV:J,LE,U);cup(r,r,id===182?RD:IV,Y,U);return}
 cup(0,u,c,id===44?DB:id===108?SN:WN,id===45?RD:id===44?SL:BL)
 if(id===35||id===45)l(1-u,-4,2-u,-2,K)
 if(id===35)dot(1,-2,RD)
 if(id===44)b(0,big?-4:-3,2,1,PB)
 if(id===76)b(-1,-2,3,1,LE)
 if(id===100)dot(0,-2,A)
 if(id===108){b(2-u,big?-4:-3,u,1,SH);dot(u-1,-3,IV)}
 if(id===140){b(-1,big?-6:-4,3,2,J);dot(u-1,-2,A)}
 if(id===143)l(0,-3,u,-6,PB)
 if(id===156){dot(0,-4,RD);dot(2,-3,A);dot(1,-3,PB)}
}
