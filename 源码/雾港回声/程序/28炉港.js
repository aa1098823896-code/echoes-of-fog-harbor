// 黑砂房里的压版与吊车室的力臂表。两种装置都能靠图形辨认状态。
function flipLine(src,k){
 return [...src].map((c,i)=>((k<3?floor(i/3):3+mod(i,3))===k?(c==='1'?'0':'1'):c)).join('')
}
function flipSolution(src,end){
 let best=null
 for(let n=0;n<64;n++){
  let result=src,list=[]
  for(let i=0;i<6;i++)if((1<<i)&n){result=flipLine(result,i);list.push(i)}
  if(result===end&&(!best||list.length<best.length))best=list
 }
 return best
}
machine('flip9','翻砂压版',q=>({tiles:q[1]}),(v,q)=>{
 panel(36,53,152,154,ink,0x9d6950,0x402633,0x1a101b)
 let flip=i=>()=>{v.tiles=flipLine(v.tiles,i);fx('press')}
 for(let j=0;j<3;j++){
  adjust('row'+j,42,90+37*j,29,31,'横'+(j+1),flip(j))
  adjust('col'+j,76+37*j,59,33,27,'竖'+(j+1),flip(j+3))
 }
 for(let i=0;i<9;i++){
  let a=92+mod(i,3)*37,b=105+37*floor(i/3),lit=v.tiles[i]==='1'
  oval(a,b,16,16,0x170f19);oval(a,b,14,14,lit?0xffdf89:0x6d5251);oval(a,b,12,12,lit?0xbc7339:0x302333)
  oval(a,b,8,8,lit?0xe8973c:0x23192b);box(a-3,b-3,7,7,0x180e20)
  box(203+mod(i,3)*19,84+19*floor(i/3),16,16,q[2][i]==='1'?C.gold:0x1c1220)
 }
 type(203,62,'压成这样',C.text)
 text(202,154,'一整排一起翻面',64,C.light,3)
},(v,q)=>v.tiles===q[2],(v,q)=>{
 let r=flipSolution(v.tiles,q[2])?.map(n=>(n<3?'横':'竖')+(1+n%3))
 return ['按横或竖，每按一次，整排的亮暗就会互换。','看右边的小样。'+(r?.length?'下一次可以按'+r[0]+'。':'核实看看。'),r?.length?'现在还差 '+r.join('、')+'。':'已经对上，按核实。']
},'还有地方没对上压版。')
machine('crane','吊点配重',()=>({pos:1}),(v,q)=>{
 const [_,l,a,r]=q,k=v.pos,p=153,b=91,u=clamp(-4,(k*r-l*a)*.64,4)
 box(p-4,51,9,35,ink);box(p-3,51,6,33,0x87503c)
 for(let t=-4;t<=4;t++)line(p-104,b+t-4*u,p+104,b+t+4*u,t===-4?0xffb953:t>2?0x291b2b:0x86513c)
 bronzeKnob(p,b,12,u*.15)
 for(let n of [-a,k]){
  let x=p+n*26,y=b+n*u
  path(0xd9915a,x-14,y+33,x,y,x+14,y+33)
  panel(x-17,y+31,35,26,ink,0xe8ab65,n<0?0x804244:0x46567b,0x251723)
  const weight=n<0?l:r,label=weight+' 格'
  if(langBook&&locWidth(lineString(label),true)>35){
   center(x-17,y+38,35,String(weight),C.white)
   langHint(x-17,y+31,35,26,lineString(label))
  }else center(x-17,y+38,35,label,C.white)
 }
 for(let n=1;n<=4;n++){
  for(let d of [-1,1])oval(p+26*n*d,b+u*n*d,2,2,ink)
  adjust('load'+n,38+60*(n-1),178,56,24,n+'号位',()=>v.pos=n,'换到右边 '+n+' 号',n===k?P.mark:0x775056)
 }
 // 两侧的数值必须同时可读。遇到长方向词时用箭头，避免遮盖乘数。
 for(const [x,word,arrow,load,distance] of [[43,'左 ','←',l,a],[190,'右 ','→',r,k]]){
  const math=load+' × '+distance,label=word+math
  type(x,55,langBook&&locWidth(lineString(label),true)>86?stampWide+arrow+' '+math:label,C.text,0,86)
 }
 lampEye(p,134,abs(u)<.1,C.gold)
},(v,q)=>v.pos*q[3]===q[1]*q[2],(v,q)=>['按下面四个挂点，找右边让横杆保持水平的那一处。','左边的格数乘挂点是 '+(q[1]*q[2])+'，两边积相同吊臂就能平。','按 '+q[1]*q[2]/q[3]+' 号位。'],(v,q)=>v.pos*q[3]>q[1]*q[2]?'右侧太低，往里一档。':'左侧太低，右侧要往外挪。')

