machine('counter','证词质询',()=>({quote:-1,item:-1}),(v,q,c)=>{
 sheetOf(36,54,240,150,0xf3d397,3)
 type(46,61,'选出矛盾的证词',P.mark,0,219)
 for(let i=0;i<3;i++){
  let y=80+23*i
  let hot=hit('quote'+i,45,y,216,22,q[1][i],()=>v.quote=i)
  let active=v.quote===i
  if(hot||active)box(45,y,216,22,active?P.blue:0xffba75)
  const claim=(i+1)+'  '+q[1][i],ink=active?0xffeac5:P.ink
  const stamp=active&&langBook?min(57,locWidth(lineString('异议'),true))+6:0
  if(!langBook||!twoLineKey(52,y,202-stamp,22,claim,ink,true))type(52,y+4,claim,ink,0,202-stamp)
  if(active)right(254,y+4,'异议',C.gold,57)
 }
 dotted(46,150,219,P.faint);type(46,155,'用哪件原物反驳？',P.mark,0,219)
 c.ids.forEach((n,i)=>{
  let label=F(n).name
  let a=43+75*i
  key('arg'+i,a,172,71,24,label,()=>{v.item=i;fx('press')},v.item===i?'red':'paper')
 })
},(v,q)=>v.quote===q[2]&&v.item===q[3],(v,q,c)=>['右边的原件可以打开读，先确定哪一句与已经知道的事直接冲突。','要推翻一句话，就找一件当时留下来的物证。试读「'+F(c.ids[q[3]]).name+'」。','第 '+(1+q[2])+' 句与「'+F(c.ids[q[3]]).name+'」不相容。'],(v,q)=>v.quote!==q[2]?'这句话没有被直接推翻。':'还缺一件能证明你说法的原件。')
// 结账前取出玩家最近三次真实转接。空行显示总局旧底单。翻看旧案时题面不会跟着新账变化。
function oldAccounts(d){
 const archive=[['前任甲',16,2],['前任乙',24,1],['前任丙',18,2]]
 let hist=Object.entries(g.decisions).filter(([k])=>+k!==d).sort((a,b)=>b[1].at-a[1].at||+b[0]-+a[0])
 let recent=hist.slice(0,3).map(([k,a])=>[RNAME(+k-1),a.paid,a.to>=0?2:1])
 return recent.concat(archive).slice(0,3)
}
const auditTotal=rows=>String(sum(rows.map(x=>x[1]))).padStart(3,'0')+sum(rows.map(x=>x[2]))
machine('tally','对账日',(_q,c)=>({rows:oldAccounts(c.day),n:[0,0,0,0]}),(v,q,c)=>{
 sheetOf(37,52,243,94,0xffdfa9)
 const div=langBook?[133,199]:[110,194],payEdge=langBook?192:178
 type(46,59,'委托人',P.ink,0,83);right(payEdge,59,'工资',P.ink,55);right(263,59,'新址',P.mark,59)
 for(let i=0;i<3;i++){
  const [name,paid,targets]=v.rows[i],y=80+i*21
  dotted(46,y-4,223,P.faint)
  type(46,y,name,P.coffee,0,83)
  right(payEdge,y,paid+' 元',P.blue,55)
  right(262,y,targets+' 笔',P.mark,58)
 }
 for(let x of div)line(x,57,x,140,P.faint)
 type(39,168,'合计',C.text,0,34)
 for(let i=0;i<4;i++){
  let a=77+33*i+(i===3?44:0)
  let change=d=>()=>{v.n[i]=mod(v.n[i]+d,10);fx('tick')}
  let hot=hit('sum'+i,a,152,31,51,['百','十','个','新址'][i]+'位，点一下增加，右键减少',change(1),'button',{right:change(-1)})
  panel(a,152,31,51,ink,0x916457,0x492f36,0x321525)
  micro(a+13,157,'+',C.gold)
  numberRoll(a+3,164,v.n[i],hot,25)
  let minus=hit('sub'+i,a,189,31,15,'减一',change(-1))
  box(a+12,195,7,2,minus?C.white:C.light)
 }
 // 右侧只有一个登记位。长单位用数字符号，指向符号仍可读到完整单位。
 for(const [x,w,name,sign] of [[181,35,'元','¥'],[257,23,'笔','#']]){
  if(langBook&&locWidth(lineString(name),true)>w){
   type(x,170,stampWide+sign,C.gold);langHint(x,166,w,22,lineString(name))
  }else type(x,170,name,C.gold,0,w)
 }
},v=>v.n.join('')===auditTotal(v.rows),v=>{
 let a=auditTotal(v.rows)
 return ['查最近三次转接，没做满三次时补上旧底单。两个数分开相加，按数字增加。','前三个滚轮填总工资，空的位数留零。最后一个填新址合计。','工资 '+a.slice(0,3)+' 元，登记过 '+a[3]+' 笔新址。']
},v=>v.n.slice(0,3).join('')===auditTotal(v.rows).slice(0,3)?'工资对了，看看右边的新址。':'按上面三行实领工资加总，别减去你花过的钱。')

