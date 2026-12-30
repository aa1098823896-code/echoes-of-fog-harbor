let last=''
function show(q,k=2){
 let key=[q.d,floor(q.m),q.pick,q.id,k].join('.')
 if(key===last)return frame
 dormer(q,k)
 const h=sitting(q,k);stray(h);sittingCoat(h);faceAt(h)
 fringe(h);receiver(h);closeDesk(q,k);printPatina(q,k)
 last=key
 return frame
}
return {show}
