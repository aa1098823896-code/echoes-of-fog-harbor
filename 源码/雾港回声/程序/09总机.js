// 右侧五个插孔。接错可以听见另一位街坊的声音，只有扳下开关才写入决定。
function openWire(d){
 if(answered(d))return go('consequence',{d})
 if(!g.puzzles[d]?.solved)return openPuzzle(d)
 const p=g.network.patch?.[d]
 go('wire',{d,...p,voicing:p?.n!=null?0:p?.aux!=null?1:-1})
}
function patchCord(x,y,u,v,s,col=0xd33d27){
 let points=[]
 for(let i=0;i<=40;i++){
  let t=i/40,b=1-t
  points.push([x+(u-x)*(3*t*t-2*t*t*t),y*b+v*t+s*sin(t*PI)])
 }
 for(let [dx,dy,c] of [[1,4,0x170e1b],[-1,0,0x1a0f1d],[1,0,0x1a0f1d],[0,1,mix(col,0x271122,.65)],[0,0,col],[0,-1,mix(col,0xffc079,.5)],[0,-2,col]]){
  for(let j=1;j<points.length;j++)line(points[j-1][0]+dx,points[j-1][1]+dy,points[j][0]+dx,points[j][1]+dy,c)
 }
}
function socket(x,y,touched,on,lit=C.gold){
 for(let [r,k] of [[12,0x191221],[11,touched?C.white:0x8c5a44],[10,0xf1b15d],[8,0x653533],[7,0xca894d],[6,0x332333],[4,0x100e1d]])oval(x,y,r,r,k)
 if(on){
  plugAt(x,y,lit)
 }else{
  line(x-6,y-7,x-3,y-9,0xffe5a2);box(x+8,y+1,2,2,0x6a4331)
 }
}
function plugAt(x,y,col){
 oval(x,y,6,5,0x251727);oval(x,y,5,5,col);box(x-4,y,9,10,col);box(x-4,y+6,9,3,0x251d29)
 box(x-5,y+3,11,2,mix(col,C.white,.36));box(x-3,y,2,6,C.white);box(x+2,y,3,10,mix(col,C.black,.4))
}
function setPort(s,n){
 const d=s.d,c=caseOf(d)
 if(!sortedPorts(c).includes(n))return
 const z=Number(pathFor(c,n)<0),key=z?'aux':'n'
 s[key]=s[key]===n?null:n
 s.grab=null;s['drop'+z]=ui.t
 s.voicing=s[key]!=null?z:s.n!=null?0:s.aux!=null?1:-1
 fx(s[key]==null?'tap':'press')
 if(s[key]!=null)fx('short',.11)
 savePlugs(s)
 speak(wireMount(s,c).slice(0,2).join('。'))
}
function decide(s){
 const d=s.d,c=caseOf(d),n=s.n,k=pathFor(c,n),aux=s.aux
 if(k<0)return tell('先用红线选择收话人。')
 const a=c.ways[k],b=callBill(d,k,aux),r=b.guest
 const msg=['收件人得到原件，保留私线。',b.covered?'消耗一枚公话币，免去公开转述的暴露。':'公开消息，电话局会注意到。','交局归档，号码将被封存。'][k]
 const extra=r?(RNAME(r.n)+(r.k===0?(r.friend?'作伴，不收车费。':'作伴，扣四元车费。'):'署名作证，稿费六元。')):''
 ask(a.text+'？',msg+extra+'\n合计 '+callShortBill(b)+(ui.drill?'\n练习不会改变正式进度。':'\n转接前会自动备份。'),()=>handleDecision(d,k,aux),'接通'+portName(n),'换一条')
}
panels.wire=s=>{
 const c=caseOf(s.d)
 officeHead(s.d,c)
 patchContact(s,c)
 connectionDeck(s,c)
}
panels.consequence=s=>{
 if(s.just||s.recap)return turnInView(s)
 const d=s.d,c=caseOf(d),v=g.decisions[d],k=v.pick,a=c.ways[k],who=portName(v.to)
 const report=s.late??(v.after&&!s.just)
 slip(report?'后来的信':'接通回执',date(v.d)+'　'+hm(v.m))
 sheetOf(52,63,120,124,0xffebc4,2)
 photoClip(60,70,c.lead,d,min(endAt(d)-1,v.d===d?v.m:1280),103,84)
 tapeOn(87,57)
 center(55,164,114,RNAME(c.lead)+' → '+who,P.ink)
 if(hit('impact',55,64,115,121,'回访现场',()=>seeChange(d),'object'))corners(60,70,103,84,C.gold)
 if(v.after){
  key('visit',52,189,63,20,'回现场看',()=>seeChange(d),'blue')
  key('stand',118,189,54,20,'报亭',()=>go('newsstand',{d}),'ghost','那次接线以后，报亭来了一位客人')
 }else key('visit',52,189,120,20,'回访现场',()=>seeChange(d),'blue')
 type(187,61,c.title,P.ink,1)
 stampMark(347,57,['私线','转述','结档'][k])
 type(187,85,a.text,P.mark)
 if(v.guest)key('witness',343,81,83,20,'蓝线存根',()=>go('fellow',{d}),'blue')
 text(187,105,report?a.later:a.reply,237,P.ink,5)
 dotted(187,182,229,P.faint)
 const tape=recordShelf().includes(c.district)
 const origin=v.all?'三件齐全':guidedBy(d)?'凭口信':'两证核实'
 if(tape){
  type(188,190,v.paid+' 元　'+(v.covered?'借公话':origin),P.blue)
  key('shelf',326,186,101,21,'林鹭的留音',()=>recallTape(c.district),'ghost')
 }else type(188,190,'收到 '+v.paid+' 元　'+origin+(v.covered?'　借公话':''),P.blue)
 const j=ERRANDS[d-1],job=!g.errands[j.id]&&j.day<=g.day&&j.due>=g.day
 key('poster',48,219,78,20,v.after?report?'回执':'后续':'案卷',()=>v.after?s.late=!report:go('journal',{d}))
 key('check',136,219,97,20,job?'还有私事':'附近的人',()=>job?go('errand',{id:j.id}):go('district',{id:c.district}))
 key('backHome',241,219,83,20,'回现场',toWatch)
 key('go',332,217,96,22,answered(g.day)?'休息交班':'今天的事',()=>answered(g.day)?go('life'):go('journal',{d:g.day}),'red')
}

