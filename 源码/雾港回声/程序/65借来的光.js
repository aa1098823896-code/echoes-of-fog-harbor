// 借来的光。每件实物各有一套动作，重来恢复原样，提示只解释手上这件。
handCraft[0]=(a,s)=>{
 const t=ui.dim?.5:ui.t
 const iron=0x3e2634,oil=0xb15732,flame=0xffda86
 // 弧形马灯投影
 for(let y=29;y<217;y++)box(19,y,244,1,gradient([[29,0x4f2d39],[98,0x804133],[170,0x693531],[216,0x301e32]],y))
 for(let y=45;y<215;y+=36){box(19,y,244,1,0x57273a);box(19,y+1,244,1,0x985037)}
 poly(0xd77a41,77,95,224,36,223,170,77,137)
 lampBloom(179,103,90,68,0xffb642,.42)
 panel(111,33,141,142,0x371b28,0xf8a54c,0x502634,0x693131)
 for(let j=0;j<3;j++){
  const x=179+mod(a[j]-[2,0,3][j]+2,4)*17-34,y=39+j*43
  const h=handOp('bar'+j,114,y,133,42,s,'抽动第 '+(j+1)+' 根铜条',()=>{a[j]=mod(a[j]+1,4);fx('tick')})
  for(let k=0;k<42;k++)box(115,y+k,132,1,mix(h?0xffffb6:0xffdf85,0xe88c49,(j*42+k)/130))
  box(177,y,5,2,0xfff7bd)
  if(j===0){
   path(iron,x,y+1,x,y+13);poly(oil,x+1,y+2,x+14,y+5,x+1,y+10)
   poly(iron,x-18,y+19,x,y+10,x+18,y+19)
   for(let l of [-13,-4,4,13])box(x+l-1,y+19,2,15,iron)
   box(x-18,y+33,37,3,iron);box(x-11,y+36,23,6,iron)
   oval(x,y+26,3,4,0xffffbd)
   for(let k of [-1,1]){line(x+k*16,y+22,x+k*30,y+17,whiteSun());line(x+k*16,y+29,x+k*30,y+33,whiteSun())}
  }else if(j===1){
   poly(iron,x-11,y,x+11,y,x+16,y+41,x-16,y+41)
   for(let u of [-6,5]){box(x+u-2,y+13,5,11,flame);box(x+u-2,y+17,5,1,iron)}
   poly(0xae4430,x-14,y+23,x+14,y+35,x+15,y+40,x-13,y+28)
  }else{
   poly(iron,x-16,y,x+16,y,x+21,y+35,x-21,y+35)
   box(x-4,y+21,9,16,flame);oval(x,y+21,4,3,flame)
   poly(iron,116,y+41,122,y+36,130,y+35,143,y+38,x,y+32,223,y+37,233,y+33,245,y+36,245,y+41)
  }
  if(h)corners(115,y,132,42,C.gold)
  box(225,y+15,18,12,iron);micro(229,y+18,'>>',flame)
 }
 function whiteSun(){return 0xffffc2}
 box(178,33,2,6,0xffefb6);poly(0xffefb6,175,170,179,166,183,170)
 // 铜壳和玻璃
 let x=61
 oval(x,177,36,8,0x291521)
 for(let i=0;i<2;i++){
  const h=19-i*2
  for(let j=0;j<130;j++){
   let v=PI*j/130
   p(x+R(h*cos(v)),72-R(39*sin(v)),i?brass:ink)
  }
 }
 panel(x-27,95,51,47,iron,brass,0xf5993e,oil)
 for(let j=-1;j<=1;j++)box(x+5+j*18,94,3,52,iron)
 oval(x,120,9,18,0xffbc45);oval(x+1,121,5,13+R(sin(t*5)*3),0xfffcc0)
 for(let k of [79,144]){
  chamfer(x-28,k,57,18,3,iron);chamfer(x-26,k+1,52,14,3,oil);box(x-20,k+2,35,2,brass)
  for(let i=-4;i<5;i++)box(x+i*5,k+7,3,4,iron)
 }
 poly(iron,x-28,80,x-18,65,x+19,65,x+26,80)
 box(x-15,69,23,1,brass);chamfer(x-34,158,69,17,5,iron);box(x-28,160,48,2,oil)
 lampBloom(62,115,36,39,0xff9c36,.32)
 center(18,193,245,'抽动铜条，拼出完整的灯塔',C.text)
}
handCraft[1]=(a,s)=>{
 const light=0xffedbe,road=0x4d3649
 for(let i=0;i<16;i++)box(21,31+i*12,239,1,0x543443)
 let pts=[139,103,115,77,91]
 const swap=(i,j)=>{
  if(!intFit(0,j,3))return
  ;[a[i],a[j]]=[a[j],a[i]]
  s.active=null;s.readout='';fx('mail')
 }
 for(let j=0;j<4;j++){
  const x=24+59*j,n=a[j],y=42-(s.active===j?7:0)
  let hot=handOp('strip'+j,x-2,y-3,59,151,s,'底片 '+(j+1),()=>{
   if(s.active==null)s.active=j
   else swap(s.active,j)
  },'wire',{drop:z=>{if(z.id.startsWith('strip'))swap(j,+z.id.slice(-1))}})
  box(x+1,y+4,57,144,0x170e1c);box(x,y,56,142,s.active===j||hot?brass:light)
  for(let k=0;k<6;k++){
   box(x+3+9*k,y+3,5,3,road);box(x+3+9*k,y+135,5,3,road)
  }
  for(let i=0;i<119;i++)box(x+2,y+9+i,52,1,gradient([[0,0x623954],[34,0xf57650],[64,0xffca78],[78,0x924454],[118,0x41203c]],i))
  seed=n+315
  if(n===2)oval(x+29,y+49,17,17,0xffe897)
  for(let i=0;i<52;i++){
   let b=R(lerp(pts[n],pts[n+1],i/51))-10
   let m=76+R(4*sin(i*.1+n*5.2))
   box(x+2+i,y+m,1,128-m,0x924457)
   if(i%3===0)box(x+2+i,y+ri(78,105),2,1,0xeb876d)
   box(x+2+i,y+b,1,129-b,road);box(x+2+i,y+b+3,1,2,0x654454)
   box(x+2+i,y+b-11,1,3,light)
   if(i%11===1)box(x+2+i,y+b-13,2,14,light)
  }
  if(n===0){
   poly(0x371c39,x+2,y+68,x+22,y+92,x+43,y+99,x+25,y+109,x+2,y+120)
   box(x+6,y+72,3,55,light);box(x+7,y+73,20,11,road);micro(x+11,y+76,'IN',brass)
  }
  if(n===3){
   box(x+45,y+45,3,36,light);panel(x+21,y+38,31,17,ink,brass,oxide,road);micro(x+28,y+44,'END',light)
  }
  if(n===1)for(let j=0;j<3;j++){
   const u=x+11+12*j,v=y+94+3*j
   box(u-2,v-15,6,15,0x2c2038);oval(u,v-17,4,4,0x2c2038);box(u-6,v-12,12,2,0x2c2038)
  }
  if(hot||s.active===j)corners(x-2,y-2,60,146,brass,7)
 }
 center(14,197,252,s.active==null?'拖动交换，也可以先后点两片':'再点另一片',C.gold)
}
handCraft[2]=(a,s)=>{
 const cups=[3,5]
 const draw=(id,x,y,w,n,cap)=>{
  const h=cap*18
  oval(x,y+4,w+12,9,0x1d0e19)
  oval(x+w,y-29,15,21,0x803b2e);oval(x+w,y-30,14,21,0xd77a46);oval(x+w,y-30,9,16,0x291d2c)
  chamfer(x-w-2,y-h-10,2*w+4,h+13,5,0x181022)
  chamfer(x-w,y-h-9,2*w,h+10,4,0xffc778)
  box(x-w+3,y-h-10,2*w-7,h+9,0xffebac)
  box(x+w-9,y-h-10,8,h+9,0xdf8653)
  box(x-w+4,y-18*n,2*w-13,18*n,0x4872ad)
  for(let i=0;i<n;i++){
   box(x-w+6,y-18*(i+1)+3,2*w-18,1,0x73abc4)
   box(x-w+8,y-18*i-8,2,5,0xbad7db)
  }
  oval(x,y-h-9,w+3,7,0xa9442b);oval(x,y-h-10,w+2,6,0xff7641);oval(x,y-h-10,w-2,4,0x794144)
  if(n)box(x-w+4,y-18*n,2*w-13,2,0xb8e1e2)
  for(let j=1;j<=cap;j++){
   const c=j===4?0xff8a3e:j<=n?0xffecbd:0x683239
   box(x+5,y-j*18,10,1,c);micro(x+17,y-j*18-2,String(j),c)
  }
  panel(x-19,y-15,38,14,0x713832,0xffdda1,0xf8a357,0xc06537)
  micro(x-11,y-10,n+' / '+cap,P.ink)
  handKey('add'+id,x-45,167,44,'装满',s,()=>{a[id]=cap;foley('pour',0,0,true)})
  handKey('empty'+id,x+1,167,44,'倒空',s,()=>{a[id]=0;foley('glass',0,0,true)})
  const pour=()=>{
   let other=1-id,amt=min(a[id],cups[other]-a[other])
   if(!amt){s.readout='先看看哪边有空位。';return}
   a[id]-=amt;a[other]+=amt;foley('pour',0,0,true);s.spilled=ui.t
  }
  handKey('decant'+id,x-45,192,90,id?'倒进小杯':'倒进大杯',s,pour,'lit')
  if(handOp('cup'+id,x-w-5,y-h-17,w*2+15,h+21,s,id?'大杯倒向小杯':'小杯倒向大杯',pour,'wire',{drop:z=>{if(z.id==='cup'+(1-id))pour()}}))corners(x-w-6,y-h-18,w*2+18,h+23,C.gold)
 }
 for(let x=15;x<=267;x+=13)box(x,155,10,6,0x60333c)
 draw(0,78,150,30,a[0],3);draw(1,198,150,39,a[1],5)
 micro(42,69,'03',C.gold);micro(154,37,'05',C.gold)
 type(39,39,'四格水',C.gold,2)
 path(0xf95b3d,140,78,147,78,143,74);path(0xf95b3d,147,78,143,82)
}
handCraft[3]=(a,s)=>{
 const x=140,y=106,r=73
 const edge=0xfaaf60,d=0x592d33,b=0x342433,bone=0xffe5a1
 oval(x,y+4,r+6,r+6,ink);oval(x,y,r+5,r+5,0xa04b34)
 oval(x,y,r+3,r+3,edge);oval(x,y,r,r,0xd37539)
 oval(x,y,r-5,r-5,d);oval(x,y,r-7,r-7,bone)
 for(let l=0;l<60;l++){
  let t=l*TAU/60
  line(x+R((60-(l%5?2:6))*sin(t)),y-R((60-(l%5?2:6))*cos(t)),x+R(62*sin(t)),y-R(62*cos(t)),d)
  if(l%5===0)center(x+R(46*sin(t))-10,y-R(46*cos(t))-6,20,String(l/5||12),b)
 }
 micro(x-20,y-27,'FOG PORT',d)
 oval(x,y+25,13,13,0xb57342);oval(x,y+25,12,12,bone)
 const s2=ui.dim?1:ui.t*TAU/60
 line(x,y+25,x+R(sin(s2)*10),y+25-R(cos(s2)*10),oxide)
 for(let [minute,k,len,w,c] of [[false,((a[0]%12)+a[1]/60)*TAU/12,33,3,0x342230],[true,a[1]*TAU/60,58,2,0xa22c22]]){
  let u=x+len*sin(k),v=y-len*cos(k)
  poly(c,x-w*cos(k),y-w*sin(k),u,v,x+w*cos(k),y+w*sin(k),x-7*sin(k),y+7*cos(k))
  line(x,y,u,v,c)
 }
 workNail(x,y,4)
 key('hour',20,89,39,36,'时',()=>{a[0]=a[0]%12+1;s.readout='';fx('tick')},'lit','小时加一')
 key('five',219,65,41,27,'+5',()=>{a[1]=mod(a[1]+5,60);s.readout='';fx('tick')},'lit','五分钟')
 for(let n of [-1,1])handKey('minute'+n,219,n===1?100:129,41,n===1?'+1':'-1',s,()=>{a[1]=mod(a[1]+n,60);fx('tick')})
 center(48,195,184,'交班　'+zero(a[0])+' : '+zero(a[1]),C.text,1)
}
