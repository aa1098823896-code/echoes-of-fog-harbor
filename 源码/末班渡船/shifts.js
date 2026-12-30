
// 行程直接给出每一站的停留段，行走由相邻两站之间的真实空档决定。
// 人在某处放下物件后，另一间房绝不出现同一人或同一只箱子。
const routeCache=new Map()
function routeFor(i,c,d){
 const key=i+'-'+c+'-'+min(d,5)
 if(routeCache.has(key))return routeCache.get(key)
 const s=[]
 function stay(a,b,x,dir,pose){s.push({a:sceneTime(a),b:sceneTime(b),x,dir,pose,from:a,to:b})}
 function enter(a,x){stay(a,a,x,x>125?-1:1,'enter')}
 function leave(b,x){stay(b,b,x,x>125?1:-1,'leave')}
 if(i===1){
  enter(368,-24)
  stay(395,428,95,-1,'listen')
  stay(434,455,139,1,'scope')
  stay(462,480,100,-1,'write')
  stay(486,502,100,-1,'seat')
  stay(509,521,139,1,'drink')
  stay(529,561,162,-1,'read')
  stay(583,626,97,-1,'tune')
  stay(642,662,139,1,'scope')
  stay(679,709,d===3?78:100,-1,d===3?'count':'listen')
  stay(731,763,123,-1,'drink')
  if(d===2){
   stay(800,885,48,-1,'repair');stay(898,975,48,-1,'listen')
  }else{
   stay(786,843,140,1,'scope');stay(872,947,97,-1,'seat')
  }
  stay(993,1025,99,-1,'read')
  stay(1037,1051,140,1,'scope')
  stay(1055,1072,161,1,'look')
  stay(1080,1096,100,-1,'write')
  stay(1102,1117,101,-1,'tune')
  stay(1123,1136,139,1,'drink')
  if(d===3){
   stay(1146,1175,99,-1,'listen');stay(1178,1194,99,-1,'tune')
   stay(1195,1286,99,-1,'listen')
  }else{
   stay(1141,1163,139,1,'scope');stay(1169,1193,98,-1,'tune')
   stay(1194,1233,98,-1,'seat');stay(1253,1295,139,1,'read')
  }
  stay(1320,1340,157,1,'look')
  stay(1354,1395,165,1,d===1?'flash':'call')
  stay(1406,1422,98,-1,'listen')
  leave(1438,-24)
 }else if(i===2){
  enter(388,-23)
  stay(402,438,78,-1,'punch')
  stay(443,466,116,1,'look')
  stay(471,483,152,1,'read')
  stay(489,545,111,1,d===2?'talk':'count')
  stay(562,607,81,-1,'punch')
  stay(627,657,115,1,'call')
  stay(670,700,157,1,'read')
  stay(722,780,108,-1,'drink')
  if(d===4){
   stay(817,968,157,1,'repair')
  }else{
   stay(802,861,85,-1,'seat');stay(884,950,147,1,d===3?'talk':'count')
   stay(972,1000,149,-1,'drink')
  }
  if(d===2){
   stay(1028,1104,108,1,'count');stay(1106,1127,108,1,'read');stay(1129,1159,108,1,'count')
  }else if(d===1){
   stay(1034,1060,111,1,'look');stay(1066,1084,82,-1,'write')
   stay(1086,1115,82,-1,'punch')
   stay(1117,1135,82,-1,'read');stay(1137,1154,82,-1,'write')
  }else{
   stay(1029,1059,121,1,'count')
   stay(1067,1108,82,-1,'punch')
   stay(1110,1142,82,1,'talk')
   stay(1147,1160,82,-1,'call')
  }
  stay(1170,1190,83,-1,'seat')
  stay(1200,1240,83,1,'call')
  stay(1276,1325,146,-1,'read')
  stay(1340,1395,156,1,'look')
  stay(1409,1417,188,1,'count')
  leave(1432,276)
 }else if(i===3){
  enter(405,276)
  stay(422,463,176,-1,'read');stay(467,488,143,1,'seat')
  stay(497,530,119,-1,'type')
  stay(534,553,120,-1,'proof')
  stay(561,620,120,d===2?1:-1,d===2?'talk':'read')
  stay(626,657,120,d===3?1:-1,d===3?'talk':'proof')
  stay(682,715,164,1,'call')
  stay(744,798,131,-1,'drink')
  if(d===4){
   stay(813,850,132,-1,'read')
  }else stay(827,861,118,-1,'type')
  stay(877,937,130,1,'seat')
  stay(960,982,116,-1,'proof')
  stay(1008,1040,128,1,'write')
  stay(1042,1061,128,1,'call')
  stay(1063,1120,118,d===1?1:-1,d===1?'talk':'type')
  stay(1123,1141,118,-1,'proof')
  stay(1144,1162,118,1,'talk')
  stay(1165,1198,119,-1,'read')
  stay(1202,1253,119,-1,'type')
  stay(1280,1317,145,1,'seat')
  stay(1343,1374,166,1,'call')
  leave(1391,275)
 }else if(i===4){
  if(d===2&&c===2){
   enter(482,277);stay(498,500,151,-1,'talk')
   stay(501,535,151,-1,'carry');leave(544,277)
  }else if(d===2&&c===3){
   enter(549,277);stay(563,564.99,183,-1,'carry')
   stay(565,615,183,-1,'talk');stay(615.01,621,183,-1,'carry');leave(636,276)
  }else if(d===4&&c===2){
   enter(1089,277);stay(1099,1163,134,-1,'wave');stay(1166,1204,132,-1,'talk')
   stay(1210,1234,119,-1,'call');leave(1256,277)
  }
 }else if(i===5){
  if(d===1&&c===3){enter(1056,274);stay(1064,1116,170,-1,'talk');stay(1119,1158,167,-1,'watch');leave(1168,274)}
  if(d===3&&c===2){enter(873,276);stay(891,946,203,-1,'talk');stay(951,991,204,-1,'watch');leave(1010,273)}
  if(d===3&&c===3){enter(591,276);stay(609,647,172,-1,'talk');leave(665,276)}
  if(d===4&&c===1){enter(414,274);stay(429,544,204,-1,'call');leave(557,274)}
  if(d===4&&c===3){enter(717,-27);stay(744,840,71,1,'watch');leave(867,-27)}
 }
 routeCache.set(key,s)
 return s
}
// 一只脚踩住地面时，另一只脚绕过支撑点。起终点都在量好的整格步幅上。
function strideAt(a,b,t){
 const distance=b.x-a.x,n=max(1,R(abs(distance)/11)),step=distance/n
 const u=sat((t-a.b)/(b.a-a.b)),alpha=.105
 const f=(u<alpha?u*u/(2*alpha):u>1-alpha?1-alpha-(1-u)**2/(2*alpha):u-alpha*.5)/(1-alpha)
 const phase=clamp(0,f*n,n-.000001),k=floor(phase),s=phase-k
 const planted=R(a.x+step*(k+.5)),swing=R(a.x+step*(k-.5+ease(s)*2))
 const swingHeight=R(5*sin(PI*s))
 const leftFirst=step>0?1:0
 const contacts=k%2===leftFirst?[[planted,0],[swing,swingHeight]]:[[swing,swingHeight],[planted,0]]
 return {x:R(a.x+step*phase),contacts,step:phase*.5,stride:cos(phase*PI),bob:-R(1.5*sin(s*PI)),f}
}
function actorAt(i,c,d,m,t){
 if(i===5&&d===4&&((c===1&&!visited('bribe',d,m))||(c===3&&!visited('sold',d,m))))return
 const s=routeFor(i,c,d),y=i===4?145:i===5?144:142
 if(!s.length||t<s[0].a||t>=s.at(-1).b)return
 for(let k=0;k<s.length-1;k++){
  const a=s[k],b=s[k+1],past=s[k-1]
  if(t>a.b&&t>=b.a)continue
  const dir=Math.sign(b.x-a.x)||a.dir
  const pre=past&&(Math.sign(a.x-past.x)||past.dir)
  let turn=(pre&&pre!==a.dir&&t-a.a<.11)||(dir!==a.dir&&a.b-t<.13&&t<=a.b)
  const onPost=t<=a.b||b.x===a.x
  const fraction=ramp(t,a.a,a.a+.48)*ramp(t,b.a,b.a-.48)
  let walk=!onPost?strideAt(a,b,t):null
  const x=walk?.x??a.x
  if(x<-17||x>267)return
  let pose=onPost?a.pose:'walk'
  if(walk&&i===4&&d===2&&(a.pose==='carry'||c===3&&a.pose==='enter'))pose='carry'
  if(i===1&&pose==='repair'&&visited('repair',d,m))pose='look'
  if(i===3&&visited('sold',d,m)&&['proof','type'].includes(pose))pose='read'
  let direction=onPost?a.dir:dir
  if(i===4&&d===2&&pose==='carry'&&walk?.f<.16&&a.pose==='carry')direction=a.dir
  const blend=onPost?min(ramp(t,a.a,a.a+.42),ramp(t,a.b,a.b-.42)):0
  return {i,x,y,dir:direction,post:pose,t,walk,turn:!walk&&turn,sit:pose==='seat'?blend:0,blend,step:walk?.step||0,progress:fraction}
 }
}
function actorsHere(cam,d,m){
 const t=sceneTime(m)
 if(cam===0){
  let who=camera.state(t,d)
  return [{i:0,x:who.x,y:140,post:'home',dir:who.dir,t}]
 }
 return [cam,4,5].map(i=>actorAt(i,cam,d,m,t)).filter(Boolean)
}
