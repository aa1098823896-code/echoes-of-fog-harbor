// 查号台可选的实物比对。点两下或拉一根线，有效落点记在本局剪贴簿里。口信与已办案件都不替换。
const matched=d=>g.network?.lace?.[d]
const sewn=d=>!!matched(d)?.done
const threadCount=()=>Object.values(g.network.lace||{}).filter(z=>z.done).length
const canSew=()=>normal()&&!g.report&&!g.final&&!g.end
const isNeedle=(v,i)=>v.ids[i]!=null&&v.pins[i]&&inBox(folio.get(v.ids[i]).rect,...v.pins[i])
const joinedPin=(v,d)=>missingIndex(d,v.ids)===-1&&isNeedle(v,0)&&isNeedle(v,1)
function validPins(a){
 const data=a.network?.lace
 if(data===undefined)return true
 return ['normal','hard','calm'].includes(a.mode)&&numbered(data,1,a.day,(v,d)=>{
  const c=caseOf(d)
  return !!(isObj(v)&&typeof v.done==='boolean'&&Array.isArray(v.ids)&&v.ids.length===2&&v.ids[0]!=null&&v.ids[0]!==v.ids[1]&&Array.isArray(v.pins)&&v.pins.length===2&&fitNum(v.at,timeVal(d,startAt(d)),timeVal(a.day,a.m))&&v.ids.every((n,i)=>{
   const pin=v.pins[i]
   if(n===null)return pin===null
   return c.ids.includes(n)&&a.seen[n]&&a.seen[n].at<=v.at&&(pin===null||nums(pin,2,0,175)&&pin[1]<116)
  })&&(!v.done||a.folders[d]&&a.folders[d].at<=v.at&&joinedPin(v,d)))
 })
}
function openThread(d,priority=[]){
 if(!normal()||d>g.day)return
 const avail=found(d),v=matched(d)
 if(!avail.length)return go('replay',{d})
 const items=uniq([...(v?.done?v.ids:[]),...priority,...(v?.ids||[]),...avail]).filter(n=>avail.includes(n))
 const ids=[items[0],items[1]??null],pins=ids.map(n=>v?.pins[v.ids.indexOf(n)]??null)
 go('thread',{d,ids,pins,lit:false})
}
function setThread(s){
 if(sewn(s.d)||!canSew())return
 const lace=g.network.lace??={}
 lace[s.d]={ids:[...s.ids],pins:copy(s.pins),at:now(),done:false}
}
function placePin(s,j,pin){
 if(sewn(s.d)||s.ids[j]==null||!canSew())return
 s.pins[j]=pin;s.error='';ui.note='';fx('press');setThread(s)
}
function pinNext(s,j){
 let n=found(s.d).find(x=>!s.ids.includes(x))
 if(n==null||sewn(s.d)||!canSew())return
 s.ids[j]=n;placePin(s,j,null);fx('key')
}
function threadTest(s){
 const {d,ids}=s
 if(sewn(d))return go('directory',{d})
 if(!canSew())return back()
 if(ids[1]==null)return go('replay',{d})
 const t=registerCues[d],wrong=missingIndex(d,ids)
 let fail=msg=>{s.error=msg;fx('fail')}
 if(!s.pins.every(Boolean))return fail('每张图都要选一处。用鼠标牵线，或在左右两件东西上各点一下。')
 if(wrong!==-1)return fail(wrong?t.second:t.first)
 if(!isNeedle(s,0)||!isNeedle(s,1)){
  const i=isNeedle(s,0)?1:0
  return fail('再看'+(i?'右':'左')+'边的'+F(ids[i]).name+'。找找能说明「'+folio.get(ids[i]).caption+'」的地方。')
 }
 if(!g.folders[d]&&!fileIndex(d,ids))return
 setThread(s);matched(d).done=true;s.lit=false;s.error=''
 log('红线　'+caseOf(d).title,3);fx('win')
}
