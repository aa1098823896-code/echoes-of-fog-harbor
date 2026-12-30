// 主标题沿用旧机房铭牌的珐琅双色。各笔画按原生格点落笔。
function internationalSeal(x=30,y=54,subtitle=true){
 function face(x,y,c){
  function b(a,v,w,h){box(x+a,y+v,w,h,c)}
  function sl(a,v,l,t,d=1){for(let j=0;j<l;j++)b(a+floor(d*j/3),v+j,t,1)}
  for(const ch of 'NO ONE KNOWS'){
   if(ch===' '){x+=8;continue}
   if(ch==='N'){b(0,0,4,33);b(12,0,4,33);sl(1,0,33,4)}
   if(ch==='O'){
    b(0,4,4,25);b(12,4,4,25)
    for(let v of [0,29])b(4,v,8,4)
    for(let v of [2,27])for(let u of [2,10])b(u,v,4,4)
   }
   if(ch==='E'){b(0,0,4,33);b(3,0,11,4);b(3,14,9,4);b(3,29,11,4)}
   if(ch==='K'){
    b(0,0,4,33)
    for(let j=0;j<17;j++){
     b(12-floor(j*.6),j,4,1)
     b(3+floor(j*.56),16+j,4,1)
    }
   }
   if(ch==='W'){
    b(0,0,4,30);b(16,0,4,30);b(8,10,4,20)
    b(2,29,6,4);b(12,29,6,4);b(7,26,6,5)
   }
   if(ch==='S'){
    b(0,4,4,10);b(12,18,4,11);b(4,0,12,4);b(0,29,12,4)
    b(4,14,8,4);b(2,2,3,3);b(2,12,4,4);b(10,16,4,4);b(11,28,3,3)
   }
   x+=ch==='W'?23:ch==='E'?17:19
  }
 }
 face(x+2,y+4,0x1d1129);face(x+1,y+2,0x932e33);face(x,y,0xffebc3)
 if(!subtitle)return
 const title='雾港回声',w=196,span=min(187,tw(title)+12)
 if(span<184){
  box(x+1,y+48,floor((w-span)/2),1,0xb35144)
  box(x+1+w-floor((w-span)/2),y+48,floor((w-span)/2),1,0xb35144)
 }
 center(x+1,y+42,w,title,0xffab6e)
}
function languageStamp(x,y,w,h,c,red){
 for(let u of [4,w-7])for(let v of [4,h-7])box(x+u,y+v,3,3,c)
 box(x+10,y+5,w-20,1,c);box(x+10,y+h-6,w-20,1,c)
 center(x+4,y+10,w-8,'已办结',c,1)
 for(let j=0;j<24;j++)p(x+mod(29*j+11,w),y+mod(7*j+19,h),j%2?0xf1c59d:red)
}
// 15 至 24 种语言在同一页排成三栏。保留更大语种集合的翻页入口。
function languagesPerPage(){return displayLanguages.length>14?24:14}
function languageButton(x,y,w,dark=false){
 const label=languageNames[gameLang]||gameLang
 const hot=hit('language',x,y,w,21,'Language · '+label,()=>go('languages',{pg:floor(displayLanguages.indexOf(gameLang)/languagesPerPage())}))
 const c=hot?C.black:dark?C.text:P.blue
 box(x,y,w,21,hot?C.gold:dark?0x241729:0xe7bf89)
 box(x,y+20,w,1,dark?0xb35c45:P.coffee)
 const u=x+12,v=y+10
 oval(u,v,6,6,c);oval(u,v,5,5,hot?C.gold:dark?0x241729:0xe7bf89)
 box(u-5,v,11,1,c)
 for(const j of [-1,1]){box(u+j*2,v-3,1,7,c);p(u+j,v-4,c);p(u+j,v+4,c)}
 const short=locWidth(label,true)>w-31?({'pt-BR':'Português',id:'Indonesia'})[gameLang]||label:label
 center(x+21,y+4,w-31,isSourceLang()?label:stampWide+short,c);angle(x+w-5,y+10,-1,c)
}
panels.languages=s=>{
 slip(isSourceLang()?'语言':stampWide+(languageNames[gameLang]||gameLang),'Language')
 const per=languagesPerPage(),off=turnPages(displayLanguages.length,per,329,219,s)
 const count=min(per,displayLanguages.length-off),three=count>14,cols=three?3:2,rows=Math.ceil(count/cols)
 const w=three?124:183,dy=three?20:22,h=dy-1
 for(let i=0;i<count;i++){
  const code=displayLanguages[off+i],label=languageNames[code]||code
  const col=floor(i/rows),x=(three?48:50)+(three?129:194)*col,y=(three?54:56)+(i%rows)*dy
  const active=code===gameLang,hot=hit('lang-'+code,x,y,w,h,label,()=>{setGameLanguage(code);back()})
  if(hot||active)box(x,y,w,h,hot?P.ink:P.mark)
  dotted(x+1,y+h-1,w-2,P.faint)
  const c=hot||active?P.light:P.ink
  if(active)tickMark(x+5,y+floor(h/2),c)
  drawLetterLine(x+17,y+floor((h-12)/2),label,c,0,twZH(label)>w-24)
 }
 key('back',51,217,100,22,'返回',back,'blue')
}
// 繁体版的「無」「曉」在原四字铭牌的同一格位重刻，中间两字仍用原稿。
function traditionalSeal(x,y,c){
 const crop=clip
 windowTo(x+38,y-1,80,36)
 try{titleSeal(x,y,c)}finally{clip=crop}
 const h=(a,b,w,z=3)=>box(x+a,y+b,w,z,c),v=(a,b,z,w=3)=>box(x+a,y+b,w,z,c)
 const stroke=(a,b,u,t,n=3)=>{for(let j=0;j<n;j++)line(x+a+j,y+b,x+u+j,y+t,c)}
 stroke(7,0,0,9,4);h(6,3,25)
 for(let j of [6,12,18,24])v(j,5,16,3)
 h(1,11,31);h(0,20,33)
 stroke(5,24,0,32,4);stroke(11,25,12,31,4);stroke(18,25,20,31,4);stroke(25,24,30,32,4)
 x+=120
 v(0,4,25);v(8,4,25);h(1,4,9);h(1,14,9,2);h(1,25,9)
 v(22,0,8);h(16,2,15,2);h(13,7,21,2)
 for(let a of [13,25]){v(a+3,10,7);h(a,11,9,2);h(a,16,9,2)}
 h(13,20,22);stroke(18,23,16,29);stroke(16,29,11,32,4)
 v(26,23,10);h(27,30,9);v(33,27,5)
}
// 只有短票容不下的长译文才换大纸张。关闭或确认仍走原来的两个动作。
function wideConfirmation(title,body,yes,no){
 const w=402,rows=min(11,textRows(body,w,11).length),h=max(96,rows*15+74),y=R(133-h/2)
 box(30,y+4,426,h,0x271621);box(27,y,426,h,P.paper);box(27,y,426,3,P.mark)
 for(let i=0;i<35;i++)box(27+i*12,y-1,6,1,P.paper)
 type(39,y+11,title,P.mark,0,w)
 dotted(39,y+28,w,P.faint);text(39,y+35,body,w,P.ink,11)
 if(no)key('no',39,y+h-30,186,20,no,()=>{ui.ask=null;ui.focus=''})
 key('yes',236,y+h-30,205,20,yes,accept,'red')
}
