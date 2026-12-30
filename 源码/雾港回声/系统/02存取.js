let autoGame=null
const PREFIX='fogport.echo.4.'
const slots=['auto','one','two','three','dawn','decision']
const localCache=new Map()
let writable=true
function persist(id,value){
 if(ui.drill)return
 localCache.set(id,JSON.stringify(value))
 try{localStorage.setItem(PREFIX+id,localCache.get(id))}catch{writable=false}
}
function restore(id){
 try{return JSON.parse(localCache.get(id)??localStorage.getItem(PREFIX+id))}catch{writable=false;return null}
}
function storePrefs(){
 let p=Object.fromEntries(Object.keys(defaultOptions).map(k=>[k,ui[k]]));p.audio=ui.want
 persist('prefs',p)
}
function restorePrefs(){
 const pref=restore('prefs')||{}
 for(let k of Object.keys(defaultOptions))if(typeof pref[k]==='boolean'&&typeof defaultOptions[k]==='boolean'&&k!=='audio')ui[k]=pref[k]
 for(let k of ['mask','volume','foley','halo','music'])if(Number.isInteger(pref[k]))ui[k]=clamp(0,pref[k],100)
 if([0,1,2].includes(pref.filter))ui.filter=pref.filter
 if([0,5,10,15,20].includes(pref.curve))ui.curve=pref.curve
 ui.want=pref.audio!==false
 restoreGame()
}
const isObj=v=>v&&typeof v==='object'&&!Array.isArray(v)
const intFit=(a,x,b)=>Number.isInteger(x)&&x>=a&&x<=b
const inDay=d=>intFit(1,d,CASES.length),inFlat=n=>intFit(0,n,ROOM.length-1)
function validRun(a){
 try{
  if(!isObj(a)||a.v!==4||!Object.hasOwn(paperModes,a.mode)||!inDay(a.day)||!inDay(a.job)||
    !inFlat(a.cam)||areaBase(a.day)!==areaBase(a.cam+1)||!Number.isFinite(a.m)||a.m<startAt(a.day)||a.m>endAt(a.day))return false
  const template=fresh(a.mode)
  for(let [k,v] of Object.entries(template)){
   let n=a[k]
   if(Array.isArray(v)?!Array.isArray(n):isObj(v)?!isObj(n):v!==null&&(typeof v!==typeof n||typeof v==='number'&&!Number.isFinite(n)))return false
  }
  return checkProfile(a)
 }catch{return false}
}
function getSlot(id){
 const a=restore(id)
 return validRun(a)?a:null
}
function restoreGame(){
 autoGame=getSlot('auto')
 ui.inMenu=true
 const keys=restore('prefs')?.keys
 if(isObj(keys)){
  const fresh={}
  for(let [n,,fallback] of commands){
   const x=keys[n]
   if(typeof x==='string'&&x.length===1&&!/[1-4]/.test(x))fresh[n]=x
  }
  if(new Set(commands.map(([id,,v])=>fresh[id]||v)).size===commands.length)ui.keys=fresh
 }
}
function save(slot='auto'){
 if(ui.drill||!g||ui.inMenu||!slots.includes(slot))return
 if(slot==='auto')ui.last=performance.now()
 g.savedAt=Date.now()
 const atJack=ui.page==='wire'?ui.s:ui.page==='vault'?ui.history.findLast(([pg])=>pg==='wire')?.[1]:null
 if(atJack&&g.network.patch?.[atJack.d]&&!g.end&&!g.final&&!g.report)g.resumePatch=atJack.d
 else delete g.resumePatch
 const ticket=ui.page==='carriage'?ui.s:ui.history.findLast(([pg])=>pg==='carriage')?.[1]
 if(ticket&&!ticket.reader&&onCar(ticket.i)?.vote!==3&&onCar(ticket.i)&&!g.report&&!g.final&&!g.end)g.resumeCar=ticket.i
 else delete g.resumeCar
 const was=writable
 persist(slot,g)
 if(slot==='auto')autoGame=JSON.parse(localCache.get(slot))
 if(was&&!writable)tell('当前浏览器不能写入进度。请在存档页导出。',7)
}
function loadRun(a){
 if(!validRun(a))return tell('进度不完整，保留当前记录。')
 g=copy(a);resetUI();ui.inMenu=false
 ui.page='watch'
 if(g.end)go('ending',{},true)
 else if(g.report)go('report',{},true)
 else if(g.work)go('work')
 else if(g.threat)go('notice')
 else if(g.final)go('last',{stage:0},true)
 else if(normal()&&g.resumePatch)openWire(g.resumePatch)
 else if(normal()&&g.resumeCar===district(g.day)&&onCar(g.resumeCar)&&onCar(g.resumeCar).vote!==3)go('carriage',{i:g.resumeCar,reader:false,show:null,begin:ui.t})
 else if(canGuideFirst()&&ui.apprentice&&g.network.shortDesk!==false)enterFirst()
 else if(g.mode==='editor')go(g.plan.test?'airdesk':'editor')
 else if(g.mode==='extra')go('airdesk')
 else go('watch')
 if(!g.end&&!g.final&&!g.report&&!g.work&&normal()&&ui.page==='watch')tell(date(g.day)+' '+hm(g.m)+'　已暂停')
 save()
}
function writeTape(name,z){
 const result=new Blob([JSON.stringify(z,null,1)],{type:'application/json'})
 let a=document.createElement('a')
 a.href=URL.createObjectURL(result);a.download=name+'.json';document.body.appendChild(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
let tapeTurn=0
function readTape(fn){
 const n=++tapeTurn,seen=ui.jumps
 const active=()=>n===tapeTurn&&ui.jumps===seen
 ui.note='';ui.until=0
 const a=document.createElement('input')
 a.type='file';a.accept='.json,application/json'
 a.onchange=async()=>{
  let f=a.files?.[0]
  if(!f)return
  try{
   if(f.size>2500000)throw Error('体积过大')
   const item=JSON.parse(await f.text(),(k,v)=>{
    if(k==='__proto__'||k==='constructor'||k==='prototype')throw Error('不是游戏文件')
    return v
   })
   if(active())fn(item)
  }catch{if(active())tell('读不了这张带子。原有进度保留。')}
  paint()
 }
 a.click()
}
function importRun(){
 readTape(a=>{
  if(!validRun(a))throw Error('无效的带子')
  ask('读入'+date(a.day)+'的进度？','只替换自动进度，你自己存下的三盘不受影响。',()=>loadRun(a),'读入')
 })
}


