// 一盒带子一幅小满的想象。画幅 480 × 172，所有景物为此镜头落格，不作缩放或屏幕采样。
// 物件上的镌字、印泥和方寸章由原件决定，纸上叙事按所选语言重新排版。
const stampInk=s=>langBook?stampWide+s:s
const paintings=[],K=0x171327,D=0x231930,Rd=0x80314a,V=0x403150,plum=0x623858,
 rose=0xaf4a53,hot=0xf26e43,sand=0xffb968,sun=0xffdfa0,L=0xfff0c4,air=0xd79078,
 dusk=0x6b6685,indigo=0x3a3657,deep=0x252443,sky=0xad9fa8,corn=0xf7a74b,
 ice=0x9ab9d4,bark=0x7d413f,S=0x53324b,B=0x392439,I=0x0f1024
function stripe(x,y,w,h,...colors){
 for(let i=0;i<h;i++){
  let f=i/(h-1)*(colors.length-1),n=floor(f)
  box(x,y+i,w,1,mix(colors[n],colors[min(n+1,colors.length-1)],f-n))
 }
}
function halo(x,y,w,h,c,f=.5){
 let a=max(0,R(x-w)),b=min(480,R(x+w)),u=max(0,R(y-h)),v=min(172,R(y+h))
 for(let i=u;i<v;i++){
  let p=1-((i-y)/h)**2
  for(let j=a;j<b;j++){let k=p-((j-x)/w)**2;if(k>0)glaze(j,i,c,f*k*k)}
 }
}
function scuff(x,y,w,h,c,n,maxlen=2){
 for(let i=0;i<n;i++)box(x+ri(0,w-1),y+ri(0,h-1),ri(1,maxlen),1,c)
}
function pine(x,y,w,h,l,b,d,n=17){
 stripe(x,y,w,h,l,b,d)
 for(let j=0;j<n;j++){
  let m=ri(x,x+w),v=ri(y+1,y+h-1),r=min(x+w-m,ri(3,58))
  box(m,v,r,1,mix(read(m,v),j%3?d:l,.52))
 }
 box(x,y,w,1,l)
}
function strung(x,y,u,v,sag,c,w=1){
 for(let i=x;i<=u;i++){
  let k=(i-x)/(u-x)
  box(i,lerp(y,v,k)+4*k*(1-k)*sag,1,w,c)
 }
}
function sparrow(x,y,t,c=D){
 let k=R(sin(t*6)*3)
 path(c,x-6,y-1-k,x-3,y-k,x,y+1,x+3,y-k,x+6,y-1-k)
 box(x-1,y,3,1,c)
}
function gulls(x,y,t,c=D){
 for(let j=0;j<5;j++)sparrow(x+mod(t*7+j*17,525)-44,y+(j%3)*7+sin(j+t*.45)*4,t+j*2,c)
}
function skyfade(t,y,x=146,r=22,tint=0){
 const pal=[[0x464172,0xbd6682,0xff8265,0xffbd64,0xffdb91],[0x201d43,0x39375c,0x715477,0xbb697b,0xe58d75],[0x46335d,0xaf6170,0xe98a5c,0xffb46c,0xffdb86],[0x25294f,0x484471,0x93698b,0xe49984,0xffb67d],[0x161733,0x27244c,0x39385e,0x935977,0xbf6778]][tint]
 stripe(0,0,480,y+2,...pal)
 seed=728+tint
 if(r>0){halo(x,y-29,r*5,r*4,0xffb650,.66);oval(x,y-29,r,r,0xfff2b1)}
 for(let i=0;i<78;i++){
  const a=ri(-50,470)+R(t*(i%3)*.3),b=ri(3,y-8),w=ri(4,67),h=i%5===1?ri(2,6):1
  let c=mix(read(clamp(1,a,478),b),i%3?pal[1]:pal[4],.29)
  box(a,b,w,h,c)
  box(a+6,b-1,R(w*.55),1,c)
  if(h>2){box(a-5,b+1,w+10,h-2,c);box(a+15,b+h,w+12,1,mix(pal[4],c,.72))}
 }
}
function isles(y,c,k){
 for(let i=0;i<480;i++){
  const n=R(1+9*(.5+.5*sin(i*.032+k))+4*(.5+.5*sin(i*.08+k))+3*abs(sin(i*.14+k)))
  box(i,y-n,1,n+1,c)
 }
}
function water(t,y,h,x=152,c=0xf0946c,b=0x855273,d=indigo){
 stripe(0,y,480,h,c,b,d)
 seed=233
 for(let j=0;j<528;j++){
  let u=ri(-20,481),v=ri(y,y+h-1),f=(v-y)/h,w=ri(2,7+floor(f*15)),a=u+R((1+f*3)*sin(t*1.41+j))
  let glow=abs(u-x)<(12+f*61)*(1+sin(t*2+j*.362)*.48)
  box(a,v,w,1,glow?pick([0xffcb7b,c,sun,corn]):mix(read(clamp(0,u,479),v),j%3?d:c,.31))
 }
}
function tower(x,y,t,beam=true){
 const salt=0xf0a567,shadow=0x593452
 oval(x,y,39,5,deep)
 poly(0x3e324d,x-33,y-3,x-20,y-8,x-4,y-9,x+8,y-5,x+24,y-7,x+32,y+1,x-34,y+1)
 poly(shadow,x-10,y-5,x-5,y-43,x+5,y-43,x+10,y-5)
 poly(salt,x,y-5,x+2,y-43,x+5,y-43,x+10,y-5)
 for(let n=0;n<2;n++){
  box(x-7,y-33+n*16,15,6,Rd)
  box(x+2,y-33+n*16,5+n*2,6,hot)
 }
 box(x-9,y-44,19,3,deep)
 outline(x-7,y-54,15,11,K);box(x-5,y-53,11,9,bark)
 poly(deep,x-9,y-54,x,y-61,x+10,y-54)
 line(x,y-60,x,y-66,deep)
 if(beam){
  const g=.39+.6*pow(.5+.5*cos(t*1.6),5)
  box(x-4,y-52,9,7,mix(0xd05b39,L,g))
  halo(x,y-49,19,15,0xffb65a,g)
 }
 for(let j=-8;j<11;j+=5)box(x+j,y-48,1,5,deep)
 box(x-9,y-48,19,1,deep);box(x-6,y-13,4,9,D)
}
function jetty(x,y,n,c=deep){
 for(let j=0;j<n;j++){
  let u=x+j*15
  box(u,y-3,3,24,c);line(u,y+1,u+15,y+11,c);line(u,y+11,u+15,y+1,c)
 }
 box(x-3,y-2,15*n+5,3,c)
}
function rainPane(t,n=85,light=sun,dark=plum,speed=.49){
 seed=10017
 for(let i=0;i<n;i++){
  let x=ri(1,479),y=ri(-15,174),s=1+i%3
  if(i%4===0)y=mod(y+t*speed*(s+6),207)-15
  let a=[.24,.41,.6][s-1]
  if(s===3){glaze(x-1,y,dark,.4);glaze(x+1,y,light,.43);glaze(x,y+2,light,.35)}
  for(let k=0;k<1+(i%4?0:s);k++)glaze(x,y-k,dark,a*.74)
  glaze(x,y+1,light,a)
 }
}
function breeze(t,density,x,y,w,h,c=0xfbc28c){
 seed=728
 for(let j=0;j<density;j++){
  let u=x+mod(ri(0,w)+sin(t*.66+j)*8+(j%3)*t*.6,w),v=y+mod(ri(0,h)-t*(1+j%3)*.73,h)
  glaze(u,v,c,.1+abs(sin(t*.58+j))*.69)
 }
}
function windowBar(x,w=9){
 box(x-2,0,w+4,172,K);box(x,0,w,172,0x542b46)
 box(x+1,0,2,172,0x311f3c);box(x+w-2,0,1,172,0xe78051)
}
function dotLight(x,y,k=1){
 halo(x,y,17,14,hot,.65*k);oval(x,y,4,3,mix(0xb04941,0xffc350,k));box(x-2,y-1,4,2,L)
}
function flame(x,y,t,w=6){
 let k=R(w*.5*sin(t*3.6)+sin(t*5)*1.2)
 poly(0xff6d2d,x-w,y,x+k,y-3*w,x+w,y-1,x,y+3)
 oval(x,y-2,w,w,sand);oval(x,y-1,w-2,w-2,L)
 halo(x,y-5,39,43,0xff8419,.39+.08*cos(2*t))
}
function spoolRoll(x,y,r,c,k=0){
 oval(x,y,r,r,B);oval(x,y,r-2,r-2,c)
 for(let j=0;j<8;j++){
  const a=j*TAU/8+k
  oval(x+sin(a)*r*.65,y+cos(a)*r*.65,R(r*.22),R(r*.22),K)
 }
 oval(x,y,R(r*.18),R(r*.18),K);oval(x,y,R(r*.08),R(r*.08),air)
}
function sideBolt(x,y,c=dusk){oval(x,y,3,3,K);oval(x,y-1,2,2,c);line(x-1,y-1,x+1,y-2,B)}
function sceneBox(x,y,w,h,l,c,k=I){
 box(x-w,y-h,w*2,h*2,k)
 box(x-w+2,y-h+2,w*2-4,h*2-4,c)
 box(x-w+3,y-h+3,w*2-6,1,l)
}
function dowel(x,y,u,v,w,c){
 let steps=max(1,R(max(abs(u-x),abs(v-y))))
 for(let i=0;i<=steps;i++)oval(lerp(x,u,i/steps),lerp(y,v,i/steps),w,w,c)
}
