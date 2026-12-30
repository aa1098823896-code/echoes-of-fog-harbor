// 让人自己把黑纸贴上去。送出的相片和留存的底片分开处理。
function blackStrip(x,y){
 box(x,y+1,30,11,0x493135);box(x,y,30,10,0x110e15);box(x+1,y+1,27,1,0x392737)
 box(x+1,y+7,5,1,0x271c21);box(x+27,y+8,4,1,0x1c1018);p(x-1,y+2,0x100c11)
}
panels.print=s=>{
 const {i}=s,r=chaseRolls[i],f=filmLog(i),done=f.finish!==null
 deskWood()
 for(let j=0;j<270;j++)shadeBox(0,j,480,1,0x530b17,.28+.28*abs(j-135)/135)
 const v=0xf8b173,light=0xffdfad
 sheetOf(24,77,433,177,0xe6b177,8)
 box(29,82,423,168,0xa34a32);box(31,84,419,164,0x351720)
 line(1,24,166,31,0x26101b);line(166,31,479,18,0x26101b)
 line(0,23,166,30,0xc17b50);line(166,30,479,17,0xffb566)
 leaveX(439,9)
 for(let j=0;j<2;j++){
  const x=34+j*140,y=31-j*3,q=r.frames[f.pair[j]]
  sheetOf(x,y,132,152,light,j)
  let [a,b]=imprint(x+6,y+6,120,121,q,!!f.covered[j])
  center(x,y+132,132,(f.covered[j]?'匿名':walkIns[q.who][0])+'　'+hm(q.m),P.ink)
  if(!done){
   let hot=hit('face'+j,x+5,y+5,122,123,f.covered[j]?'取下黑纸':'贴黑纸',()=>{f.covered[j]^=1;fx('snap')},'object')
   if(hot)corners(a-14,b-9,29,18,f.covered[j]?C.white:C.gold,4)
  }
  let u=x+63
  box(u-1,y-13,9,25,0x40171c);box(u,y-14,7,24,0xd67940);box(u+1,y-14,2,23,0xffb962);box(u,y-5,7,4,0x63282c);p(u+1,y-4,0xffcf88)
 }
 sheetOf(315,35,141,160,0xf8d598);tapeOn(330,29)
 type(325,46,r.title,P.mark)
 dotted(324,63,121,P.faint)
 text(325,71,r.truth,121,P.ink,7,14)
 type(325,177,r.source,P.coffee)
 if(done){
  text(44,193,f.finish?r.give:r.hide,263,light,4,13)
  key('go',323,213,117,23,'回底片册',back,'lit')
 }else{
  const n=sum(f.covered)
  text(44,193,'点照片贴黑纸，再点揭下。遮住两张脸，或把两张原片送去。',218,light,3,14)
  if(n!==2){
   let hot=hit('strip',270,197,43,34,'把黑纸拖到照片上',()=>{let k=f.covered.indexOf(0);if(k>=0)f.covered[k]=1},'wire',{drop:z=>{if(/^face[01]$/.test(z.id))f.covered[+z.id.slice(-1)]=1}})
   if(hot)corners(270,198,43,35,v,4)
   if(n===0)blackStrip(278,205)
   if(ui.press?.id!=='strip')blackStrip(275,212)
  }
  center(317,201,129,n===1?'还差一张':n===2?'只留下物证':'让报纸刊出',v)
  key('go',322,220,119,22,n===1?'不能只遮一人':n===2?'匿名寄片':'公开原片',n===1?null:()=>sendPrints(i),'lit')
  if(ui.press?.id==='strip')blackStrip(ui.mx-15,ui.my-5)
 }
}

