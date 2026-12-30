// 小满的速写。每张图画在自己的 150 × 114 画幅上。与 250 × 173 现场的裁片来回翻，不改变格距。
// 六秒一圈，钟面停在看到这一幕的时间。天色和潮水借用当班的年历。声音只跟动作走。
const D=0x100f20,I=0x21182a,V=0x362337,K=0x522a38,M=0x78404b,NV=0x252742,B=0x454560,SL=0x726780,
 SB=0x4972a1,C=0x74a7c5,LT=0xc7dbe3,ICE=0xeaf1df,
 EB=0x472631,BR=0x773736,RD=0xae3131,RU=0xc15331,RO=0xeb7346,OR=0xff9d55,A=0xffce72,
 G=0xcc9054,L=0xffe1a2,IV=0xfff2ce,P=0xebb985,F=0xbe7c65,SK=0xf39671,WH=0xfffbdd,
 rose=0xdc6063,teal=0x427a87,grape=0x845474,ash=0xb3a19c,umber=0x864732,mahog=0x502b2a
const scenes=[],ticks=72
let leaf=0
function pen(id,sound,draw){
 if(scenes[id]||id<0||id>143)throw Error('重复的细节 '+id)
 const cues=sound.split(' ').filter(Boolean).map(q=>{const [k,n]=q.split('@');return [k,+n]})
 scenes[id]={id,cues,draw}
}
function band(x,y,w,h,...colors){
 for(let j=0;j<h;j++){
  let f=j*(colors.length-1)/max(1,h-1),i=floor(f)
  box(x,y+j,w,1,mix(colors[i],colors[min(i+1,colors.length-1)],f-i))
 }
}
function glow(x,y,w,h,c=RO,power=.48){
 for(let j=max(0,floor(y-h));j<min(H,y+h);j++){
  let a=1-((j-y)/h)**2
  for(let i=max(0,floor(x-w));i<min(W,x+w);i++){
   let z=a-((i-x)/w)**2
   if(z>0)glaze(i,j,c,z*z*power)
  }
 }
}
function dirt(x,y,w,h,c,n,a=1,b=1){
 for(let j=0;j<n;j++)box(x+ri(0,w-a),y+ri(0,h-b),ri(1,a),ri(1,b),c)
}
function grain(x,y,w,h,c,n,r=4){
 for(let j=0;j<n;j++){
  let a=ri(x,x+w-r),b=ri(y,y+h-1),v=ri(1,r)
  for(let k=0;k<v;k++)glaze(a+k,b,c,.17)
 }
}
function planks(x,y,w,h,tone=BR,l=17){
 const a=mix(tone,D,.65)
 box(x,y,w,h,I)
 for(let b=y;b<y+h;b+=l){
  let h1=min(l,y+h-b),c=mix(tone,EB,rng()*.42)
  band(x,b,w,h1,c,mix(c,a,.39))
  box(x,b,w,1,mix(tone,L,.4));box(x,b+h1-2,w,1,a);box(x,b+h1-1,w,1,I)
  grain(x,b+1,w,h1-3,P,R(w*.13),min(w,24))
  grain(x,b+1,w,h1-3,I,R(w*.18),min(w,16))
  for(let u of [x+4,x+w-5]){box(u,b+3,2,2,EB);p(u,b+4,G)}
 }
}
function desk(tone=BR){
 planks(0,0,150,114,tone,22)
 glow(34,13,151,121,A,.22)
}
function stripeWall(top=K,bottom=EB,spacing=18){
 band(0,0,150,114,top,bottom)
 for(let x=mod(-leaf*3,spacing)-spacing;x<150;x+=spacing){
  box(x,0,1,114,mix(top,I,.55));box(x+1,0,1,114,mix(top,IV,.14))
  for(let n=0;n<14;n++)box(x+ri(2,spacing-1),ri(0,113),1,ri(1,11),mix(bottom,top,rng()))
 }
 grain(0,0,150,114,IV,120)
}
function masonry(c=K,b=0x8f433b,w=29,h=14){
 box(0,0,150,114,mix(c,I,.7))
 for(let j=-1,v=0;j<114;j+=h,v++)for(let i=-w/2*(v%2)-1;i<150;i+=w){
  const z=mix(c,b,rng())
  box(i+1,j+1,w-1,h-1,z)
  box(i+3,j+1,w-6,1,mix(z,P,.26))
  grain(i+2,j+2,w-3,h-3,EB,6,7)
 }
}
function bolt(x,y,c=G){
 oval(x,y+1,2,2,D);oval(x,y,2,2,mix(c,I,.6));oval(x,y-1,1,1,c);line(x-1,y+1,x+1,y-1,I);p(x-1,y-1,IV)
}
function rim(x,y,w,h,r,col,bright=L,dark=D){
 chamfer(x+1,y+2,w,h,r,dark)
 chamfer(x,y,w,h,r,dark)
 chamfer(x+1,y+1,w-2,h-2,r-1,mix(col,bright,.75))
 chamfer(x+2,y+2,w-3,h-3,r-1,col)
 box(x+r,y+h-2,w-2*r,1,mix(col,dark,.52))
}
function circle(x,y,r,col=G,inset=K){
 oval(x+1,y+2,r+1,r+1,D);oval(x,y,r+1,r+1,I)
 oval(x,y,r,r,col);oval(x,y+1,r-1,r-1,mix(col,I,.43))
 oval(x,y,r-3,r-3,I);oval(x,y,r-4,r-4,inset)
 for(let k=1;k<17;k++){
  let a=k*PI/35
  p(x-R(r*cos(a)),y-R(r*sin(a)),L)
 }
}
function clockface(x,y,r,m,c,skin=IV,t=0,seconds=true){
 circle(x,y,r,c,skin)
 const n=r>=23?60:12,hand=(a,r,col,width=1)=>{
  let u=sin(a*TAU),v=-cos(a*TAU)
  for(let i=0;i<width;i++)line(x+i,y,x+i+r*u,y+r*v,col)
 }
 for(let j=0;j<n;j++){
  let a=j*TAU/n,u=sin(a),v=-cos(a),b=r-6,l=j%(n/12)===0?r>=23?3:1:0
  line(x+u*b,y+v*b,x+u*(b-l),y+v*(b-l),l?I:F)
 }
 if(r>30){
  for(let i of [3,6,9,12]){let a=i*TAU/12;micro(x+R((r-14)*sin(a))-(i===12?3:1),y-2-R((r-14)*cos(a)),i,I)}
 }
 hand(m/720,r*.46,K,r>=24?3:1);hand(m/60,r*.69,I,r>=24?2:1)
 if(seconds)hand(mod(floor(m*60)+floor(t),60)/60,r-7,RD)
 oval(x,y,2,2,RD);p(x,y,L)
}
function cord(x,y,u,v,b,c,width=1){
 let a=x,h=y,z=R(max(1,abs(u-x),abs(y-v)+abs(b)*2))
 for(let j=1;j<=z;j++){
  let f=j/z,i=R(lerp(x,u,f)),k=R(lerp(y,v,f)+4*b*f*(1-f))
  for(let l=0;l<width;l++)line(a,h+l,i,k+l,c)
  a=i;h=k
 }
}
function cable(x,y,u,v,b,c){
 cord(x,y,u,v,b,D,4);cord(x,y+1,u,v+1,b,c,2);cord(x,y+1,u,v+1,b,mix(c,IV,.36))
}
function spark(x,y,n,c=IV){
 box(x-n,y,2*n+1,1,c);box(x,y-n,1,2*n+1,c);p(x-1,y-1,c);p(x+1,y+1,c)
}
function paper(x,y,w,h,c=P){
 box(x+3,y+4,w,h,EB);box(x-1,y+1,w+2,h,I);box(x,y,w,h,c)
 box(x,y,w,1,mix(c,IV,.8));box(x,y+h-2,w,2,mix(c,BR,.29))
 grain(x+1,y+1,w-2,h-3,M,R(w*h/65),3)
}
function scraps(x,y,w,h,n=3,c=P){
 for(let i=n-1;i>=0;i--){
  const a=x+ri(-2,2)
  box(a,y-3*i,w,h+1,I);box(a+1,y+1-3*i,w-2,h-1,c);box(a+2,y+h-2-3*i,w-4,1,G)
 }
}
function strokes(x,y,w,n,c=K,dy=4){
 for(let i=0;i<n;i++){
  let x1=x,u=x+R(w*(i===n-1?.65:1))
  while(x1<u){let l=min(u-x1,ri(2,9));box(x1,y+dy*i,l,1,c);x1+=l+ri(1,3)}
 }
}
function tack(x,y,c=RD){
 oval(x+1,y+2,3,3,K);oval(x,y,3,3,c);box(x-2,y-1,3,1,mix(c,IV,.39));p(x-1,y-2,IV)
}
function cylinder(x,y,w,h,col=RD,top=G,r=3){
 oval(x,y+h,w+1,r+1,D);box(x-w-1,y,2*w+3,h+1,I);oval(x,y+h,w,r,col)
 for(let i=-w;i<=w;i++){
  let a=i/w,z=a<-.55?mix(col,L,.3):a>.66?mix(I,col,.55):a>.31?mix(col,I,.19):col
  box(x+i,y,1,h+1,z)
 }
 box(x-w+3,y+2,1,h-4,mix(col,L,.56))
 oval(x,y,w+1,r+1,I);oval(x,y,w,r,top);box(x-w*.6,y-r,w,1,IV)
}
function cupAt(x,y,w,h,c=IV,drink=BR){
 oval(x+w+2,y-h+7,6,6,D);oval(x+w+2,y-h+7,5,5,c);oval(x+w+2,y-h+7,3,3,K)
 cylinder(x,y-h,w,h,c,c)
 oval(x,y-h,w-1,2,drink);box(x-w+1,y-h-2,2*w-1,1,mix(c,SB,.63))
 box(x-4,y-h+6,8,2,RD);box(x-2,y-h+4,4,6,RD)
}
function mist(x,y,t,l=18,w=3,c=IV,v=.48){
 for(let i=0;i<w;i++)for(let j=0;j<l;j++){
  let x1=R(x+(i-(w-1)/2)*5+sin(j*.26+i-t*PI)*3)
  glaze(x1,y-j,c,v*(1-j/l))
  glaze(x1+1,y-j,c,.16*(1-j/l))
 }
}
function pourDrop(x,y,end,t,duration=2,start=0,c=LT){
 const a=mod((t-start)/duration,1)
 if(a<.6){oval(x,y+1,1,1+R(a*3),c);p(x,y+2,WH)}
 else if(a<.88){const b=y+R(((a-.6)/.28)**2*(end-y));oval(x,b,1,2,c);p(x,b-1,WH)}
 else {let n=R((a-.88)*48);box(x-n,end,n*2,1,c);p(x-2*n,end-2,c);p(x+n,end-4,c)}
}
function bay(s,t,horizon=61){
 const {L:l}=s,sunset=l.warm,light=l.day
 const top=mix(mix(0x242145,0x537da1,light),0xa65a72,sunset)
 const sun=mix(mix(0x804966,0xffd5a0,light),0xff9c53,sunset)
 band(0,0,150,horizon,top,sun)
 const x=128-34*floor(leaf/3)%98,y=R(12+28*sunset)
 oval(x,y,9,9,light<.3?LT:WH);glow(x,y,48,48,sun,.36)
 for(let i=0;i<16;i++){
  const a=ri(-30,137),b=ri(2,horizon-12)
  box(a,b,ri(2,27),1,mix(top,sun,.84))
  if(i%2===0)box(a-8,b-1,14,1,mix(top,sun,.65))
 }
 for(let a=-10;a<160;){
  const w=ri(6,16),h=ri(3,16),y=horizon-h,c=mix(B,top,.5)
  box(a,y,w,h,c);box(a+3,y-2,4,3,c)
  if(a%2===0)box(a+2,y-6,1,7,c)
  for(let u=a+2;u<a+w-1;u+=4)for(let v=y+2;v<horizon;v+=4)if(rng()>.67)box(u,v,1,2,light<.38?A:SL)
  a+=w-1
 }
 band(0,horizon,150,114-horizon,mix(SB,top,.63),mix(B,I,1-light*.72))
 let y0=horizon
 for(let i=0;i<153;i++){
  let a=ri(-8,149),b=ri(y0,113),w=ri(2,11)
  const k=sin((i%4+1)*TAU*t/6+i)*1.4
  box(a+k,b,w,1,abs(a-x)<10&&i%2===0?mix(sun,IV,.43):mix(top,i%2?I:LT,.21))
 }
}
function boat(x,y,col,lit=false){
 poly(I,x-16,y-4,x+17,y-4,x+11,y+2,x-11,y+2)
 box(x-12,y-3,25,2,col);box(x-8,y-12,16,8,IV)
 box(x-10,y-13,21,2,col);box(x-1,y-19,2,6,K)
 for(let k=-6;k<7;k+=4)box(x+k,y-10,2,3,B)
 if(lit){spark(x-1,y-18,2);glow(x,y-18,13,13,OR,.68)}
}
function gull(x,y,t,d=1,col=IV){
 const b=R(7*sin(t*TAU))
 oval(x,y,6,3,col);box(x+d*4,y-4,4,4,col);p(x+d*5+1,y-3,I);box(x+d*8,y-2,3,1,A)
 poly(mix(SL,col,.68),x,y,x-4*d,y+b,x-11*d,y+b,x-6*d,y+b*.45)
 line(x,y,x-9*d,y-b,x===0?IV:col)
}
function ticket(x,y,w,h,c,serial=0){
 paper(x,y,w,h,c)
 box(x+2,y+2,w-4,2,RD);box(x+2,y+h-5,w-4,2,RD)
 if(serial!==null)micro(x+4,y+7,String(serial).padStart(3,'0'),I)
 for(let u=y+1;u<y+h-1;u+=4)p(x+w-7,u,BR)
 oval(x+w-4,y+R(h/2),1,2,BR)
}
function plant(x,y,n=12){
 cylinder(x,y-16,13,15,RU,M)
 cylinder(x,y-18,15,4,RO,I)
 for(let i=0;i<n;i++){
  let u=x+ri(-21,21),v=y-ri(24,44),d=u<x?-1:1
  line(x,y-18,u,v,0x39283b)
  let color=pick([0x365265,0x6b804c,0x718562,0x419078])
  poly(color,u-3*d,v+4,u-7*d,v+1,u+d*5,v-5,u+2*d,v+3)
  line(u-4*d,v+4,u+2*d,v-2,mix(color,L,.42))
 }
}
