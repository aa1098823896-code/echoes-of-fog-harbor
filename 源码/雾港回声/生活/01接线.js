// 住房、卷宗、信誉和地方广播相互影响。补查可以救回主案，失效的私人约定不会倒流。
const paidFor=(d,pick)=>[13,18,32][pick]+nightEarning(pick)+(found(d).length===3?5:0)+(g.gear.receipt?3:0)-(d<g.day?6:0)
const exposedBy=pick=>[.25,kioskCoins()?0:visitChoice(12)===0?.74:1.55,-2.3][pick]
const portName=i=>i>=0?ROOM[i].name:({'-1':'雾港晚报','-2':'电话局','-3':'家属会','-4':'港务台','-5':'听证席','-6':'工友会','-7':'电台'})[i]
const portAddress=i=>i>=0?ROOM[i].spot:({'-1':'登报','-2':'归档','-3':'公议','-4':'公告','-5':'公开','-6':'联名','-7':'广播'})[i]
const sortedPorts=c=>[c.base,c.base+1,c.base+2,c.base+3].filter(n=>n!==c.lead).concat(c.conn[1],-2)
const pathFor=(c,n)=>n===c.conn[0]?0:n===c.conn[1]?1:n===-2?2:-1
const outcomes=i=>Object.keys(g.decisions).map(Number).filter(d=>district(d)===i)
const checked=i=>outcomes(i).length
const crossed=i=>g.cross[i]?.good===true
const sharing=i=>g.errands[i]?.good===true
const chapterFound=i=>checked(i)>=2
const openSecrets=i=>checked(i)>=3||checked(i)>=2&&(crossed(i)||DIST[i].jobs.filter(sharing).length>=2)
function addHeat(v,why){
 if(casual())return
 let before=g.heat
 g.heat=clamp(0,g.heat+(v>0&&g.gear.screen?v*.7:v),10)
 if(before<7&&g.heat>=7){
  letter('房东','有人在抄门牌','街口那辆面包车又来了。把暴露降到80 以下，交班时别让他们逮住。可以去电车站绕路，也可以把案卷归档。','city')
 }
}
function handleDecision(d,pick,aux=null){
 if(g.end||!g.puzzles[d]?.solved||answered(d)||!intFit(0,pick,2)||!normal()||aux!=null&&inviteKind(d,aux)<0)return
 const c=caseOf(d),a=c.ways[pick],districtID=district(d)
 const destination=[...c.conn,-2][pick],r=ROOM[c.lead]
 const bill=callBill(d,pick,aux),price=bill.price,earlier=chapterFound(districtID),secret=openSecrets(districtID)
 save('decision')
 g.decisions[d]={pick,to:destination,at:now(),d:g.day,m:g.m,paid:price,all:found(d).length===3,after:false}
 if(pick===0){g.help++;g.trust+=2}
 if(pick===1){g.publicity++;g.trust++}
 if(pick===2){g.profit++;g.trust-=1}
 balance(price,'转接 '+portName(destination))
 const cover=bill.covered
 addHeat(bill.raw,'接线')
 noteVisit(d,bill)
 if(cover){g.counts.cover=(g.counts.cover||0)+1;g.decisions[d].covered=true;log('公话币挡下了公开转述的暴露',3)}
 g.favor[c.lead]=(g.favor[c.lead]||0)+[2,1,-1][pick]
 if(destination>=0){
  remember(destination)
  g.favor[destination]=(g.favor[destination]||0)+1
 }
 log(r.name+' → '+portName(destination)+'　'+a.text,3)
 if(pick===1)g.press.unshift({d,title:c.title,body:a.reply})
 if(!earlier&&chapterFound(districtID)){
  let z=DIST[districtID];letter('失物库',z.area+'　领物条',z.found,'district',districtID)
 }
 if(!secret&&openSecrets(districtID))sealTape(districtID)
 g.job=g.day;ui.review=null;ui.playing=false;ui.quad=false;ui.side=null;ui.history=[['watch',{}]]
 go('consequence',{d,just:true},true)
 fx('press');fx('win',.2);fx('ring',.65)
 // 多出来的那一响。声音是旁证，纸上有完整线索。
 foley('stamp',-.3,1.06,true,.35)
}
function sealTape(i){
 if(g.books.includes(i))return
 g.books.push(i)
 const a=DIST[i]
 letter('林鹭留音','录音 '+zero(i+1)+'　'+a.title,a.seal,'district',i)
 log('复原录音 '+zero(i+1)+'　'+a.title,3)
}
function followUps(final=false){
 for(let [n,h] of Object.entries(g.decisions)){
  if(h.after||(!final&&h.d>=g.day))continue
  const c=caseOf(+n),a=c.ways[h.pick]
  const extra=h.guest?'\n\n'+RNAME(h.guest.n)+'捎了话\n“'+guestLine(+n)+'”':''
  letter(RNAME(c.lead),'回信　'+c.title,a.later+extra,'consequence',+n)
  h.after=true
 }
}

