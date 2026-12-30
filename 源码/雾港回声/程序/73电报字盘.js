// 各语种各写一份完整电报。括号内是原字、误字和备用字，都占一枚铅字。
// 存档里的原件、错列和抽签顺序不变。把电文中待校的那一小段排进同一组铅字槽。
const cableIndex=new Map(nightType.map(([raw],i)=>[raw,i]))
function cableLine(w,i){
 const [raw,proof]=w.rows[i],original=[raw,proof,w.letters?.[i]]
 if(isSourceLang())return original
 const wire=langBook.exact[telegraphText[cableIndex.get(raw)]]?.normalize('NFC')
 const m=wire?.match(/^([^()]*)\(([^()]{3})\)([^()]*)$/)
 if(!m||new Set(m[2]).size!==3)return original
 const [,before,forms,after]=m,k=Array.from(raw).findIndex((ch,j)=>proof[j]!==ch)
 const tail=raw.length-k-1,cutAt=max(0,before.length-k)
 const left=before.slice(cutAt).padStart(k,'·'),right=after.slice(0,tail).padEnd(tail,'·')
 const strip=ch=>(left+ch+right).replace(/\s/g,'·')
 return [strip(forms[0]),strip(forms[1]),forms[2],before+forms[0]+after,cutAt,before.length+1+min(tail,after.length)]
}
function cableOptions(w){
 const k=correctSlot(w),[base,error,other]=cableLine(w,w.step)
 const [a,b]=w.rows[w.step]
 return slugKeys(w).map(ch=>ch===a[k]?base[k]:ch===b[k]?error[k]:other)
}
