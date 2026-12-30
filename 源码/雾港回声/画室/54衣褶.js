// 现场行头。以肩心为原点，身体前倾时扣眼和褶裥跟腰一起回到脚跟上方。
// 裙摆、护衣、衣袋按职业绘制。各处的斜线仍落在摄像机的实格上。
const smocks=new Map([
 [3,[0x29455b,10]],[4,[0x3a2d40,9]],[6,[0x824336,9]],[7,[0x643254,12]],
 [8,[0xd97728,11]],[9,[0xffe5ae,13]],[13,[0x664138,8]],
 [17,[0xe7765c,13]],[22,[0x683435,11]],[23,[0xdbb48e,12]],[24,[0x804534,11]],
 [27,[0xa0433b,11]],[29,[0x394667,8]],[34,[0x753347,7]],[37,[0xe6bd79,10]],
 [39,[0x854457,10]],[44,[0x673f47,8]],[45,[0xf5cb8e,13]],[46,[0xf8dfbb,11]],
 [55,[0xebe1c6,11]]
])
const apronsOpen=[3,7,13,17,24,37,39,44,45]
function costumeFor(a){
 if(a.i===4||a.i===5||a.post==='photo')return
 const id=a.i<4?a.i:a.i-2,f=passport.notes(id)
 const yaw=abs(glanceOf(a)),straight=a.turn||a.peek||a.lookAngle!=null
 const side=straight||a.walk?yaw:a.wire?1:2
 const freely=!a.wire&&!a.localLine&&!a.errand&&!a.habit
 const loose=!!(freely&&(a.walk||['still','look','watch','wait','enter','leave'].includes(a.post)))
 const opening=loose?1:freely?ramp(a.blend,.39,0):0
 return {id,f,yaw,side,loose,opening}
}
function tailored(a,cx,cy,py,w,costume){
 const {id:i,f,side:s}=costume,{collar:k,trim:t,trimS:ts,trimH:th,coat:c,coatS:b,coatD:h,coatL:l,coatR:cool}=f
 const height=py-cy,d=a.dir,D=s*2,rim=w-1,low=height-2,T=0xffe6b2,G=0xffbd52
 const X=(x,y)=>R(lerp(cx,a.x,sat((y-2)/max(1,height-2))))+d*x
 const B=(x,y,u,v,c)=>box(X(x,y)-(d<0?u-1:0),cy+y,u,v,c)
 const P=(x,y,c)=>p(X(x,y),cy+y,c)
 const L=(x,y,u,v,c)=>line(X(x,y),cy+y,X(u,v),cy+v,c)
 const A=(c,...ps)=>path(c,...ps.map((v,j)=>j%2?cy+v:X(v,ps[j+1])))
 const F=(c,...ps)=>poly(c,...ps.map((v,j)=>j%2?cy+v:X(v,ps[j+1])))
 const nat=profiles[a.i]?.cloth,skirt=nat==='裙'||i===21,apron=smocks.get(i)
 const long=!apron&&(nat==='长'||i===19||i===43),bib=!!apron
 const end=height+R((bib?apron[1]:skirt?17:long?10:4)*(1-a.sit))
 const swing=a.walk?R(2.3*a.walk.stride):R(.6*sin(a.t*1.72+i))
 // 侧面的暗部向背边收。腋下的窄亮边保留轮廓。
 F(c,-w+2,0,-4,-2,4,-2,w-1,2,w-1,height-1,-w+2,height)
 F(b,-w,1,-4,0,-2,5,D-3,height,-rim,height)
 A(h,-rim,6,-rim+1,10,-rim,height-2)
 P(-rim,2,cool);L(2,0,rim-1,1,l);L(rim-1,2,rim-1,min(height-2,8),l)
 if(skirt||long||bib){
  let edge=skirt?rim+4:long?rim+2:rim+1
  let col=bib?apron[0]:skirt?mix(c,h,.4):c
  let dark=mix(col,ink,.43),light=mix(col,0xffc887,.39)
  let tail=swing*(skirt?1:.5),fall=max(1,end-low)
  F(ink,-w,low-1,w,low,edge+tail+1,end+2,tail-edge-1,end+2)
  F(col,-rim,low-1,rim,low-1,tail+edge,end,tail-edge,end)
  F(dark,-rim,low-1,-rim+4,low,tail-edge+3,end,tail-edge,end)
  for(let x=-rim+4;x<rim;x+=4){
   let dst=R(x*edge/rim+tail)
   F(dark,x,low,dst+1,end-1,dst-1,end-1)
   if(fall>5)L(x+1,low+2,dst+1,end-2,light)
  }
  L(tail-edge+2,end-1,tail+edge-1,end-1,i===21?G:light)
  if(i===21||i===30||i===50)for(let x=-edge+3;x<edge;x+=4){
   P(tail+x,end-3,t);P(tail+x-1,end-4,th);P(tail+x+1,end-4,t)
  }
  if(long&&!bib){
   L(D,low,D+tail,end-2,b);L(D+1,low,D+1+tail,end-2,l)
   B(D-3,low+3,2,1,t)
  }
 }else{
  B(-rim,low,rim*2+1,4,h);B(-rim,low+1,rim*2+1,1,b);B(-rim+1,low+1,rim-1,1,c)
 }
 // 领尖、叠襟和翻领以朝向决定相交处。衣领总在颈根后。
 const j=min(D,rim-2)
 if(['翻','扣','坎','领','船','章','天','带','挂'].includes(k)){
  let inset=k==='天'||k==='扣'?mix(c,0xffffd4,.63):T
  F(inset,-5,-1,4,-1,j,7)
  L(j,5,j,low,b);L(j+1,6,j+1,low-1,mix(c,l,.75))
  for(let y=8;y<low;y+=4){P(j,y,h);P(j-1,y,k==='章'||k==='船'?G:T)}
  if(k==='翻'||k==='扣'||k==='带'||k==='挂'||k==='天'){
   F(h,-5,-1,j,3,j-4,6)
   F(l,-5,-1,j,2,j-4,5);L(-5,0,j-4,4,c)
   if(s<2)F(l,4,0,j+1,3,j+4,5)
  }
  if(k==='扣'||k==='坎'||k==='领'||k==='章'||k==='船'){
   F(b,-rim,1,-4,-1,j,7,j,12,-rim+1,4,-rim+4,4)
   A(l,-5,0,j,7,j,10);L(-rim+1,3,j-3,6,cool)
   if(s<2){F(b,4,-1,rim,1,rim-3,3,rim,3,j,10);L(5,0,j,8,l)}
  }
  if(k==='领'||k==='船'||k==='章'){
   F(ts,j-2,2,j+1,3,j+1,9,j,10,j-1,6)
   B(j-1,3,2,2,t);P(j,3,th)
  }
 }else if(['绣','旗','戏'].includes(k)){
  A(h,-5,0,1,3,rim-2,7,rim-2,height)
  A(t,-5,-1,1,2,rim-1,7,rim-1,height)
  for(let y=7;y<low;y+=4){B(rim-3,y,3,1,t);P(rim-3,y,th)}
  B(-5,-2,10,3,b);B(-5,-2,10,1,t)
 }else if(k==='暖'||k==='披'){
  const a1=i===1?0xe45131:t
  F(ts,-w,0,0,-2,rim,0,j-2,9,-rim,5)
  F(a1,-w,0,0,-1,rim,0,j-3,7,-rim,4)
  A(th,-rim,0,-3,2,j,2,4,0)
  if(k==='暖'){
   B(-rim+1,1,3,9,ts);B(-rim,2,3,7,a1);B(-rim,8,3,1,th)
  }
 }else{
  F(t,-5,0,0,-2,5,0,j,5);A(th,-4,0,j,3,4,0)
 }
 if((k==='扣'||k==='章'||k==='船'||k==='天')&&!bib){
  B(-rim+1,6,5,6,b);B(-rim+1,7,4,4,c)
  B(-rim+1,6,5,1,l);B(-rim+1,5,4,1,t)
  if(k==='天'){B(-rim+2,7,3,1,0xb8313d);B(-rim+3,6,1,3,0xb8313d)}
  if(i===38||i===53){B(-rim+2,4,1,5,h);P(-rim+2,4,th)}
 }
 if(k==='章'||k==='船'){
  B(-rim+1,0,4,2,h);B(-rim+2,0,3,1,t);P(-rim+2,0,T)
  if(i===42||i===2||i===14){
   B(-rim+1,8,4,1,t);B(-rim+2,9,2,1,ts)
  }
 }
 if(bib){
  let col=apron[0],lt=mix(col,T,.5),dk=mix(col,ink,.46)
  let dark=apronsOpen.includes(i),a0=-rim+2,neck=dark?max(7,low-5):6
  for(let x of [-4,4]){
   L(x,-1,x+1,neck+1,dk);L(x+1,-1,x+2,neck,lt)
  }
  F(dk,a0-1,neck,rim,neck-1,rim,height+2,-rim,height)
  F(col,a0,neck,rim,neck,rim,height+2,-rim+1,height)
  L(a0,neck,rim-1,neck,lt);P(rim-2,neck+1,T);P(a0+1,neck+1,G)
  B(-rim+1,low-2,rim*2,2,dk);B(-rim+1,low-2,rim*2,1,lt)
  let pocket=height-1
  B(-5,pocket,9,5,dk);B(-4,pocket,7,4,col);B(-5,pocket,9,1,lt)
  if([3,4,7,13,23,29,34,45].includes(i)){
   B(-4,pocket-4,1,6,h);B(-3,pocket-4,1,6,0xe6b561);P(-3,pocket-5,T)
   B(-1,pocket-2,1,4,0x92313e)
  }
  if([6,8,9,23,24,34,37,44,46].includes(i)){
   P(rim-1,height+2,dk);B(-rim+2,height+5,2,1,dk);P(-rim+1,height+4,lt)
   if(i===23){B(-rim+1,height+3,2,2,0xe65447);B(-rim+2,height+6,3,1,0x3d6494);P(2,neck+3,0xfac653)}
  }
 }else if([5,12,15,18,25,28,31,33,49,52].includes(i)){
  // 皮带受力在宽肩外，包扣朝行进方向。
  let m=i===12||i===28?0x9a4933:ts,e=R(swing*.5),u=min(3,D)
  L(-rim,0,u+1,height-2,ink);L(-rim+1,0,u+2,height-2,m);L(-rim+2,0,u+3,height-2,t)
  B(u-6+e,low-2,11,9,ink);B(u-5+e,low-1,9,7,m)
  B(u-5+e,low-1,9,3,t);B(u-4+e,low+2,7,1,ink);B(u-2+e,low+1,2,3,G);P(u-2+e,low+1,T)
  if(i===28)B(u-4+e,low-3,5,2,T)
 }else if(!long&&i!==21){
  B(-rim,low-1,rim*2,2,h);B(D-3,low-1,4,2,t);B(D-2,low-1,2,1,h)
  B(-rim+1,low-3,3,3,b);B(-rim+1,low-3,3,1,cool)
 }
 if(i===21){
  // 武生的靠旗花纹与袍角。便装不复用这套花。
  B(-rim,low-4,rim*2,5,ts)
  for(let j=-rim+1;j<rim;j+=4){B(j,low-3,3,3,G);P(j+1,low-2,h)}
  for(let j=2;j<low-4;j+=4){P(-rim+1,j,T);B(-rim+2,j+1,3,1,t);P(-rim+5,j,T)}
 }
 if(i===32){
  A(ink,-w+1,-3,-rim,7,-rim+1,low+2,-3,low+4,-1,low+1);P(-3,low+4,t)
 }
 if(i===40||i===43){A(G,-4,9,-2,13,j,15,j+1,13);P(-3,9,T)}
 if(i===20){B(-4,5,3,3,0xec4751);P(-3,6,T);P(-1,4,th)}
 // 颈部一面吃光，压在衣领和下巴之间。
 B(-3,-6,7,6,ink);B(-2,-5,5,5,f.sh);B(s-1,-4,3,4,f.mid);P(s+1,-1,f.skin)
}


// 袖口永远垂直于小臂。工作制服与卷袖用的都是实际肘腕的落点。
function sleeveOf(a,sign,sx,sy,ex,ey,hx,hy,o){
 const {id:i,f}=o,{coat:c,coatL:l,coatS:b,coatD:h,trim:t,trimH:g,skin,mid,sh,lit,collar:k}=f
 const left=sign<0&&o.side!==0
 const rolled=[3,4,5,6,7,9,10,13,16,17,18,22,23,27,29,30,34,37,39,41,44,45,46].includes(i)
 const badge=i===2||i===12||i===14||i===16||i===26||i===28||i===35||i===42||i===47
 const dist=max(1,hypot(hx-ex,hy-ey)),hgt=max(1,hypot(ex-sx,ey-sy))
 const mark=(x,y,s,t,ww,color)=>line(R(x-s*ww),R(y-t*ww),R(x+s*ww),R(y+t*ww),color)
 function cuff(u,ww,c){mark(lerp(ex,hx,u),lerp(ey,hy,u),(hy-ey)/dist,(ex-hx)/dist,ww,c)}
 function band(v,ww,c){mark(lerp(sx,ex,v),lerp(sy,ey,v),(ey-sy)/hgt,(sx-ex)/hgt,ww,c)}
 let qx=R((ey-sy)*1.75/hgt),qy=R((sx-ex)*1.75/hgt)
 line(sx+qx,sy+qy,R(lerp(sx,ex,.49))+qx,R(lerp(sy,ey,.49))+qy,left?c:l)
 line(sx-qx,sy-qy,ex-qx,ey-qy,left?h:b)
 if(!left){
  band(.01,2,l);p(sx,sy-2,l)
  if(badge){
   band(.29,2,h);band(.4,2,i===16?0xd73831:t);band(.52,2,g);p(sx,sy+4,0xffe29b)
   if(i===16){box(sx-1,sy+2,1,5,0xd73831)}
  }else if(k==='绣'||k==='戏'||k==='旗'){
   let x=R(lerp(sx,ex,.35)),y=R(lerp(sy,ey,.35))
   p(x-1,y-1,t);p(x+1,y-1,t);p(x,y,0xffe59b);p(x,y+1,t)
  }else if(k==='带'||k==='暖'){
   let x=R(lerp(sx,ex,.33)),y=R(lerp(sy,ey,.33))
   box(x-1,y,3,3,b);box(x-1,y,3,1,l);p(x,y+1,t)
  }
 }
 band(.82,1,left?h:b);band(.93,2,left?c:l)
 if(rolled&&dist>5){
  heavy(R(lerp(ex,hx,.26)),R(lerp(ey,hy,.26)),hx,hy,2,left?sh:mid)
  line(R(lerp(ex,hx,.33)),R(lerp(ey,hy,.33)),hx,hy,left?mid:lit)
  cuff(.11,2,left?h:b);cuff(.2,3,left?c:l);cuff(.28,2,left?b:mix(l,0xffdeb3,.53))
 }else if(dist>5){
  const stripe=i===1||i===2||i===21||i===36||i===51
  cuff(.45,2,left?h:b);cuff(.54,2,left?c:stripe?t:l);cuff(.64,2,left?b:stripe?g:c)
  if(i===21||i===2)cuff(.27,2,t)
 }
}
function shoesOf(o,fx,fy,kx,ky,q,d,sign,z){
 const {id:i,side,f}=o
 const boot=[1,2,8,12,15,24,25,26,28,31,33,36,37,42,44,49,51].includes(i)
 const color=boot?0x502c31:i===21?0xb6283d:f.female?mix(f.coat,0x2a0f27,.54):0x352439
 const lit=boot?0xa75a39:mix(color,0xeea16a,.4),stripe=boot?0xe6a646:i===21?0xffd880:0xd29875
 let leg=max(1,hypot(kx-fx,ky-fy+4)),top=R(lerp(fx,kx,min(.66,7/leg)))
 let sy=R(lerp(fy-4,ky,min(.66,7/leg)))
 let face=side===0?sign:d
 if(boot){
  heavy(top,sy,fx,fy-3,4,ink);heavy(top,sy,fx,fy-3,3,color)
  line(top+face*2,sy,fx+face*2,fy-3,lit)
  box(top-3,sy-1,7,2,lit);box(top-3,sy-1,7,1,stripe)
 }else{
  let y=fy-5
  box(fx-3,y-2,6,2,i===21||[16,20,30,35,50].includes(i)?0xf6d496:mix(q,0x151327,.48))
  box(fx-2,y-2,5,1,mix(q,0xffd3ba,.21))
 }
 let tip=face*(side>1?7:side===1?6:4)
 const B=(x,y,w,c)=>box(fx+face*x-(face<0?w-1:0),fy+y,w,1,c)
 let n=abs(tip)+4
 B(-4,-4,8,ink);B(-4,-3,n-1,ink);B(-4,-2,n+1,ink);B(-4,-1,n+1,ink);B(-4,0,n+1,ink)
 B(-3,-4,6,color);B(-3,-3,8,color);B(-3,-2,n-2,color)
 B(0,-2,n-5,lit);B(-3,-1,n-2,sign>0?stripe:lit)
 if(n>8)B(3,-3,2,lit)
 if(z>0)B(-3,0,3,lit)
}

