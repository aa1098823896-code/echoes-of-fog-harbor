// 一个输入表，所有区域都可使用鼠标、触控或键盘。
const C={black:0x0c0b15,base:0x1d1b2b,low:0x393344,back:0x151424,light:0xc3b2aa,text:0xf3e3c9,gold:0xffbe6b,red:0xff6944,rust:0xb44230,white:0xfff4da,blue:0x9badde,dim:0x968ca2}
const P={ink:0x332637,coffee:0x79534b,mark:0xb32924,line:0xc3a176,edge:0xd7b780,paper:0xf7dfb4,light:0xffedca,faint:0x9e795e,blue:0x394266,rose:0xf19c66}
const clamp=(a,v,b)=>min(max(a,v),b),sum=a=>a.reduce((m,n)=>m+n,0),wrap=(a,i)=>a[mod(i,a.length)]
const hm=m=>zero(floor(m/60))+':'+zero(floor(m%60))
const idFor=i=>String(i+1).padStart(2,'0')
const copy=o=>JSON.parse(JSON.stringify(o))
const uniq=x=>[...new Set(x)]
const stageID='console'
let stage=document.getElementById(stageID),ctx=null,g=null,zones=[],shown=null
const ime=document.getElementById('ime'),statusLine=document.getElementById('announce')
const defaultOptions={apprentice:true,showNew:true,dim:matchMedia('(prefers-reduced-motion: reduce)').matches,contrast:false,sub:true,audio:true,volume:60,foley:54,music:55,filter:2,mask:58,curve:0,halo:70,lamp:true,autoStop:true,keys:{},hand:false}
const ui={...defaultOptions,audio:false,want:true,on:true,inMenu:true,inDesk:false,live:false,t:0,sceneCam:0,frameAt:-1,last:-1,page:'title',s:{},history:[],review:null,quad:false,side:null,ask:null,field:null,hover:'',focus:'',mx:-99,my:-99,press:null,down:'',dragging:false,dimmed:false,note:'',until:-1,afterglow:0,notes:[],playing:false,rate:1,inspect:false,jumps:0,turn:0,blink:0,subtitle:'',hint:'',tickAt:0}
const cycle=(items,v)=>items[(items.indexOf(v)+1)%items.length]
function hit(id,x,y,w,h,tip,run,kind='button',data=null){
 if(!run)return false
 const r=[R(x),R(y),R(w),R(h)]
 zones.push({id,r,tip:tip||'',run,kind,data})
 return ui.focus===id||(!ui.focus&&inBox(r,ui.mx,ui.my))
}
function targetAt(x=ui.mx,y=ui.my){
 for(let i=zones.length-1;i>=0;i--)if(inBox(zones[i].r,x,y))return zones[i]
}
function speak(s){statusLine.textContent=gameText(s||'')}
function tell(s,t=2.8){
 ui.note=s;ui.until=performance.now()+1000*t;speak(s)
}
function ask(title,text,run,yes='确定',no='再想想'){
 if(document.activeElement===ime)ime.blur()
 ui.ask={title,text,run,yes,no};ui.focus='';ui.field=null;ui.note='';ui.down='';speak(title+'。'+text)
}
function accept(){let fn=ui.ask?.run;ui.ask=null;ui.focus='';if(fn)fn()}
function tidy(){
 if(document.activeElement===ime)ime.blur()
 Object.assign(ui,{field:null,focus:'',ask:null,capture:null,note:'',down:'',press:null,dragging:false,turn:ui.t,inspect:false})
 tubeFX.forget()
}
function go(to,s={},replace=false){
 if(to==='watch'&&g&&!ui.inMenu&&(g.end||g.report||g.final)){
  ui.history=[];ui.review=null;ui.side=null
  to=g.end?'ending':g.final?'last':g.report.critical&&!g.report.saved?'notice':'report';s=to==='last'?{stage:0}:{};replace=true
 }
 if(ui.drill&&to==='vault')return exitDrill()
 if(to==='watch'||to==='title'){
  ui.history=[];ui.side=null
  if(to==='title'){if(g)save();if(ui.drill){ui.apprentice=ui.drill.prior;ui.drill=null;g=null}ui.review=null;ui.quad=false;ui.on=true;ui.playing=false;ui.lastTitle=0;ui.inMenu=true}
 }else if(!replace&&ui.page!==to){
  ui.history.push([ui.page,ui.s]);if(ui.history.length>20)ui.history.shift()
 }
 tidy();ui.page=to;ui.s=s;ui.jumps++
}
function back(){
 if(ui.capture){ui.capture=null;return}
 if(ui.ask){ui.ask=null;ui.focus='';return}
 if(!ui.on){standby();return}
 if(ui.field&&ime===document.activeElement){ime.blur();return}
 if(ui.page==='firstCall')return ui.drill?exitDrill():fullStation()
 if(ui.page==='carbon'&&carbonStepBack(ui.s))return
 if(ui.page==='atlas'&&ui.s.quiet){ui.s.quiet=false;ui.focus='';return}
 if(ui.page==='morning'&&ui.s.fold){ui.s.fold=false;ui.focus='';fx('mail');return}
 if(ui.page==='work'&&g.work)return ask('暂时收工？','会按已经做完的部分结算，保留底薪。',()=>finishPart(true),'收工','接着干')
 if(ui.page==='reverse'&&ui.s.stage===2){turnScene(ui.s,1);return}
 if(ui.page==='reverse'||ui.page==='interlude'||ui.page==='notice')return go('vault')
 if(ui.page==='last')return ui.s.stage?ui.s.stage=0:go('vault')
 if(ui.page==='watch'){
  if(ui.side)ui.side=null
  else if(ui.inspect)switchInspect()
  else if(ui.quad)ui.quad=false
  else if(ui.review)leaveReel()
  else go('settings')
  return
 }
 if(ui.page==='title')return
 if(ui.page==='ending'||ui.page==='roll')return go('title')
 if(ui.page==='report')return nextShift()
 let [page,s]=ui.history.pop()||[g&&!ui.inMenu?'watch':'title',{}]
 if(page==='watch'&&(g?.report||g?.final||g?.end))return toWatch()
 tidy();ui.page=page;ui.s=s;ui.jumps++
}
function standby(){ui.on=!ui.on;ui.focus='';ui.afterglow=ui.on?0:1;fx('power');tubeFX.forget();tell(ui.on?'线路恢复':'待机中，按电源继续')}
function nextFilter(){
 ui.filter=cycle(tubeFX.supported?[0,1,2]:[0,1],ui.filter)
 storePrefs();tubeFX.forget();tell(['原色　逐格显示','辉光　柔和亮部','显像管　'+(ui.curve?'微弧玻璃':'平面玻璃')][ui.filter])
}
function full(){
 let fail=()=>{tell('可用浏览器菜单切换全屏');paint()}
 try{if(document.fullscreenElement)document.exitFullscreen().catch(fail);else document.documentElement.requestFullscreen().catch(fail)}catch(e){fail()}
}
const tickMark=(x,y,c,w=8)=>{line(x,y,x+3,y+3,c);line(x+3,y+3,x+w,y+3-w,c);line(x+3,y+4,x+w,y+4-w,c)}
function angle(x,y,d,c){for(let i=0;i<4;i++)box(x+abs(i)*d,y+i,2,1,c),box(x+abs(i)*d,y-i,2,1,c)}
function text(x,y,s,w,c=P.ink,rows=9,dy=15){
 const parts=textRows(s,w,rows)
 for(let i=0;i<min(parts.length,rows);i++)type(x,y+i*dy,i===rows-1&&parts.length>rows?cut(parts[i]+'…',w):parts[i],c)
 if(langBook&&parts.length>rows)langHint(x,y,w,rows*dy,lineString(s))
 return y+min(parts.length,rows)*dy
}
function dotted(x,y,w,c,v=false,step=3){for(let n=0;n<w;n+=step)p(x+(v?0:n),y+(v?n:0),c)}
// 印章只给最终动作，普通入口用下划线、页耳或物件。
function key(id,x,y,w,h,label,run,style='paper',tip=label){
 const hot=hit(id,x,y,w,h,tip,run),down=hot&&ui.down===id?1:0
 const paper=style==='paper'||style==='red'||style==='ghost'||style==='blue'
 const fill=hot?paper?P.ink:C.gold:style==='red'?P.mark:style==='blue'?P.blue:style==='charcoal'?C.low:style==='lit'?C.gold:null
 if(fill!==null)box(x,y+down,w,h,fill)
 const c=!run?(paper?P.faint:C.dim):hot?(paper?P.light:C.black):style==='red'||style==='blue'?P.light:style==='lit'?C.black:style==='paper'?P.ink:style==='ghost'?P.mark:C.text
 if(!langBook||!twoLineKey(x,y+down,w,h,label,c))center(x,y+floor((h-12)/2)+down,w,cut(label,w-2),c)
 if(!hot&&run&&(style==='ghost'||style==='paper'))box(x+3,y+h-2,w-6,1,style==='ghost'?P.mark:P.line)
 return hot
}
function metalIcon(id,x,y,w,h,name,run,tip,color=C.light){
 const hot=hit(id,x,y,w,h,tip,run)
 if(hot)box(x,y,w,h,C.gold)
 icon(name,x+floor((w-12)/2),y+floor((h-11)/2),hot?C.black:color,hot?C.gold:C.base)
 return hot
}
function notePanel(){
 let notice=ui.note&&performance.now()<ui.until?ui.note:''
 if(!notice||ui.ask)return
 const w=min(440,tw(notice)+24),r=textRows(notice,w-12,3),h=14*min(3,r.length)+8,x=R((480-w)/2),y=ui.page==='life'?0:ui.page==='attic'?5:266-h
 box(x,y,w,h,C.base);box(x,y,3,h,C.red);text(x+7,y+4,notice,w-12,C.white,3,14)
}
function confirmCard(){
 const {title,text:body,yes,no}=ui.ask
 zones=[];ui.field=null;langHelp=null;langHelpAreas.length=0
 shadeBox(0,0,480,270,0x0b0a14,.65)
 if(langBook&&(textRows(body,244,8).length>8||locWidth(gameText(title),true)>241||locWidth(gameText(yes),true)>128||no&&locWidth(gameText(no),true)>100))return wideConfirmation(title,body,yes,no)
 let h=max(96,textRows(body,244,8).length*15+74),y=R(133-h/2)
 box(109,y+4,268,h,0x271621);box(106,y,268,h,P.paper);box(106,y,268,3,P.mark)
 for(let i=0;i<22;i++)box(106+i*12,y-1,6,1,P.paper)
 type(118,y+11,cut(title,241),P.mark,0)
 dotted(118,y+28,244,P.faint)
 text(118,y+35,body,244,P.ink,8)
 if(no)key('no',118,y+h-30,102,20,no,()=>{ui.ask=null;ui.focus=''})
 key('yes',231,y+h-30,131,20,yes,accept,'red')
}

