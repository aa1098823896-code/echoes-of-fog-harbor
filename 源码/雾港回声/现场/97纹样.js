// 纸面上的折线、方格和落款按原件各自处理。上下顺序和左右位置沿用大窗。
function tinyPaper(id,big,c,u,h){
 const w=2*u+1,left=1-u,top=1-h
 b(-u,-h,w,h+1,K);b(left,top,w-2,h-1,c);b(left,top,w-3,1,mix(IV,c,.3))
 dot(u-1,-1,TA)
 const a=2-u,z=2-h
 function row(color=U,y=z,size=w-4){b(a,y,size,1,color)}
 function checked(j,n,kind=RD){b(j,n,big?2:1,big?2:1,kind);dot(j,n,kind)}
 function lines(color=U){row(color);if(big){row(color,-4,3);row(TA,-2,5)}}
 function columns(n=5,y=-4,col=U){for(let j=1;j<n;j++)b(left+floor(j*(w-2)/n),y,1,-y,col)}
 function zig(points,col=RD){
  if(big){for(let i=-3;i<4;i+=2){b(i,-6,1,5,TA);b(-3,i-3,7,1,TA)}}
  ribbon(col,...points)
 }
 if(id===31||id===180){
  const r=id===31
  b(left,top,w-2,1,r?RD:U)
  for(let i of [-1,1])dot((u-2)*i,-h,D)
  if(big){
   if(r){ribbon(DB,-3,-2,-3,-4,-1,-4,-1,-6,1,-6);b(1,-3,3,2,RD)}
   else{b(-4,-6,1,6,RD);number(-2,-6,'18',V,0);b(0,-2,2,1,RD)}
  }else if(r){dot(-1,-2,K);dot(1,-2,RD)}
  else{b(left,-3,1,3,RD);dot(1,-2,K)}
 }else if(id===33){lines();columns(3,-3,DB);checked(1,-3)}
 else if(id===34){row(DB);dot(0,-2,DB);b(left,-2,2,1,BL)}
 else if(id===40){for(let i=0;i<4;i++)b(a+i*(big?2:1),z,1+i%2,2,[RD,IV,G,DB][i]);if(big)row(V,-2)}
 else if(id===41){row(K);columns(4,-h+3,TA);dot(1,-2,RD);if(big)row(U,-3)}
 else if(id===43){row(RD);columns(4,-h+3,DB);if(big)for(let i of [-3,-1,1,3])b(i,-4,1,2,U)}
 else if(id===48)zig(big?[-3,-2,1,-2,1,-6,3,-6]:[-2,-1,1,-1,1,-3])
 else if(id===50){lines();checked(u-3,z);dot(u-1,-2,D);dot(u-3,-2,D)}
 else if(id===52||id===55||id===61){
  if(big){
   if(id===52)number(-3,-6,'35',RD)
   if(id===55){row(DB);b(0,-5,1,4,RD);ribbon(RD,-2,-4,0,-2,2,-4)}
   if(id===61){e(-2,-3,2,2,K);e(-2,-3,1,1,Y);dot(-2,-3,RD);number(1,-6,'5',RD)}
  }
  else{row(id===61?DB:RD);dot(id===55?0:-1,-2,V)}
  if(id!==61){b(id===55?left:u-2,-2,2,1,G);dot(left,-h,WN)}
 }else if(id===58){
  let d=big?2:1
  for(let i of [-d,d])for(let j of [-d,d]){b(i,j-floor(h/2),2,1,Y);dot(i,j-floor(h/2)+1,J)}
 }else if(id===60){
  lines(DB);b(u-2,-2,3,3,K);dot(-1,-2,RD)
 }else if(id===62){
  lines(DB);dot(left,-h,WN);b(u-2,-2,1,1,RD)
 }else if(id===66){b(0,top,1,h-1,RD);dot(-2,-2,DB);dot(1,-2,U);if(big){b(-3,-6,2,1,V);b(2,-6,2,1,V)}}
 else if(id===69){
  row(K);for(let j=-2;j<=2;j++)dot(j,-2,j%2?K:Y)
 }else if(id===70)zig(big?[3,-6,3,-3,1,-3]:[2,-4,2,-2,1,-2])
 else if(id===71)zig(big?[-3,-2,2,-2,2,-4]:[-2,-2,1,-2,1,-3])
 else if(id===72){zig(big?[-3,-4,-3,-2,-1,-2]:[-2,-3,-2,-1,0,-1]);b(-u,-h+1,1,h-1,U)}
 else if(id===73){lines();e(0,-2,big?2:1,1,RD);dot(-1,-3,RD);dot(1,-3,RD)}
 else if(id===79){lines();l(0,-1,u-2,z,IV);b(u-2,-2,1,1,DB)}
 else if(id===83||id===85){row(id===83?U:RD);for(let k=0;k<(id===83?3:5);k++)dot((big?2:1)*(k-(id===83?1:2)),-2,k%2?RD:DB)}
 else if(id===90){e(-1,z,big?2:1,1,RD);dot(u-2,-2,IV);b(0,-1,2,1,K)}
 else if(id===94){b(0,top,1,h-1,U);for(let j=z;j<-1;j+=2){b(left,j,u-2,1,DB);b(1,j,u-2,1,U)}dot(-1,-2,BL)}
 else if(id===95){const r=big?3:2;e(0,-r-1,r,r-1,G);e(0,-r-1,r-1,r-2,c);dot(-r,-2,U)}

 else if(id===97){let j=big?3:1;for(let i of [-j,j])for(let k of [z,-1])checked(i,k,K);dot(0,-floor(h/2),K)}
 else if(id===99){lines();b(-u,top,2,h-1,V);e(1,-2,1,1,BZ);dot(1,-3,K)}
 else if(id===103){row(J);b(0,top,1,h-1,IV);dot(-1,z+1,IV);b(1,-2,2,1,WN)}
 else if(id===104){columns(4,top,DB);b(left,-2,u-1,1,D);dot(1,-1,U)}
 else if(id===105){lines();if(big)number(-3,-6,'23',RD);else dot(1,-2,RD)}
 else if(id===112||id===114||id===116){
  const x=id===112?0:id===114?left:u-2
  if(big){columns(4,z,TA);row(U);row(TA,-3)}
  else row(id===116?DB:U)
  checked(x,-3);dot(x,-3,K)
 }else if(id===122){lines();for(let i=-2;i<=2;i++)dot(i,-2,i%2?U:DB)}
 else if(id===123){lines();checked(-1,top);checked(u-3,-2,U)}
 else if(id===126){lines();l(-1,z,2,-1,DB);l(1,z,-1,-1,DB);dot(left,-h,RD)}
 else if(id===129){l(left,-1,u-1,top,A);l(left,top,u-1,-1,J);dot(-1,-3,IV)}
 else if(id===130){lines();for(let i=-1;i<=1;i++)b(2*i,i?z:z+1,1,i?2:3,DB);dot(u-2,-2,RD)}
 else if(id>=131&&id<=133){
  for(let i=-u+2;i<=u-2;i+=2)b(i,top,1,h-1,TA)
  for(let i=top+1;i<0;i+=2)b(left,i,w-2,1,U)
  checked(id===132?u-2:left,id===133?-2:top,DB)
 }else if(id===141){lines(DB);ribbon(RD,-1,z,1,z,1,-2,0,-3)}
 else if(id===145){zig(big?[-3,-6,-3,-2,3,-2,3,-6]:[-2,-3,-2,-1,2,-1,2,-3]);dot(-u+2,z,DB);dot(u-2,z,DB)}
 else if(id===147){b(0,top,1,h-1,V);for(let j of [-1,0,1])b(j*(big?3:2),z,1,3,j?DB:RD)}
 else if(id===148){row(U);columns(3,-h+3,DB);if(big)row(TA,-3);checked(-1,-2)}
 else if(id===150){columns(5,top,TA);row(TA);b(left,-2,w-2,2,DB);dot(u-2,-h,TA)}
 else if(id===151){b(left,-h+2,w-2,1,J);b(-2,top,1,h-1,IC);b(2,top,1,h-1,IC);b(-1,-2,3,1,Y)}
 else if(id===153){
  for(let j=z;j<=-1;j+=2){row(DB,j,w-5);dot(left,j,RD);dot(u-1,j,RD)}
 }else if(id===157){lines(DB);checked(0,-2,G);dot(u-2,z,RD)}
 else if(id===161){for(let j=left;j<u;j+=2)dot(j,-h,K);row(D);row(BL,-2,w-3);if(big)row(U,-4)}
 else if(id===165){row(RD);row(RD,-3);for(let j=left;j<u;j+=2)b(j,-3,1,2,RD);dot(left,-h,WN)}
 else if(id===166){columns(5,z,TA);b(-1,-h-1,3,3,DB);dot(0,-h,Y);for(let j=-2;j<=2;j++)dot(j,-2,j%2?DB:RD)}
 else if(id===167||id===168){
  for(let j=-2;j<=2;j++){let i=(big?2:1)*j
   if(Boolean(j%2)===(id===167))b(i,z,1,h-3,id===167?DB:K)
   else dot(i,-2,id===167?BL:RD)
  }
  if(id===168)b(-2,top,5,1,RD)
 }else if(id===169){row(RD);if(big)number(-3,-5,'12',RD);else{dot(-1,-2,RD);dot(1,-2,RD)}}
 else if(id===170){lines(K);checked(1,-3);dot(left,-h,TA);b(0,-2,u-1,1,RD)}
 else if(id===171){row(RD);b(0,top,1,h-1,U);b(left,-2,u-1,1,DB);dot(u-2,-2,TA)}
 else if(id===173){columns(3,-h+3,V);b(-1,z,3,1,V);b(-1,-2,3,1,RD)}
 else if(id===175){lines(DB);b(left,-3,2,2,IV);dot(u-2,-2,RD)}
 else if(id===176){zig(big?[3,-6,0,-6,0,-4]:[2,-3,0,-3,0,-2]);dot(left,-3,BL)}
 else if(id===177){zig(big?[0,-5,-3,-5,-3,-2]:[0,-3,-2,-3,-2,-1]);b(-u,-h+2,1,h-4,IV)}
 else if(id===178){zig(big?[-3,-4,-1,-4,-1,-2]:[-2,-3,0,-3,0,-1]);dot(-1,-1,IV);b(0,-h,2,1,WN)}
 else if(id===187){zig(big?[-3,-6,2,-6]:[-2,-3,1,-3]);ribbon(DB,left,-2,left,-1,u-2,-1,u-2,-2);dot(-1,top,RD)}
 else if(id===188){lines();b(-1,-3,u,2,RD);b(0,-3,u-2,1,Y);dot(-u,top,TA)}
 else if(id===189){for(let i=z;i<=-1;i+=2)row(DB,i);e(u-2,-3,1,1,G);dot(u-2,-3,K)}
 else if(id===191){lines();b(-1,-3,u,1,DB);b(0,-2,u-1,1,RD);for(let j=left;j<u;j+=2)dot(j,-h,K)}
 else throw Error('小窗纸面未登记 '+id)
}
