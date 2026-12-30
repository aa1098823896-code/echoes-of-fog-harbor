const sets=Object.create(null)
function stagePlan(c){return sets[c]}
function makeSet(c,theme,light,window,anchors,stations,looks,back,front){
 if(sets[c]||anchors.length!==4||stations.length<3)throw Error('镜头登记 '+c)
 sets[c]={theme,light,window,anchors,stations,looks,back,front}
}
function workPath(c,d){
 const k='new-'+c+'-'+d
 if(routeCache.has(k))return routeCache.get(k)
 const phone=phoneStop(c)
 const points=sets[c].stations.map(p=>p[2]==='call'?phone:p),path=[]
 const main=points[0],other=points[1],rest=points[2],watch=points[3]||other
 const breakAt=[rest[0],rest[1],'drink']
 const shifts=[main,other,main,watch,main,breakAt,other,main,watch,rest,phone,main]
 const dayPlan=[...shifts,...[rest,breakAt,watch],...shifts,phone,rest,other,watch]
 let m=397-(c*5+d*13)%28,prev=main,step=0
 while(m<1460){
  let p=wrap(dayPlan,step*([1,3,5][mod(c+d,3)])+c*7+homeDay(d)*2)
  if(!step)p=main
  if(step>0&&p[0]===prev[0])p=step%2&&p[0]!==rest[0]?rest:p[0]!==main[0]?main:other
  if(m>690&&m<759||m>1112&&m<1143)p=step%2?breakAt:rest
  let [x,dir,pose]=p
  let time=step<2?26:18+mod(17*c+31*d+step*step*7+step*13,31)
  let walk=max(.65,abs(x-prev[0])/22+.48)
  let a=m+walk,b=a+time
  path.push({x,dir,pose,a,b})
  prev=p;m=b;step++
 }
 // 把自然作息中的短段替换为有来有去的现场动作。起讫处预留脚步，人物不会在物件出现时瞬移。
 for(let e of FACTS.filter(f=>f.day===d&&f.cam===c).sort((a,b)=>a.m-b.m)){
  const lead=e.m-3,end=e.m+min(18,e.span*.47)
  let lo=lead-8,hi=end+8
  const left=path.filter(p=>p.a<lo).map(p=>({...p,b:min(p.b,lo)}))
  const right=path.filter(p=>p.b>hi).map(p=>({...p,a:max(hi,p.a)}))
  const pick=sets[c].cues?.[e.place]??(e.link==='side'?1:e.order===0?0:e.order===1?1:2)
  const [x,dir,pose]=points[pick]||points[0]
  let pre=left.at(-1),post=right[0]
  if(pre)pre.b=max(pre.a,lead-max(.8,abs(pre.x-x)/24+.4))
  if(post)post.a=min(post.b,end+max(.8,abs(post.x-x)/24+.4))
  path.splice(0,path.length,...left,{a:lead,b:end,x,dir,pose},...right)
 }
 routeCache.set(k,path)
 return path
}
function residentsAt(c,d,m){
 const id=c+2,path=workPath(c,d),t=m+mod(c*7,33)*.37
 let index=path.findIndex((a,j)=>m<=a.b||j===path.length-1)
 let next=path[index],last=path[index-1]||next,walk=m<next.a&&last!==next?strideAt(last,next,m):null
 let turn=false,dir=walk?Math.sign(next.x-last.x)||next.dir:next.dir
 let x=walk?.x??next.x,y=142,post=walk?'walk':next.pose
 const blend=walk?0:min(ramp(m,next.a,next.a+.72),ramp(m,next.b,next.b-.65)),sit=post==='seat'?blend:post==='type'&&c===41?blend*.59:0
 const q={i:id,person:c,x,y,t,elapsed:walk?0:m-next.a,remaining:walk?0:next.b-m,dir,post,walk,turn,sit,blend,progress:walk?walk.f:ramp(m,next.a,next.b),step:walk?.step||0,speaks:voiceHere(d,m,c)}
 workTurn(q,path[index-1],next,path[index+1],m)
 if(post==='call')q.localLine=dayReceiver(c,q)
 return [q]
}
const useHands=new Set(['dip','wheel','feel','stitch','slice','serve','weigh','fold','iron','fan','knock','clean','raise','pluck','paint','dial','pour','sort','aim','dance','lift','tug','bell','shovel','tap','toast','stamp','tray','stretch','hush','sew'])
function armDetail(a,sign,cx,cy,sx,sy){
 const k=a.post,d=a.dir,s=sin(a.t*2.8+sign*.24),h=cos(a.t*1.4),r=max(0,s)
 if(k==='photo'){
  let left=sign*d
  if(a.wave&&sign>0)return [sx+12*d,sy+1,cx+d*(17+R(3*sin(a.t*3))),cy-12+R(2*h)]
  if(a.hold&&sign>0)return [sx+d*7,sy+10,cx-6*d,cy+12]
  if(a.link&&sign>0)return [sx+d*10,sy-3,cx+22*d,cy+2]
  return [sx+6*left,sy+10,cx+left*(9+R(h)),cy+21]
 }
 if(a.errand){
  const offered=sign>0?a.offer:0
  if(sign>0)return [sx+R(d*5),sy+12,cx+d*(13+R(offered*4)),cy+17-R(offered*8)+R(1.1*s)]
  if(!a.walk&&a.offer>.4)return [sx+R(d*2),sy+10,cx+d*11,cy+14]
 }
 if(!useHands.has(k))return
 let dx=15+sign*3,dy=12+sign*2,elbow=5,drop=12
 if(k==='dip'){dx=14+R(h*3);dy=sign>0?7+R(6*s):13;elbow=6}
 if(k==='wheel'||k==='dial'){dx=15+R(3*h);dy=sign>0?-7+R(5*s):8;elbow=8;drop=6}
 if(k==='feel'||k==='tap'){dx=15+R(4*s);dy=12+R(2*sin(a.t*7));elbow=6}
 if(k==='stitch'||k==='sew'){dx=sign===1?14+R(6*h):13;dy=sign===1?6-R(max(0,s)*6):8}
 if(k==='slice'||k==='knock'){dy=sign===1?6-R(r*10):14;dx=sign===1?13:18;elbow=7}
 if(k==='serve'||k==='weigh'||k==='tray'){dx=13+sign*4;dy=9+R(2*h)+sign;elbow=5}
 if(k==='fold'||k==='sort'){dx=sign>0?16+R(3*s):14;dy=10+R(3*h)}
 if(k==='iron'||k==='clean'){dx=14+R(6*s);dy=sign<0?13:11;elbow=3+R(h*3)}
 if(k==='raise'||k==='pluck'||k==='paint'){dx=12+R(4*h);dy=sign>0?-8+R(4*s):6;drop=5}
 if(k==='pour'){dx=sign===1?9:17;dy=sign===1?3+R(s*3):12}
 if(k==='fan'){dx=10+R(7*h);dy=sign>0?-6+R(s*5):9}
 if(k==='aim'){dx=sign===1?9:13;dy=sign===1?-7:-4;drop=5}
 if(k==='dance'){dx=sign*13+R(7*h);dy=-3+R(sign*9*h);elbow=sign*9;drop=1}
 if(k==='lift'||k==='shovel'||k==='tug'){dx=11+sign*5+R(s*4);dy=sign*6+4+R(5*h)}
 if(k==='bell'){dx=sign>0?11:6;dy=sign>0?-13+R(s*5):17;drop=2}
 if(k==='toast'){dx=9+sign*3;dy=6-R(13*ramp(h,.1,.95));drop=9}
 if(k==='stamp'){dx=14+sign*2;dy=sign<0?14:12-R(r*9)}
 if(k==='stretch'){dx=sign*7;dy=-15;drop=-6;elbow=sign*6}
 if(k==='hush'){dx=sign<0?8:5;dy=sign>0?-6:7;drop=10}
 return [sx+R(d*elbow),sy+R(drop),cx+d*dx,cy+dy]
}
function handDetail(a,x,y){
 const d=a.dir,s=sin(a.t*2.8),k=a.post,[coat,shade,hi,pants,accent,hair,skin]=suits[a.i]
 if(k==='photo'){
  if(a.wave){box(x-2,y-4,5,5,skin);box(x-2,y-6,1,4,skin);box(x,y-7,1,5,skin);box(x+2,y-5,1,5,skin);box(x-1,y-1,3,1,putty)}
  if(a.i===50){panel(x-4,y-3,12,10,ink,putty,0x302336,0x614752);oval(x+2,y+1,4,4,putty);oval(x+2,y+1,3,3,ink);p(x+1,y,cream)}
  if(a.i===59){line(x,y,x-14,y+18,ink);box(x-2,y,4,3,putty)}
  return
 }
 if(a.errand){heldParcel(a,x,y);return}
 if(a.blend<.34||!useHands.has(k))return
 const tip=(u,v,c)=>line(x,y,x+d*u,y+v,c)
 if(k==='dip'){
  tip(6,7,ink);tip(5,8,putty);tip(8,7,0xf1b15f);box(x+6*d-4,y+8,9,4,0xe69260)
  if(s<.1){box(x+6*d-3,y+9,6,2,0x672435);p(x+6*d,y+10,cream)}
 }else if(k==='stitch'||k==='sew'){
  tip(3,-4,putty);line(x+3*d,y-4,a.x+12*d,a.y-44,0xffab86)
  box(a.x+12*d-5,a.y-44,11,5,accent)
 }else if(k==='slice'){tip(1,4,putty);box(x+2*d-5,y+3,10,4,0xc9c9bd);box(x-3,y+6,7,1,cream)}
 else if(k==='serve'||k==='tray'){box(x-9,y-1,19,2,ink);oval(x,y-5,6,4,putty);oval(x,y-7,7,2,0xdd7a34)}
 else if(k==='knock'){tip(4,-8,wood);box(x-3+d*4,y-10,9,4,0x7a6771)}
 else if(k==='iron'){box(x-5,y+2,15,4,0x392548);box(x-4,y+4,14,2,0xbda777)}
 else if(k==='fan'){tip(5,-4,wood);oval(x+5*d,y-7,6,6,putty);line(x+4*d,y-8,x+6*d,y-5,0xcf5331)}
 else if(k==='pluck'){tip(4,0,0xc47536);oval(x+d*6,y-2,2,2,0xff8d38)}
 else if(k==='paint'){tip(5,-7,cream);box(x+d*5-1,y-9,3,4,accent)}
 else if(k==='pour'){oval(x,y-2,5,6,0xa65539);tip(8,-1,putty);if(s<.24)line(x+8*d,y-1,x+8*d,y+6-R(3*s),0xf8c679)}
 else if(k==='aim'){panel(x-4,y-6,10,7,ink,putty,0x3f3343,shade);oval(x+6*d,y-2,3,4,ink);p(x+6*d,y-4,cream)}
 else if(k==='tug'||k==='bell')line(x,y,x+5*d,0,0xb97c50)
 else if(k==='shovel'&&a.person!==37){tip(7,15,wood);tip(-6,-12,putty);box(x+7*d-5,y+13,11,6,0x797480)}
 else if(k==='lift'){tip(6,-8,putty);box(x+4*d-3,y-11,7,5,accent)}
 else if(k==='stamp'){box(x-1,y+1,4,5,0x502035);box(x-4,y+4,9,3,0xb63534)}
 else if(k==='fold'||k==='sort'||k==='weigh')box(x+2*d-5,y-1,10,6,hi)
 else if(k==='toast'){box(x-2,y-4,6,6,accent);box(x-2,y-5,6,1,putty)}
 else if(k==='clean'){oval(x,y+2,6,2,0xf0c8a5);box(x-3,y+2,3,1,accent)}
 else if(k==='wheel'||k==='dial')box(x-1,y-1,3,2,putty)
}

