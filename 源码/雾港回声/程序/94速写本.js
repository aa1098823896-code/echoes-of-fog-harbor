// 房间里看的是现场，册子里收的是小满的随手画。每次只登记第一次看见的地点和时刻。
const sketched=(c,k)=>g.visits.find(q=>q.c===c&&q.k===k)
const sketchFirst=c=>g.visits.find(q=>q.c===c)?.k??0
function sketchBook(c=episode().cam,k=sketchFirst(c)){
 go('sketchBook',{c,k,anchor:ui.t})
}
function leafThrough(s,dir=1){
 const a=g.visits,b=a.indexOf(sketched(s.c,s.k)),v=a[mod((b>=0?b:dir===1?-1:0)+dir,a.length||1)]
 if(v&&(s.c!==v.c||s.k!==v.k)){s.c=v.c;s.k=v.k;resetDrawing(s)}
}
function sketchGuide(c,k,u,v){
 const [a,b,w,h]=detailsOf(c)[k]
 const col=clamp(0,floor((a+w/2)*3/250),2),row=clamp(0,floor((b+h/2)*3/173),2)
 const hint=['左上','上方','右上','左边','正中','右边','左下','下方','右下'][row*3+col]
 // 三行三列只是方位，纸上不提前印出住户和证物。
 box(u,v,150,114,0xffedc0);outline(u+3,v+3,144,108,0xe7c593)
 center(u,v+10,150,'空着的第'+(k+1)+'页',P.coffee)
 const x=u+30,y=v+30
 for(let j=0;j<3;j++)for(let i=0;i<3;i++){
  const tx=x+30*i,ty=y+17*j
  outline(tx,ty,31,18,0xc0936d)
  if(i===col&&j===row){
   box(tx+1,ty+1,29,16,0xffdb9b);corners(tx+1,ty+1,29,16,P.mark,4)
   path(P.mark,tx+10,ty+5,tx+14,ty+8,tx+19,ty+13)
   path(P.mark,tx+11,ty+13,tx+14,ty+10,tx+20,ty+5)
  }
 }
 center(u,v+89,150,'去画面'+hint+'找一找',P.ink)
 tapeOn(321,21)
}
function sketchFrame(s){
 if(s.n!=null)return mod(s.n,pocket.ticks)
 if(ui.dim&&!s.animate)return 24
 return mod(floor((ui.t-(s.anchor??=ui.t))*12),pocket.ticks)
}
function stopDrawing(s,step=null){
 const n=sketchFrame(s)
 if(step!==null){s.n=mod(n+step,pocket.ticks);return}
 if(s.n!=null||ui.dim&&!s.animate){
  s.anchor=ui.t-n/12;s.animate=true;s.n=null
 }else s.n=n
}
function showSketch(s,v,x,y,fx=true){
 const {c,k,d,m}=v,n=sketchFrame(s)
 blit(pocket.cover(c,k,d,m,n),150,x,y,150,114)
 if(fx&&s.last!=null&&s.n==null&&(!ui.dim||s.animate)){
  const dt=mod(n-s.last,pocket.ticks)
  if(dt>0&&dt<7)for(const [sound,t] of pocket.cues(c,k)){
   const ago=mod(n-R(t*12),pocket.ticks)
   if(ago<dt)foley(sound,-.33,0,false,.71)
  }
 }
 s.last=n
}
function resetDrawing(s){
 s.n=null;s.last=null;s.anchor=ui.t;s.animate=false
}
function detailPage(s){
 const {c,k,d,m}=s
 const [a,b,w,h,n,str]=detailsOf(c)[k],blocked=shutterAt(c,d,m)
 const drawing=pocket.has(c,k)&&!(blocked&&!blocked.pass)
 const close=drawing&&!s.photo,seen=detailsOf(c).filter((_,j)=>inspectedAt(c,j)).length
 const flip=()=>{s.photo=!s.photo;resetDrawing(s);fx('mail')}
 slip(ROOM[c].spot+'　/　'+n,date(d)+' '+hm(m))
 sheetOf(51,63,165,140,0xffebc1)
 if(close)showSketch(s,s,58,70)
 else{
  const r=studio.drawCamera(c,d,m)
  const u=clamp(0,R(a+w/2-75),100),v=clamp(0,R(b+h/2-57),59)
  blit(r.image,250,58,70,150,114,u,v)
  if(!(blocked&&!blocked.pass))corners(58+a-u,70+b-v,w,h,0xffefbe)
 }
 tapeOn(105,56)
 if(drawing){
  let turn=hit('turn',51,63,165,140,close?'看当时的现场':'看小满的速写',flip)
  if(turn)corners(57,69,152,116,P.mark,4)
  type(61,187,close?'小满的速写':'现场',P.coffee)
  type(139,187,close?'翻到现场':'翻看速写',turn?P.ink:P.mark)
  poly(turn?P.ink:P.mark,194,190,194,197,199,193)
 }else type(58,187,'现场记录',P.coffee)
 if(close){
  const paused=s.n!=null||ui.dim&&!s.animate
  const press=hit('play',58,70,23,20,paused?'让速写动起来':'停在这一格',()=>stopDrawing(s),'button',{nudge:x=>stopDrawing(s,x)})
  box(58,70,19,16,press?P.mark:C.base)
  if(paused)poly(C.white,65,73,65,82,71,77)
  else for(let x of [64,69])box(x,74,2,8,C.white)
 }
 text(232,67,str,193,P.ink,5)
 dotted(232,146,192,P.faint)
 type(232,155,RNAME(c),P.coffee)
 right(423,155,'细看 '+seen+' / 3',P.mark)
 const hidden=buriedAt(c,k)
 if(normal()&&hidden!==-1&&!g.end&&!g.final){
  key('radio',231,180,191,21,'刻着 '+dialNum(offshore[hidden][2])+'　去调台',()=>go('radio',{n:radioMemory()}),'blue')
 }else if(knowHome(c))type(232,183,'又多了解了一个人。',P.blue)
 else if(hidden!==-1)type(232,183,'这里刻着 '+dialNum(offshore[hidden][2]),P.blue)
 if(!g.end&&!g.final){
  key('person',50,215,80,21,'那个人',()=>openPerson(c))
  key('jot',134,215,83,21,'抄进手记',()=>go('scratch',{draft:n+'　'+str}))
 }else type(51,219,'画在 '+date(d),P.coffee)
 if(!s.album)key('book',223,215,87,21,'速写本',()=>sketchBook(c,k),'blue')
 key('go',318,214,108,22,s.album?'翻回册子':'继续观察',back,'red')
}
panels.sketchBook=s=>{
 ledgerBook();leaveX(439,13)
 const {c,k}=s,i=floor(c/4),cap=district(daysSeen()),mark=sketched(c,k)
 function choose(j,o=sketchFirst(j)){if(c!==j||k!==o){s.c=j;s.k=o;resetDrawing(s)}}
 const change=dir=>{let a=mod(i+dir,cap+1);choose(a*4)}
 type(43,34,'小满的速写本',P.mark,1,117)
 right(220,34,g.visits.length+' / 144',P.coffee)
 type(43,56,DIST[i].area,P.ink,1,70)
 key('prev',115,51,50,20,'上区',cap?()=>change(-1):null,'ghost')
 key('next',168,51,50,20,'下区',cap?()=>change(1):null,'ghost')
 for(let j=0;j<4;j++){
  const n=4*i+j,y=75+j*31,active=n===c
  const hot=hit('room'+j,43,y,176,29,'翻看'+ROOM[n].spot,()=>choose(n))
  if(hot||active)box(43,y,176,28,hot?P.ink:P.blue)
  type(48,y+7,ROOM[n].spot,hot||active?P.light:P.ink)
  for(let q=0;q<3;q++){
   const x=154+q*21
   const tip=inspectedAt(n,q)?detailsOf(n)[q][4]:'第'+(q+1)+'处'
   const square=hit('cell'+j+q,x-3,y+1,21,26,ROOM[n].spot+'　'+tip,()=>choose(n,q))
   box(x,y+6,15,16,active||hot?P.coffee:P.faint);box(x+1,y+7,13,14,P.light)
   if(inspectedAt(n,q)){box(x+2,y+8,11,9,(active&&q===k)?P.mark:0x885158);box(x+4,y+11,7,1,P.light);box(x+4,y+13,5,1,P.line)}
   if(square||active&&q===k)corners(x-2,y+4,19,20,hot||active?C.gold:P.mark,4)
  }
  if(!active)dotted(44,y+28,174,P.line)
 }
 type(44,208,'第 '+idFor(i)+' 区',P.coffee,0,83)
 const next=()=>leafThrough(s)
 key('later',131,205,87,21,'下一幅',g.visits.length>Number(!!mark)?next:null,'ghost')
 const list=detailsOf(c),u=267,v=29
 sheetOf(u-5,v-3,160,120,0xe2be93,c)
 if(mark&&pocket.has(c,k)){
  showSketch(s,mark,u,v,false);tapeOn(321,21)
  const enter=()=>go('corner',{...mark,album:true})
  if(hit('image',u,v,150,114,'看 '+list[k][4],enter))corners(u,v,150,114,C.white)
  key('go',362,207,70,21,'翻开',enter,'red')
 }else{
  sketchGuide(c,k,u,v)
  if(!g.end&&!g.final&&!g.report){
   const seek=()=>{
   const n=episode()
   if(district(n.day)===i){switchFeed(c%4);ui.inspect=true;ui.playing=false}
   else{const d=clamp(i*4+1,c+1,min(daysSeen(),i*4+4));moment(d,startAt(d),c);ui.inspect=true}
   }
   if(hit('image',u,v,150,114,'去'+ROOM[c].spot,seek))corners(u,v,150,114,P.mark)
   key('go',350,207,82,21,'回到房间',seek,'blue')
  }
 }
 list.forEach((a,j)=>{
  let y=152+j*18,q=sketched(c,j)
  let hot=hit('slip'+j,262,y,167,18,q?a[4]:'没画下的角落',()=>choose(c,j))
  if(j===k||hot)box(262,y,167,18,hot?P.ink:P.blue)
  type(267,y+3,q?a[4]:'未见',j===k||hot?P.light:P.coffee)
  if(q)right(425,y+3,hm(q.m),j===k||hot?P.light:P.mark)
 })
 if(mark)type(263,211,date(mark.d),P.coffee)
 else type(263,211,'细看日用品',P.coffee,0,84)
}

