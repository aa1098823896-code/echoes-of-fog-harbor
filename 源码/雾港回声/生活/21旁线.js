// 蓝线是对接线本身的选择。红线仍有三种去向。暂插、换人和拔线都不记账。
const inviteKind=(d,n)=>n==null?-1:partyLines[d-1][0][0]===n?0:partyLines[d-1][1][0]===n?1:-1
const joinedAs=k=>k===0?'作伴':'作证'
const partyFor=d=>g.decisions[d]?.guest
const partyDays=(k=null)=>CASaccepted().filter(d=>partyFor(d)&&(k===null||partyFor(d).k===k)).sort((a,b)=>g.decisions[a].at-g.decisions[b].at||a-b)
const offerPrice=(k,friend)=>k===1?6:friend?0:-4
function lineOffer(d,n){
 const k=inviteKind(d,n)
 if(k<0)return null
 const friend=k===0&&standing(n)>=2
 return {n,k,friend,money:offerPrice(k,friend)}
}
function callBill(d,k,n){
 const guest=lineOffer(d,n)
 const plus=guest?.k===1?.8:guest?.k===0?-.6:0
 const raw=exposedBy(k)+plus
 const heat=casual()?g.heat:clamp(0,g.heat+(raw>0&&g.gear.screen?raw*.7:raw),10)
 const price=paidFor(d,k)+(guest?.money||0)
 const trust=[2,1,-1][k]+Number(guest?.k===0)
 return {guest,raw,price,trust,heat,diff:floor(heat*10)-floor(g.heat*10),covered:k===1&&kioskCoins()>0}
}
function noteVisit(d,bill){
 const a=bill.guest
 if(g.network.patch)delete g.network.patch[d]
 if(g.resumePatch===d)delete g.resumePatch
 if(!a)return
 const r=RNAME(a.n),j=joinedAs(a.k)
 g.decisions[d].guest=a
 g.favor[a.n]=standing(a.n)+1
 remember(a.n)
 if(a.k===0)g.trust++
 log('蓝线　'+r+'来'+j+(a.friend?'，免车费':''),3)
}
// 按实际办理顺序记下，补查过的案子在后，不倒写人情。
const guestLine=d=>{
 const a=partyFor(d)
 return a?partyLines[d-1][a.k][2]:''
}
function savePlugs(s){
 const t=(g.network.patch??={})
 if(s.n==null&&s.aux==null)delete t[s.d]
 else t[s.d]={n:s.n??null,aux:s.aux??null}
}
function checkWires(a){
 const t=a.network.patch
 if(a.resumePatch!=null&&(!inDay(a.resumePatch)||!t?.[a.resumePatch]||a.final||a.end||a.report||a.work))return false
 if(t!=null&&!numbered(t,1,a.day,(v,d)=>{
  if(!isObj(v)||!a.puzzles[d]?.solved||a.decisions[d])return false
  return (v.n===null||[...caseOf(d).conn,-2].includes(v.n))&&(v.aux===null||inviteKind(d,v.aux)>=0)&&(v.n!==null||v.aux!==null)
 }))return false
 return Object.entries(a.decisions).every(([id,x])=>{
  const u=x.guest
  if(u===undefined)return true
  return isObj(u)&&inFlat(u.n)&&intFit(0,u.k,1)&&inviteKind(+id,u.n)===u.k&&typeof u.friend==='boolean'&&(!u.friend||u.k===0)&&u.money===offerPrice(u.k,u.friend)
 })
}
function callShortBill(b){
 const delta=x=>x>0?'+'+x:String(x)
 return b.price+' 元　信任 '+delta(b.trust)+(casual()?'':'　暴露 '+delta(b.diff))
}
function callSideText(a){
 if(!a)return '没接蓝线'
 return RNAME(a.n)+'来'+joinedAs(a.k)+'　'+(a.friend?'老交情免车费':a.k===0?'车费 4 元':'稿费 6 元')
}

