// 每件证物有一幅单独的近景。单张、并列、纸袋里都按 176×116 格原样落笔。
// 小景、全景不互相插值。这里用无动画的平光底版，专供反复翻阅、比对和落针。
const fw=176,fh=116,plates=[],memo=new Map(),tray=new Uint32Array(W*fh)
const I=0x211729,K=0x372538,L=0xffefc7,V=0x584253,Z=0x10111e,G=0xd59d54,J=0xffd682,RD=0xb3312b,BR=0x933e34,
 BLUE=0x354365,PALE=0xa3bdd3,SIL=0x9c9194,SKY=0x729fbe,RUST=0xc35936,CH=0x482130
const paperColors=[0xf7d299,0xe9bb8c,0xf4dcb5,0xeac2ad,0xffdfa4,0xbac5c4,0xf3cfac,0xe8c8a2]
const sigColors=[0xe6422b,0xffedc8,0xffbc34,0x608ab7]
// 票据的文字只占原印版留白，不让路名和收据号顶到票边。
const tw=twZH
let which=-1
function markText(x,y,s,c=K,gap=0){
 const w=tw(s,gap)
 if(x<1||x+w>fw||y<0||y+12>fh)throw Error('物证字位 '+which+' '+s+':'+x+','+y)
 if(langBook&&String(s).length>1){
  const t=gameText(s)
  if(t!==s&&locWidth(t,true)<=w)return center(x,y,w,s,c)
 }
 return typeZH(x,y,s,c,gap)
}
function ct(x,y,s,c=K,gap=0){markText(x-floor(tw(s,gap)/2),y,s,c,gap)}
function piece(id,rect,caption,draw){
 if(plates[id]||!F(id))throw Error('物证号 '+id)
 const [x,y,w,h]=rect
 if(x<0||y<0||w<12||h<12||x+w>fw||y+h>fh)throw Error('物证落针 '+id)
 plates[id]={id,rect,caption,draw}
}
function felt(id){
 const c=[0x423140,0x342d41,0x473042,0x333042][F(id).day%4]
 seed=114+(id+1)*2741
 for(let i=0;i<fh;i++)for(let j=0;j<fw;j++){
  let s=1-((j-112)/148)**2-((i-23)/115)**2
  board[i*W+j]=mix(mix(Z,c,.68+.42*s),((i+j)%4===0)?0xddb18e:0x130e15,.045*rng())
 }
 for(let j=0;j<52;j++){
  let x=ri(2,fw-2),y=ri(3,fh-3)
  line(x,y,x+ri(1,6),y-ri(0,2),mix(read(x,y),rng()>.5?G:Z,.105))
 }
 for(let i=0;i<4;i++){
  const a=i%2?169:6,b=i>1?109:6
  path(0x7e5f58,a+(i%2?-5:5),b,a,b,a,b+(i>1?-5:5))
 }
}
function printPlate(id){
 if(memo.has(id))return memo.get(id)
 let old=board,crop=clip,initial=seed
 try{
  board=tray;windowTo(0,0,fw,fh);which=id
  felt(id)
  plates[id].draw(F(id))
  const dst=new Uint32Array(fw*fh)
  for(let y=0;y<fh;y++)dst.set(tray.subarray(y*W,y*W+fw),y*fw)
  memo.set(id,dst)
  return dst
 }finally{clip=crop;seed=initial;board=old;which=-1}
}
function trayAt(id,x,y){blit(printPlate(id),fw,x,y,fw,fh)}
function stripe(x,y,w,h,colors,horizontal=true){
 const len=horizontal?h:w
 for(let i=0;i<len;i++){
  const t=i*(colors.length-1)/(len-1),k=floor(t)
  const c=mix(colors[k],colors[min(k+1,colors.length-1)],t-k)
  if(horizontal)box(x,y+i,w,1,c);else box(x+i,y,1,h,c)
 }
}
const chrome=[V,0xcea68f,L,0xa8a0a1,0x544356,0x867280,0xe0c29d]
const brass=[CH,0xb26c3c,0xffcb68,L,0xd98e4c,0x8b4234,0xe29044]
function blank(x,y,w,h,c=paperColors[which%8],fold=0){
 box(x+3,y+4,w,h,Z);box(x-1,y,w+2,h+1,0x4b3030)
 box(x,y,w,h,c);box(x,y,w,1,mix(L,c,.19));box(x+w-1,y+1,1,h-1,mix(BR,c,.48))
 for(let i=0;i<w*h/42;i++){
  const u=ri(x+1,x+w-4),v=ri(y+1,y+h-2)
  box(u,v,ri(1,3),1,mix(c,rng()>.44?0x733c36:L,.015+rng()*.12))
 }
 if(fold){
  const n=clamp(6,fold,16)
  poly(0x3b2531,x+w-n,y+h-1,x+w-1,y+h-1,x+w-1,y+h-n)
  poly(0xc3815a,x+w-n-2,y+h,x+w-n-2,y+h-n-2,x+w-1,y+h-n-2)
  poly(0xffe2aa,x+w-n-1,y+h-2,x+w-n-1,y+h-n-1,x+w-2,y+h-n-1)
 }
}
function tacks(x,y,w,h){
 for(let u of [x,x+w-1])for(let v of [y,y+h-1])screwAt(u,v)
}
function stationery(title='',n=0,c,style=0){
 if(style&1)blank(30,10,126,91,0xa46845)
 blank(23,12,129,91,c,style&2?11:0)
 const a=which
 if(style&4){
  for(let i=0;i<8;i++){const u=31+14*i;oval(u,12,3,3,K);oval(u,12,2,2,Z)}
 }else if(!(style&1)){
  box(29,14,1,86,0xb56f56);box(32,14,1,86,0xe9a177)
 }
 box(37,34,105,2,V);box(37,37,105,1,BR)
 markText(39,19,title,style&4?BLUE:CH)
 micro(115,24,'N.'+zero(a+1),BR)
 for(let i=0;i<n;i++)box(37,53+14*i,105,1,0xbf7e62)
 if(style&1)clipper(26,7)
}
function scrawl(x,y,w,h=1,c=V){
 for(let i=0;i<h;i++){
  for(let u=x;u<x+w-4;){
   const n=ri(2,6),d=ri(-1,1)
   line(u,y+i*6,u+n,y+i*6+d,c);if(n>4)line(u+2,y+i*6-1,u+3,y+i*6+1,c)
   u+=n+ri(1,3)
  }
 }
}
function clipper(x,y){
 for(let j=0;j<2;j++)path(j?0xd5b591:K,x+3+j,y+7,x+3+j,y+16,x+6+j,y+16,x+6+j,y+1,x+1+j,y+1,x+1+j,y+19,x+4+j,y+19)
}
function circle(x,y,r,co,c2){
 oval(x,y,r,r,co);oval(x,y,r-1,r-1,c2)
}
function ringMark(x,y,r,c=RD,band=1){
 for(let i=0;i<8*r;i++){
  const t=i*TAU/(r*8)
  for(let j=0;j<band;j++)p(x+(r-j)*sin(t),y+(r-j)*cos(t),c)
 }
}
function badge(x,y,s,col=RD){
 const w=tw(s)+10
 outline(x,y,w,21,col);outline(x+2,y+2,w-4,17,col)
 markText(x+5,y+4,s,col)
 for(let j=0;j<8;j++)glaze(x+ri(0,w-1),y+ri(0,20),L,.56)
}
function official(x,y,s,n='',c=RD){
 ringMark(x,y,18,c);ringMark(x,y,16,c)
 box(x-15,y-8,31,1,c);box(x-15,y+6,31,1,c)
 ct(x,y-7,s,c)
 if(n)micro(x-2*n.length,y+8,n,c)
 for(let k=0;k<5;k++)box(x+k*3-6,y-12,2,2,c)
}
function fishMark(x,y,col,back){
 oval(x,y,12,6,col);poly(col,x+6,y,x+18,y-6,x+18,y+6)
 oval(x-7,y-1,1,1,back)
 path(back,x+1,y-3,x+4,y,x+1,y+3)
}
function fishTag(x,y){
 blank(x,y,46,28,0xfed690)
 outline(x+2,y+2,42,24,BLUE)
 fishMark(x+20,y+12,BLUE,0xfed690);dotted(x+7,y+22,31,BLUE)
}
function dotGrid(x,y,w,h,k,s=0x9a6e56){
 for(let i=0;i<=w;i++)box(x+i*k,y,1,h*k+1,s)
 for(let j=0;j<=h;j++)box(x,y+j*k,w*k+1,1,s)
}
function tidemark(x,y,key,tint=I){
 for(let j=0;j<3;j++)for(let i=0;i<6;i++)box(x+3*i,y+4*j+(i%2),2+(i%2),1,tint)
 if(key)path(tint,x+3,y-4,x+8,y-9,x+12,y-4,x+17,y-8)
}
function torn(x,y,w,h,c=L){
 blank(x,y,w,h,c)
 for(let i=0;i<w;i++)box(x+i,y+h-ri(1,4),1,6,K)
}
function ticker(a,x,y,n,w=16){
 for(let j=0;j<n;j++){
  const u=x+j*w
  box(u,y,1,6,I);micro(u+floor(w/2)-2,y+7,String(j+1),I)
  if(a.includes(j+1)){oval(u+w/2,y,5,5,I);box(u+w/2-3,y,7,7,I)}
 }
}
function porcelain(x,y,w,c=0xe8c298,design=BLUE){
 oval(x-4,y+w*.63,w*.72,w*.15,Z)
 chamfer(x-w*.46,y+w*.47,w*.92,w*.19,3,K);box(x-w*.46+2,y+w*.47,w*.92-4,w*.18,c)
 for(let i=R(w*.57);i>=0;i--){
  const d=R(w*sqrt(1-(i/(w*.7))**2)),k=sat(i/w*1.13)
  box(x-d,y+i,d*2+1,1,mix(c,0x823e37,k))
  box(x-d+1,y+i,6,1,mix(c,I,.35))
  box(x+d-10,y+i,5,1,mix(c,L,.75))
  if(i===R(.25*w)||i===R(.47*w))box(x-d+1,y+i,d*2-2,1,design)
 }
 for(let i=-2;i<=2;i++){
  const u=x+i*R(w*.29),v=y+.35*w
  path(design,u-4,v-1,u,v+2,u+4,v-1)
 }
 for(let [r,s,k] of [[1,.23,I],[.99,.224,L],[.92,.18,design],[.89,.164,0xdfbc94],[.7,.12,0xbc795e]])oval(x,y,w*r,w*s,k)
}
function dial(x,y,r,h,m,mat=BR){
 oval(x+1,y+3,r+2,r+2,Z);circle(x,y,r+2,K,mat);circle(x,y,r-2,G,L)
 ringMark(x,y,r-5,V)
 for(let i=0;i<60;i++){
  let a=i*TAU/60
  line(x+sin(a)*(r-7),y-cos(a)*(r-7),x+sin(a)*(r-(i%5?7:11)),y-cos(a)*(r-(i%5?7:11)),K)
  if(!i||i===15||i===30||i===45)micro(x+sin(a)*(r-16)-(i?1:3),y-cos(a)*(r-16)-2,i?String(i/5):'12',I)
 }
 for(let [t,n,col] of [[(h+m/60)/12,.48,RD],[m/60,.73,I]]){
  let ax=sin(TAU*t),ay=-cos(TAU*t)
  poly(col,x-ay,y+ax,x+ax*n*r,y+ay*n*r,x+ay,y-ax,x-ax*4,y-ay*4)
 }
 circle(x,y,3,K,G)
}
function wax(x,y,r,light=false){
 const c=light?0xe28547:0xb82f2c
 for(let k=0;k<16;k++)oval(x+cos(k)*r*.8,y+sin(k)*r*.8,r*.47,r*.37,0x6e2832)
 oval(x,y,r*1.2,r,c);oval(x,y,r*1.08,r*.88,light?0xfab95b:0xf26b39);oval(x,y,r*.94,r*.75,c)
}
function cutKey(x,y,w,mode=0,c=G){
 circle(x,y,14,K,c);circle(x-2,y,7,BR,I)
 box(x+7,y-3,w,7,K)
 box(x+7,y-2,w,5,c);box(x+3,y-3,w+4,1,J);p(x-5,y-12,L)
 if(mode===-1)return
 for(let i=0;i<(mode||5);i++){
  let dy=[11,4,7,11,6][i]
  box(x+w+3-i*6,y+1,6,dy+3,K);box(x+w+4-i*6,y,4,dy+3,c)
 }
}
function capBox(x,y,w,h,col){
 const hi=mix(col,L,.64),dk=mix(col,CH,.45)
 chamfer(x+3,y+5,w,h,5,Z)
 panel(x,y,w,h,I,hi,col,dk)
 poly(dk,x+1,y+1,x+12,y-9,x+w+10,y-9,x+w-1,y+1)
 path(hi,x,y+1,x+12,y-9,x+w+11,y-9,x+w,y+1)
 poly(mix(col,I,.58),x+w,y+1,x+w+10,y-8,x+w+10,y+h-10,x+w-1,y+h-1)
}
function cardPhoto(x=35,y=10,w=106,h=93,cap=''){
 blank(x,y,w,h,0xf8ddac)
 outline(x+5,y+5,w-10,h-20,K)
 const u=x+6,z=y+6
 for(let i=0;i<h-22;i++)box(u,z+i,w-12,1,mix(0x705869,0xe39967,i/h))
 for(let i=0;i<6;i++){
  const a=u+ri(3,w-24),b=z+ri(19,30)
  box(a,b,9,9,0x594751);box(a+3,b-3,2,6,0x735362)
 }
 for(let i=0;i<4;i++)box(u,z+h-45+i*6,w-12,3,0x564051)
 if(cap)micro(x+8,y+h-11,cap,BR)
}
function smallBust(x,y,hair=K,coat=BR,skin=0xe5a371,shape=0){
 // 半身像的基线在肩部以下二十三格。
 poly(K,x-16,y+22,x-14,y+6,x-7,y,x+7,y,x+14,y+6,x+16,y+22)
 poly(coat,x-14,y+22,x-13,y+8,x-4,y,x+4,y,x+13,y+6,x+15,y+22)
 box(x-4,y-4,8,9,skin);path(L,x-6,y+2,x,y+9,x+6,y+2)
 oval(x,y-10,12,14,hair)
 if(shape===2)oval(x+5,y-21,6,6,hair)
 if(shape===3){oval(x-7,y-4,8,14,hair);oval(x+7,y-4,8,14,hair)}
 oval(x,y-9,9,10,skin)
 box(x-6,y-10,2,2,K);box(x+4,y-10,2,2,K)
 line(x-2,y-4,x+2,y-4,BR)
 poly(hair,x-9,y-12,x-7,y-19,x+7,y-20,x+10,y-9,x+2,y-15,x-3,y-13,x-5,y-16)
 if(shape===1){oval(x,y-20,12,5,G);box(x-14,y-18,29,3,K);box(x+4,y-23,4,3,J)}
 if(shape===4){box(x-10,y-17,21,6,RUST);box(x-12,y-13,25,3,BR);oval(x,y-23,4,3,0xffc365)}
 box(x-8,y+11,2,10,mix(coat,K,.34));box(x+8,y+11,2,10,mix(coat,L,.32))
}
