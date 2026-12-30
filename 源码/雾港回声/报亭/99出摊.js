function kiosk(k,u,v,time){
 x=u;y=v;t=time
 const keep=seed
 seed=3141+k
 const run=art[k]
 if(k===144){
  news(-48,-81);post(-33,-45,76,44,paper);pencil(41,-58,50,-11)
 }else{
  if(!run)throw Error('报亭缺件 '+k)
  run()
 }
 seed=keep
}
return kiosk
