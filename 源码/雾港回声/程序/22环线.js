// 地图用格号记录路线。中断点保留上一步，允许撤销和重走。
const mapDirs={'上':-5,'下':5,'左':-1,'右':1}
function mapPath(a,str){
 const path=[a]
 for(let d of str)path.push(path.at(-1)+mapDirs[d])
 return path
}
machine('map','沿线寻址',()=>({route:''}),(v,q)=>{
 const u=k=>54+mod(k,5)*29,b=k=>67+floor(k/5)*29
 const route=mapPath(q[1],v.route),last=route.at(-1)
 sheetOf(39,52,148,147,0xe8c294)
 for(let i=0;i<25;i++){
  const x=u(i),y=b(i),blocked=q[3].includes(i)
  box(x-13,y-13,26,26,[0xe0b583,0xd8ad87,0xd5aa7f,0xe4c597][i%4])
  if(i%5<4)line(x,y,x+29,y,0x846675)
  if(i<20)line(x,y,x,y+29,0x846675)
  if(blocked){
   box(x-10,y-10,20,21,0x795567)
   for(let k=0;k<3;k++)for(let j=0;j<3;j++)box(x-7+5*k,y-6+5*j,3,3,0xca8860)
  }else{
   oval(x,y,5,5,P.coffee);oval(x,y,4,4,0xffe5a9)
   let move=Object.keys(mapDirs).find(s=>last+mapDirs[s]===i&&abs(u(i)-u(last))<32)
   if(move&&v.route.length<q[2].length){
    let over=hit('pin'+i,x-13,y-13,27,27,'朝'+move+'走',()=>{v.route+=move;fx('tick')})
    corners(x-11,y-11,22,22,over?0xeb3d26:P.blue,4)
   }
  }
 }
 for(let j=1;j<route.length;j++){
  let p=route[j-1],a=route[j]
  for(let t=-1;t<=1;t++)line(u(p)+t,b(p)+t,u(a)+t,b(a)+t,P.mark)
 }
 box(u(q[1])-4,b(q[1])-4,9,9,P.ink)
 oval(u(last),b(last),8,8,P.mark);oval(u(last),b(last),4,4,0xffeaac)
 type(198,60,'逐格标点',C.gold,0,78)
 text(198,langBook?76:80,'按相邻路口前进。',78,C.light,3,langBook?12:15)
 type(198,115,v.route.length+' / '+q[2].length+' 步',C.white,0,78)
 text(198,133,langBook?[...v.route].map(k=>({上:'↑',下:'↓',左:'←',右:'→'})[k]).join(''):v.route,77,C.gold,3,13)
 deckKey('undo',196,178,78,'退一步',()=>v.route=v.route.slice(0,-1))
},(v,q)=>v.route===q[2],(v,q)=>['亮点是起点，蓝框是下一步能走的路。按路标走。','先走「'+q[2].slice(0,3)+'」，再找余下的转弯。','从起点开始走，'+q[2]+'。'],'还原的路线和证词有出入。')
machine('roster','排班印板',()=>({rows:[-1,-1,-1]}),(v,q)=>{
 panel(33,53,245,153,0x211926,0xffc28a,0xe8c399,0x855446)
 for(let j=0;j<3;j++){
  let x=115+j*53
  center(x,62,50,q[3][j],P.coffee)
  line(x-3,58,x-3,193,P.faint)
 }
 for(let i=0;i<3;i++){
  let y=81+37*i
  type(43,y+10,q[1][i],P.ink)
  line(39,y-2,271,y-2,P.faint)
  for(let j=0;j<3;j++){
   let x=115+53*j
   const hot=hit('assign'+i+'-'+j,x,y,48,33,q[1][i]+'　'+q[3][j],()=>{
    let active=v.rows[j]===i
    v.rows=v.rows.map(n=>n===i?-1:n);v.rows[j]=active?-1:i;fx('press')
   })
   if(hot)corners(x+1,y+1,45,29,P.ink)
   if(v.rows[j]===i){oval(x+23,y+16,14,14,P.mark);oval(x+23,y+16,12,12,0xe8c399);center(x,y+10,48,'值',P.mark)}
   else if(v.rows[j]!==-1||v.rows.includes(i))line(x+12,y+16,x+34,y+16,P.faint)
  }
 }
},(v,q)=>v.rows.every((n,i)=>q[2][i]===n),(v,q)=>['按格子盖章，每行、每列各一枚。','先确认'+q[3][0]+'对应的是'+q[1][q[2][0]]+'。',q[3].map((n,i)=>n+'配'+q[1][q[2][i]]).join('，')+'。'],'有人的轮值和证词矛盾。')
const pipeGoal=q=>q[1]==='a'?[1,2,3,0]:q[1]==='b'?[2,1,0,3]:[0,2,1,3]
// 四节弯管，缺口对应上右、右下、下左、左上。起点终点铜柱涂上不同色。
function pipeStations(q){
 return q[1]==='a'?[[2,3],[3,1]]:q[1]==='b'?[[0,3],[1,1]]:[[0,0],[2,2]]
}
function pipeConnected(state,q){
 let {row}=state,ports=pipeStations(q),[at,from]=ports[0],ids=[]
 for(let i=0;i<4;i++){
  if(ids.includes(at)||at<0||at>3)break
  const n=row[at],a=mod(n+1,4)
  if(n!==from&&a!==from)break
  ids.push(at)
  let out=n===from?a:n
  if(out===1&&at%2||out===3&&!(at%2))break
  at+=[-2,1,2,-1][out];from=mod(out+2,4)
 }
 return ids
}
machine('pipes','铜管回路',q=>({row:q[1]==='a'?[0,3,0,2]:[2,0,3,2]}),(v,q)=>{
 const x=i=>103+mod(i,2)*69,y=i=>92+floor(i/2)*68
 const uv=(n,r)=>[[0,-r],[r,0],[0,r],[-r,0]][n],lit=pipeConnected(v,q)
 for(let j=0;j<4;j++){
  let a=x(j),b=y(j)
  let hot=hit('elbow'+j,a-33,b-33,66,66,'向右转一格',()=>{v.row[j]=mod(v.row[j]+1,4);fx('press')})
  panel(a-34,b-34,68,68,C.black,0x785464,hot?0x593649:0x302638,0x281c2b)
  for(let k of [-1,1])screwAt(a+k*25,b+k*25)
  let colors=[0x1b1425,0xaa5c3e,lit.includes(j)?C.gold:0xe09958,lit.includes(j)?0xfff9c9:0xb87049]
  for(let t=0;t<colors.length;t++){
   let r=[10,8,6,2][t],c=colors[t]
   for(let k=0;k<2;k++){
    let [u,w]=uv(mod(v.row[j]+k,4),34)
    box(a+min(0,u)-(u?0:r),b+min(0,w)-(w?0:r),abs(u)||2*r+1,abs(w)||2*r+1,c)
   }
   oval(a,b,r,r,c)
  }
 }
 pipeStations(q).forEach(([i,dir],j)=>{
  let [a,b]=uv(dir,44)
  let u=x(i)+a,m=y(i)+b
  panel(u-9,m-8,18,16,C.black,C.gold,0xb67947,0x2d1930)
  lampEye(u,m,!j||benches.pipes.ok(v,q),j?C.gold:0xff5c34)
 })
 text(222,62,'转动弯头',55,C.light,2)
 text(222,98,'红灯进，暗灯出。',54,C.white,5)
 type(223,169,lit.length+' / 4',C.gold)
},(v,q)=>v.row.every((n,j)=>n===pipeGoal(q)[j]),(v,q)=>['从红灯开始，让每个弯头的开口贴住下一格。','四格全部要用上。亮色段表示已经通电。','左上、右上、左下、右下依次朝 '+pipeGoal(q).map(n=>['上右','右下','下左','左上'][n]).join('、')+'。'],'还有弯头没接好。留意出入口。')

