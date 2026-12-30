// 单文件离线入口。脚本与共用索引先解，各语言随文件抵达并行解开。游戏开始后不再运行解压代码。
globalThis.__echoLoad=(()=>{
 const jobs=[],columns=Object.create(null)
 function bytes(s){
  if(typeof Uint8Array.fromBase64==='function')return Uint8Array.fromBase64(s)
  const a=atob(s),b=new Uint8Array(a.length)
  for(let i=0;i<a.length;i++)b[i]=a.charCodeAt(i)
  return b
 }
 // 兼容没有 DecompressionStream 的浏览器。只接收构建器生成的单个、无扩展头的 gzip 成员。
 function fallback(input,n){
  if(input.length<18||input[0]!==31||input[1]!==139||input[2]!==8||input[3]!==0)throw Error('gzip header')
  const footer=new DataView(input.buffer,input.byteOffset+input.length-8,8)
  if(footer.getUint32(4,true)!==n)throw Error('gzip size')
  const out=new Uint8Array(n),limit=(input.length-8)*8
  let pos=80,at=0
  function bits(k){
   const i=pos>>3,m=pos&7
   if((pos+=k)>limit)throw Error('gzip eof')
   return ((input[i]|input[i+1]<<8|input[i+2]<<16)>>>m)&((1<<k)-1)
  }
  function tree(lens){
   const count=new Uint16Array(16),first=new Uint32Array(16),table=[]
   for(const n of lens)if(n)count[n]++
   let code=0
   for(let k=1;k<=15;k++){
    code=(code+count[k-1])<<1
    if(code+count[k]>(1<<k))throw Error('gzip tree')
    first[k]=code;table[k]=[]
   }
   lens.forEach((n,i)=>{if(n)table[n].push(i)})
   return ()=>{
    let code=0
    for(let k=1;k<=15;k++){
     code=code*2+bits(1)
     const j=code-first[k]
     if(j>=0&&j<count[k])return table[k][j]
    }
    throw Error('gzip code')
   }
  }
  const lengths=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]
  let last
  do{
   last=bits(1)
   const kind=bits(2)
   let lit,dist
   if(kind===0){
    pos=(pos+7)&~7
    const len=bits(16)
    if((len^bits(16))!==65535||at+len>n||pos+8*len>limit)throw Error('gzip block')
    out.set(input.subarray(pos/8,pos/8+len),at);pos+=8*len;at+=len
    continue
   }else if(kind===1){
    lit=tree(Array.from({length:288},(_,i)=>i<144?8:i<256?9:i<280?7:8))
    dist=tree(Array(32).fill(5))
   }else if(kind===2){
    const a=257+bits(5),b=1+bits(5),c=4+bits(4),order=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]
    const cl=new Uint8Array(19),all=[]
    for(let i=0;i<c;i++)cl[order[i]]=bits(3)
    const next=tree(cl)
    while(all.length<a+b){
     let x=next()
     if(x<16)all.push(x)
     else{
      if(x===16&&!all.length)throw Error('gzip repeat')
      let t=x===16?3+bits(2):x===17?3+bits(3):11+bits(7)
      x=x===16?all[all.length-1]:0
      while(t-->0)all.push(x)
     }
    }
    if(all.length!==a+b||!all[256])throw Error('gzip tables')
    lit=tree(all.slice(0,a));dist=tree(all.slice(a))
   }else throw Error('gzip type')
   for(;;){
    const s=lit()
    if(s===256)break
    if(at>=n||s>285)throw Error('gzip length')
    if(s<256){out[at++]=s;continue}
    const j=s-257,len=lengths[j]+bits(j<8||j===28?0:(j>>2)-1)
    const d=dist(),k=(d>>1)-1,back=d<4?d+1:1+((2+(d&1))<<k)+bits(k)
    if(d>29||back>at||at+len>n)throw Error('gzip distance')
    for(let i=0;i<len;i++,at++)out[at]=out[at-back]
   }
  }while(!last)
  if(at!==n)throw Error('gzip output')
  let crc=-1
  for(let i=0;i<n;i++){
   crc^=out[i]
   for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
  }
  if((~crc>>>0)!==footer.getUint32(0,true))throw Error('gzip crc')
  return out
 }
 async function unpack(key,n,s){
  const data=bytes(s)
  let raw
  if(typeof DecompressionStream==='function'){
   const stream=new Response(data).body.pipeThrough(new DecompressionStream('gzip'))
   const result=new Response(stream,{headers:{'Content-Type':'text/javascript;charset=utf-8'}})
   if(key==='_program'){
    // 先拿到内存里的完整字节。直接等待浏览器落成 Blob 会让编译排到其余资源之后。
    raw=new Blob([await result.arrayBuffer()],{type:'text/javascript;charset=utf-8'})
    if(raw.size!==n)throw Error('gzip size '+key)
    columns[key]=raw
   }else columns[key]=await result.json()
  }else{
   raw=fallback(data,n)
   columns[key]=key==='_program'?new Blob([raw],{type:'text/javascript;charset=utf-8'}):JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw))
  }
 }
 // 程序块一到就交给浏览器编译，和后续词列的读取重叠。进入游戏前等待全部词列就绪。
 let accept,program
 globalThis.__echoTextReady=new Promise(ok=>{accept=ok})
 async function compile(){
  const tag=document.createElement('script')
  const url=URL.createObjectURL(columns._program)
  delete columns._program
  try{
   await new Promise((ok,no)=>{
    tag.id='echo-game';tag.src=url;tag.onload=ok;tag.onerror=()=>no(Error('program'))
    document.body.appendChild(tag)
   })
  }finally{tag.remove();URL.revokeObjectURL(url)}
 }
 return {
  add(key,n,s){
   const task=unpack(key,n,s)
   if(key==='_program')program=task.then(compile)
   else jobs.push(task)
   document.currentScript?.remove()
  },
  async start(){
   try{
    await Promise.all([...jobs,program])
    const meta=columns._meta
    delete columns._meta
    Object.assign(globalThis.__echoPacks,meta,columns)
    accept()
   }catch(e){
    const status=document.getElementById('status')
    status.hidden=false;status.textContent='文件读取失败，请重新打开。 / Could not load the game. Please reopen the file.'
    document.body.dataset.error=String(e);console.error(e)
   }finally{delete globalThis.__echoLoad;delete globalThis.__echoPacks;delete globalThis.__echoTextReady}
  }
 }
})()
