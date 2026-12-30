// 山校交换板。在号码到来之前，先让孩子与老人用一幅画找到家。
function pictureRuns(row){return [...row].map(x=>x==='1'?'1':'0').join('').split(/0+/).map(x=>x.length).filter(Boolean)}
function pictureStrip(table,j,col=false){
 return pictureRuns(col?table.map(row=>row[j]):table[j])
}
machine('picross','方格总机',()=>({board:Array(25).fill('0')}),(v,q)=>{
 let x=103,y=84,w=24
 let rows=Array.from({length:5},(_,i)=>v.board.slice(i*5,i*5+5))
 panel(x-5,y-4,130,129,C.black,0xf6a35a,0x70404a,0x1c1023)
 for(let j=0;j<5;j++){
  for(let col of [0,1]){
   let s=pictureStrip(q[1],j,col),k=s.join('  '),mine=pictureStrip(rows,j,col)
   let tint=s.join()===mine.join()?C.gold:C.text
   if(!col)right(x-11,y+j*w+6,k,tint)
   else s.forEach((n,i)=>center(x+j*w,y-4-14*(s.length-i),w,''+n,tint))
  }
  for(let i=0;i<5;i++){
   let u=x+i*w,z=y+j*w,k=j*5+i,n=v.board[k],lit=n==='1'
   let hot=hit('cell'+k,u,z,w,w,'第 '+(j+1)+' 行第 '+(i+1)+' 列',()=>{v.board[k]=String((+n+1)%3);fx('press')},'object',{right:()=>{v.board[k]=n==='2'?'0':'2';fx('key')}})
   panel(u,z,w,w,0x301a2c,lit?0xffefa9:0x8c706d,lit?0xed8b3a:hot?0x765261:0x44303e,0x2b1c2b)
   if(lit){box(u+4,z+4,16,16,0xffb74d);box(u+5,z+5,11,2,0xffedb5)}
   if(n==='2'){line(u+6,z+6,u+17,z+17,C.light);line(u+17,z+6,u+6,z+17,C.light)}
  }
 }
 type(42,59,'连亮',C.gold,0,52);type(42,75,'格数',C.text,0,52)
 for(let i=0;i<3;i++){
  let b=77+i*42
  lampEye(256,b,i===0,C.gold,6)
  if(i===1){line(252,b-4,260,b+4,C.light);line(252,b+4,260,b-4,C.light)}
  center(228,b+13,54,['涂亮','留空','清除'][i],C.text)
 }
},(v,q)=>v.board.map(n=>n==='1'?'1':'0').join('')===q[1].join(''),(v,q)=>{
 let n=v.board.findIndex((a,i)=>(a==='1')!==(q[1][floor(i/5)][i%5]==='1'))
 return ['点击切换亮、空、清除。每行或列的数字是连续亮格数。两组间至少空一格。','先把写着五的行涂满。写着一、一、一的那排从第一格开始隔一格涂一格。',n<0?'这幅画已经完整，可以核实。':'从上往下第 '+(floor(n/5)+1)+' 行，依次是 '+[...q[1][floor(n/5)]].map(k=>k==='1'?'亮':'空').join('、')+'。']
},'还有一排对不上。金色的数字表示这一行或列的数量对了。')

