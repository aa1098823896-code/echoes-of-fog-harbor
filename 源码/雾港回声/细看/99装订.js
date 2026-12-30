const cover=(c,k,d,m,phase=12)=>{
 const id=3*c+k,n=mod(floor(phase),ticks)
 const page=scenes[id]
 if(!page)throw Error('未装订的速写 '+id)
 leaf=id;board=frame;windowTo();seed=(id+7)*2017
 const s={id,c,k,d,m,n,L:daylight(m/60,d)}
 box(0,0,150,114,V)
 page.draw(n/12,s)
 // 纸页四周的蜡笔阴影。保留最亮的笔触与窗外的亮处。
 for(let y=0;y<H;y++){
  const falloff=((y-54)/60)**4
  for(let x=0;x<W;x++){
   const u=y*150+x,z=frame[u]
   const edge=falloff+((x-74)/80)**4
   frame[u]=mix(z,D,max(0,edge*.19-.02))
  }
 }
 return frame
}
return {cover,has:(c,k)=>!!scenes[3*c+k],count:()=>scenes.filter(Boolean).length,cues:(c,k)=>scenes[3*c+k]?.cues||[],ticks}

