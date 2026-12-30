// 试灯单需要“紧跟”和“先于”的区别。把零散的逻辑碎片连成工单，沿用原题的三种颜色和四个约束。
// {a} {b} {c} 是排好后的三盏灯。这里只改字面，检验仍然由 workStep 读取原始 order。
// 各行依次为三盏灯、四种工单、收件人、寄件人、正寄、退信。
const jobGlossary={
 en:['Amber','Red','White','{b} in the middle. {a} before {c}.','{c} right after {b}. {a} can’t be last.','{b} right after {a}. {c} can’t be first.','{c} not first. {b} second. {a} before {c}.','To','From','Deliver','Return'],
 ja:['琥珀','赤','白','{b}は中央。{a}は{c}より先。','{c}は{b}の直後。{a}は最後以外。','{b}は{a}の直後。{c}は最初以外。','{c}は先頭以外。{b}が二番、{a}は{c}より先。','宛先','差出','配達','返送'],
 ko:['주황','빨강','흰색','{b}은 가운데. {a} 먼저, 그 뒤에 {c}.','{b} 바로 다음은 {c}. {a}은 마지막이 아님.','{a} 바로 다음은 {b}. {c}은 처음이 아님.','{c}부터 켜지 말 것. 둘째는 {b}. {a} 먼저, 그 뒤에 {c}.','수신','발신','배달','반송'],
 es:['Ámbar','Roja','Blanca','{b} en medio. {a} antes que {c}.','{c} justo tras {b}. {a} no va al final.','{b} justo tras {a}. {c} no va al inicio.','{c} no abre. {b} segunda. {a} antes que {c}.','Para','De','Enviar','Devolver'],
 fr:['Ambre','Rouge','Blanc','{b} au milieu. {a} avant {c}.','{c} juste après {b}. {a} pas en dernier.','{b} juste après {a}. {c} pas en premier.','{c} pas en tête. {b} au milieu. {a} avant {c}.','À','De','Livrer','Retour'],
 de:['Gelb','Rot','Weiß','{b} in der Mitte. {a} vor {c}.','{c} direkt nach {b}. {a} nicht am Ende.','{b} direkt nach {a}. {c} nicht zuerst.','{c} nicht zuerst. {b} als Zweites. {a} vor {c}.','An','Von','Zustellen','Zurück'],
 'pt-BR':['Âmbar','Vermelha','Branca','{b} no meio. {a} antes de {c}.','{c} logo após {b}. {a} não é a última.','{b} logo após {a}. {c} não é a primeira.','{c} não começa. {b} no meio. {a} antes de {c}.','Para','De','Entregar','Devolver']
}
function jobLanguage(){return jobGlossary[gameLang]}
function jobAddress(token){
 const labels=jobLanguage()
 return labels?stampWide+labels[{收:7,寄:8,正寄:9,退信:10}[token]]:token
}
function lampName(n){
 const labels=jobLanguage()
 return labels?stampWide+labels[n]:bulbColors[n]+'灯'
}
function lampOrder(w){
 const labels=jobLanguage()
 if(!labels)return w.rush?rushCircuit(w):w.order.map(n=>bulbColors[n]+'灯').join('　→　')
 const values=w.order.map(n=>labels[n])
 if(!w.rush)return stampWide+values.join('  →  ')
 if(gameLang==='en'&&langBook.exact[rushCircuit(w)])return rushCircuit(w)
 return stampWide+labels[3+w.shift%4].replace(/\{([abc])\}/g,(_,k)=>values['abc'.indexOf(k)])
}
// 独立的操作短句避免把“铅字”译成金属铅或导线。格式依次为急件、邮袋、邮编、试灯、错字、复校、校验、字盘。
const jobInstructions={
 ja:['至急','消印と同じ袋に手紙を入れる。','番号の先頭2桁で仕分け。','順番に点灯。線を差し込んでもよい。','原稿と違う下段の文字を押す。','下の活字から正しい文字を選ぶ。','各行の誤字は一つ。','活字'],
 ko:['긴급','소인에 맞는 우편 자루를 누르세요.','앞 두 자리로 분류하세요.','순서대로 전구를 누르거나 선을 끌어 놓으세요.','원문과 다른 아래쪽 글자를 누르세요.','아래에서 올바른 글자를 고르세요.','한 줄에 한 글자만 다릅니다.','활자'],
 es:['Urgente','Pulsa la saca que coincida con el sello.','Usa los dos primeros dígitos.','Pulsa las luces en orden o arrastra los cables.','Pulsa la letra que difiere del original.','Elige abajo la letra correcta.','Solo hay un error por línea.','Tipos'],
 fr:['Urgent','Choisis le sac qui correspond au cachet.','Lis les deux premiers chiffres.','Allume dans l’ordre ou glisse les fils.','Clique sur la lettre qui diffère de l’original.','Choisis la bonne lettre en bas.','Une seule faute par ligne.','Lettres'],
 de:['Eilig','Wähle den Postsack passend zum Stempel.','Die ersten zwei Ziffern zählen.','Lampen der Reihe nach anklicken oder Kabel ziehen.','Klicke unten auf das abweichende Zeichen.','Wähle unten das richtige Zeichen aus.','Pro Zeile ist ein Zeichen falsch.','Lettern'],
 'pt-BR':['Urgente','Clique no saco que corresponde ao carimbo.','Use os dois primeiros dígitos.','Acenda na ordem ou arraste os fios.','Clique na letra diferente da original.','Escolha a letra correta abaixo.','Só um erro por linha.','Tipos']
}
function jobWord(index,source){
 const words=jobInstructions[gameLang]
 return words?stampWide+words[index]:source
}
function jobHint(w,source){
 const words=jobInstructions[gameLang],labels=jobLanguage()
 if(!words)return source
 if(w.idx===0&&w.rush)return stampWide+labels[9]+' → '+labels[7]+'  /  '+labels[10]+' → '+labels[8]+'   '+words[2]
 return stampWide+words[w.idx===0?1:w.idx===1?3:w.redo?5:4]
}
