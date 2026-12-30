// 长波的三盏旋镜。光从左侧射出，斜面朝向决定下一次落点。
function dishLeg(x,b,h,w,lit=true){
 for(let j of [-1,1])for(let k=0;k<3;k++){
  line(x+j*(w+k),b,x+j*k,b-h,ink)
  line(x+j*(w+k+1),b,x+j*k,b-h,0x793445)
 }
 for(let j=0;j<6;j++){
  const u=b-h+j*h/6,v=u+h/6,width=w*j/6,y=width+w/6
  line(x-width,u,x+y,v,0x301930);line(x+width,u,x-y,v,0x301930);box(x-y,v,2*y,2,0x381d39)
 }
 box(x-2,b-h-16,4,19,0x371935)
 for(let i=0;i<4;i++)box(x-4-i*2,b-h-9+i*5,9+i*4,1,0x412239)
 if(lit){oval(x,b-h-16,2,2,0xff5230);lampBloom(x,b-h-16,15,14,0xff4129,.43)}
}
function relayGlass(x,y,k,t,lit,i){
 let d=k?1:-1
 oval(x+1,y+2,23,23,ink);oval(x,y,21,21,0xc2714a);oval(x,y,19,19,0x412538);oval(x,y,16,16,0x241932)
 for(let j=0;j<12;j++)oval(x+18*cos(j*PI/6),y+18*sin(j*PI/6),1,1,0xbc8862)
 for(let j=-4;j<=4;j++)line(x-10+j,y-10*d,x+10+j,y+10*d,[ink,wood,honey,cream,0xbfa9b6,0xe8e6dc,0xa8cae7,0x6986ac,ink][j+4])
 for(let j of [-1,1]){oval(x+j*12,y+j*d*12,4,4,ink);oval(x+j*12,y+j*d*12,3,3,0xca6c3b)}
 if(lit){oval(x,y,3,3,0xffebb7);lampBloom(x,y,22,22,0xff9b36,.39)}
}
function rayRoad(x,y,u,v,t){
 const dark=0xe46032
 for(let j=-5;j<=5;j++){
  let a=u===x?j:0,b=y===v?j:0
  for(let k=0;k<=max(abs(x-u),abs(y-v));k++)glaze(x+Math.sign(u-x)*k+a,y+Math.sign(v-y)*k+b,dark,.5-abs(j)*.08)
 }
 line(x,y,u,v,0xffdf9c)
 for(let k=0;k<5;k++){let f=mod(t*.46+.22*k,1);oval(lerp(x,u,f),lerp(y,v,f),1,1,0xfffecc)}
}
roads[8]=(a,s,t,q)=>{
 skyRoad(8,t,303,53,134,21)
 // 弦月、广播桅杆和积水的屋面。
 oval(311,48,19,19,0x36305b)
 for(let j of [119,162,300,444])dishLeg(j,136,j===444?112:j===162?88:56,19,sin(t*3+j)>0)
 for(let i=0;i<3;i++)wire(0,4+i*13,501,-27+i*8,26+7*i,plum)
 paving(8,151,371);railing(0,139,480,20)
 const loc=[[230,117],[230,41],[376,41]],dir=a.dir||[1,1,0]
 const ok=dir.map((x,i)=>x===[0,0,1][i])
 const lit=[true,ok[0],ok[0]&&ok[1]],all=ok.every(Boolean)
 for(let [x,y] of loc){
  box(x-3,y,8,170-y,ink);box(x-2,y,2,170-y,0xbb623f)
  streetCrate(x-19,155,41,18)
 }
 phoneBox(s,16,15,t,true);mechanic(278,172,t,-1,all)
 panel(75,107,31,19,ink,0xefa955,0x652939,plum)
 oval(105,117,7,10,ink);oval(105,117,4,8,0xffca7e);lampBloom(104,117,23,27,0xffac53,.5)
 for(let j=0;j<3;j++)if(lit[j]){
  const [x,y]=loc[j],[u,v]=ok[j]?loc[j+1]||[376,112]:[[230,194],[133,41],[376,-5]][j]
  rayRoad(x,y,u,v,t)
  if(!ok[j]){oval(u,v,2,2,0xffde73);lampBloom(u,v,26,28,0xff5630,.32)}
 }
 rayRoad(106,117,230,117,t)
 for(let j=0;j<3;j++){
  const [x,y]=loc[j]
  relayGlass(x,y,dir[j],t,lit[j],j)
  roadPart(s,'mirror'+j,[x-23,y-23,47,47],'转动第 '+(j+1)+' 块镜面',()=>{
   const d=[...dir];d[j]=1-d[j];a.dir=d
   fx('tick')
   if(d.join('')==='001')roadSolved(s)
  })
 }
 box(373,96,6,12,ink)
 oval(376,99,7,7,ink);oval(376,99,5,5,all?0xfff2a4:0x56304a)
 if(all)lampBloom(376,99,48,41,0xff9d55,.59)
 panel(311,106,130,52,ink,0xda863f,0x432a3e,plum)
 center(311,112,130,'检修班签到',C.gold)
 panel(321,128,110,23,ink,0x8b4a4e,all?0xffcb6b:0x241629,plum)
 center(321,133,110,all?'林鹭　〇一九':'等候光讯',all?ink:0x926071)
 if(all)lampBloom(376,139,83,30,0xffdd75,.2)
 explain(s,'让公话亭的光打到右边签到牌上的圆孔。点击转动三面镜子，入射角等于反射角。','点左下那块，光就会往上走。再让上面两块分别把光折向右边和下方。')
}
function pineRoad(x,y,h,dark,lit){
 box(x-2,y-h,4,h,dark)
 for(let j=0;j<4;j++){
  let w=R((.08+j*.05)*h),v=y-h+R(j*h*.16),b=v+R(.38*h)
  poly(dark,x,v,x-w,b-2,x-2,b-6,x+w,b+1)
  poly(lit,x,v,x-w+1,b-3,x-4,b-8)
 }
}
function summit(t,y){
 seed=4412
 for(let j=0;j<4;j++){
  let col=[0xd4816c,0x94536b,0x5b3859,0x352c47][j]
  const base=x=>R(y+j*23+15*cos(x*.027+j*2)+26*sin(x*.014-j*7)+10*cos(x*.064-j*6))
  for(let x=0;x<480;x++)box(x,base(x)+ri(0,2),1,194,col)
  for(let x=0;x<480;x+=3)if(ri(0,2))poly(col,x,base(x),x+2,base(x)-ri(3,10),x+4,base(x)+3)
  for(let k=0;k<15;k++){
   let x=ri(0,462),v=base(x)+ri(4,16)
   box(x,v,7,5,col);box(x+1,v,2,2,0xffc267)
  }
 }
}
function enamelPail(x,y,k,b,t,hot){
 const cap=[8,5,3][k],h=cap*12,w=29+k*-3,color=[0xbb4030,0x4a6792,0xc48736][k],white=0xffd7a3
 const m=y-h
 for(let i=0;i<3;i++){
  for(let j=0;j<28;j++){
   let a=j/28*PI,d=(j+1)/28*PI,r=w-3
   line(x-r*cos(a),m-3-r*sin(a)+i,x-r*cos(d),m-3-r*sin(d)+i,i===1?white:ink)
  }
 }
 for(let j=-w;j<=w;j++){
  let e=abs(j),c=e>w-3?ink:e>w-7?color:e>w-10?white:0x512b41
  box(x+j,m,1,h,c)
 }
 oval(x,m,w,6,ink);oval(x,m,w-2,5,white);oval(x,m,w-5,4,0x2e1a31)
 box(x-w,y-2,2*w+1,5,ink);box(x-w+2,y-3,2*w-3,3,color)
 const level=y-R(12*b)
 if(b>0){
  for(let v=level;v<y-3;v++)box(x-w+10,v,2*w-19,1,mix(0x7da1c8,0x46528b,(v-level)/max(1,y-3-level)))
  oval(x,level,w-10,3,0xa2cee1);box(x-w+13,level-1,w-9,1,0xfdf8c5)
 }
 for(let j=1;j<cap;j++){
  let v=y-j*12
  box(x-w+4,v,9+(j%2?0:3),1,ink)
 }
 panel(x-23,y+5,47,18,ink,white,hot?0xa8362e:0x342036,plum)
 center(x-22,y+8,45,b+' / '+cap,white)
 if(hot)corners(x-w-4,m-8,2*w+9,h+33,C.gold)
}
roads[9]=(a,s,t,q)=>{
 skyRoad(9,t,203,43,137,22);summit(t,68)
 for(let x of [28,91,132,437,465])pineRoad(x,131,ri(71,131),0x20182e,0x543048)
 paving(9,134,215);wire(0,11,269,29,17,ink)
 phoneBox(s,17,15,t)
 mechanic(151,174,t,-1,a.pick!=null)
 serviceCase(115,178)
 for(let j=0;j<4;j++)beam(182,147+j*12,298,11,ink,j%2?0x54263a:0x7b4039,wood,honey)
 let pots=a.pots||[8,0,0],from=a.pick,cap=[8,5,3],X=i=>237+i*92
 for(let i=0;i<3;i++){
  let x=X(i),y=155
  enamelPail(x,y,i,pots[i],t,from===i)
  roadPart(s,'bucket'+i,[x-36,y-cap[i]*12-18,73,cap[i]*12+43],(from==null?'提起':from===i?'放下':'倒进')+cap[i]+' 升桶',()=>{
   if(from==null){
    if(!pots[i])return roadNo(s,'这里一滴也没有。')
    a.pick=i;fx('press');return
   }
   if(i===from){a.pick=null;return}
   if(pots[i]===cap[i])return roadNo(s,'这只桶装满了。')
   const next=[...pots],n=min(pots[from],cap[i]-pots[i])
   next[i]+=n;next[from]-=n
   a.pots=next;a.pick=null
   s.pour={from,to:i,t:ui.t};fx('press')
   if(next.join('')==='440')roadSolved(s)
  })
 }
 if(s.pour&&!ui.dim){
  const f=ui.t-s.pour.t,v=s.pour
  for(let j=0;j<23;j++){
   let a=f*2.2-j*.04
   if(a<0||a>1)continue
   const x=lerp(X(v.from),X(v.to),a),y=155-12*lerp(cap[v.from],cap[v.to],a)-54*sin(a*PI)
   box(x-2,y-1,5,4,0x7097cc);box(x-1,y-2,2,2,0xffe9b1)
  }
 }
 explain(s,'学校和机房各要四升水。先点要提起来的桶，再点另一只。倒到桶空或装满才能停，水不能洒。','八倒五，五倒三，三倒八。再把五里剩下的两升倒进三。八倒五，五倒三，三倒八。')
}
