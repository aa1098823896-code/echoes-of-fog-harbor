// 细小的物件由两套独立字模和笔画构成。最小的一枚票只有八格宽。
// 两种视野共享色板和物件状态，各自决定哪些剪影必须留下。
const pocketGlyphs={}
const pocketInk={k:D,m:K,p:V,t:TA,w:WN,c:IV,y:Y,i:PB,b:BL,d:DB,a:A,r:RD,f:PK,j:J,o:BZ,g:G,h:SH,l:IC,u:U,s:SL,n:SN}
function stamp(ids,big,small){
 let views=[big,small].map(art=>{
  let strokes=[],rows=art.trim().split(/\s+/),w=max(...rows.map(row=>row.length)),h=rows.length
  for(let [j,row] of rows.entries()){
   for(let [i,key] of [...row].entries()){
    if(key==='.')continue
    let color=pocketInk[key]
    if(color===undefined&&key!=='x')throw Error('小窗用色 '+key+' '+ids)
    strokes.push([i-floor(w/2),j-h+1,color])
   }
  }
  return strokes
 })
 for(let id of ids){
  if(pocketGlyphs[id])throw Error('小窗重复 '+id)
  pocketGlyphs[id]=views
 }
}
stamp([2],
 'mwwwwwwycm mwccrrcccm mwwuuwwwtm kkkkkkkkkk krccccccrk krcdkkdcrk kraooooark kkkkttkkkk',
 'mwwwwcm mcrrccm kccycck krdkdrk mrooomm')
stamp([3],
 '....kkkkk.... ....ktwtk.... kkkkkkkkkkkkk kicyyyyyycibk kdbbbbbbbbdbk khiiiiiaaahbk khibbbiirahbk khidiiriaihbk khiiiiiiiiibk kkkkkkkkkkkkk',
 '...kmk... kkkkckkkk kiccyccik kdbbbbbdk ksidbiark kkiiirikk')
stamp([4],
 '....kkkkk.... ....ktwtk.... kkkkkkkkkkkkk kicyyyyyycibk kdbbbaabbbdbk khiirfrrrihbk khirkkkarihbk khiiraariihbk khiiiiiiiiibk kkkkkkkkkkkkk',
 '...kmk... kkkkckkkk kiccyccik kbdrafadk ksirkmrik kkiiriikk')
stamp([5],
 '...jjjjjj.... ...oookok..a. kkkkkkkkkkkak kicyyyyyycira kdbbbaabbbkrr khiirfrrrikaa khirjjjarikcc khiiraariikay khiiiiiiiikrr kkkkkkkkkkkmk',
 '..kjjjk.. kkkkkkkka kicyycckr kbdrafakr ksirjjrky kkiiirikk')
stamp([6],
 '...m...j... mcyyyyawyym mtrrrrrrrwm mykkkkkkkym mycyycyycym mykkkkkkkym myuuuarruum myyyyytwtmm',
 '....a.. mcrrrym mykkkym mkcyckm myuuawm')
stamp([8],
 '...kkkkk... ..mafffam.. ..mrrrrrm.. ....tgt.... ...yjgjo... .mjkkkkkjo. wyjgkkkgooo mtwwggootym ...myywwm..',
 '..kark. ...gom. ..myjg. mwjkugm .mwwtm.')
stamp([9],
 '......mjj.. mwyyyyyytym mkkkkkkkkwm mkcykshskym mkckkckrkym mkkkkkkkkwm mtarraaawwm mwwwwttttmm',
 '....tj. myyyyym mkcshkm mkkkrkm mwaraww')
stamp([10],
 '..wwww.... mccccccccm mcdidrrrcm mciidccccm mccccccccm myddddarym mcddddarcm mccccccccm',
 '.www... mybbary mccccym mddddrm myyyyym')
stamp([12],
 'mdddhhhdddm mdiiiiiiidm mdcyyyyidim mdtcyccbbim mdwttyciydm mdwwayoicdm mdwyrarywdm miiiiiiiddm mkwwwtwwmkk mdddddddddm',
 'mddhhhd mdiycid mdwcybd mdiarid mdywidm mdddddm')
stamp([13],
 'kkkkkkkkk kshhhdhhk kchkkkchk kjjkkkjjk kcsskkcck kckalrcck kjjkkkjjk kckkkkcck kdddddddk',
 'kkddkkk ksikkik kjjkkjk kskarkk kskkkik kkdddkk')
stamp([14],
 '...iic.... ..iccil... .bciccil.. .biillb... kkkkkkkkkk kiiiicciik kbbbddbbbk ksssjksshl khhhkkhhhl kkkkkkkkki',
 '..ic... .bicli. kiiicik kbdkbbk khhjshl kkkkkkl')
stamp([21],
 'mkcckcckckm mckcckcckcm myyyyyyyywm myrrryuuywm mywwwyyytwm myuuwttuuwm mcycyyyryym mwwttwwttmm',
 'mckckck mcyyyym myruuym mywuuwm mcyyrtm')
stamp([29],
 '.ktwwttwwk. .kwywwyywm. ..ojgjoom.. .mtgjjjjom. .ktgggjjok. mwtyyyywtgm kgggtogoogk kotoooooook mkkkkkkkkkm',
 '.wwtww. .tyyyg. .otjjg. mwgggom kttjgok kkkkkkk')
stamp([38],
 '...k...k... ..gkg.gkg.. .g....m..g. jg..mig..jo armmcccmraf frraiyirraa .arrmkmrar. ...ggggg...',
 '..j..j. .g...og ar.y.aa rraicar .rgggr.')
stamp([42,89,121,127,172],
 '..kkk....... .kgjjgk..... kgjkkjgkkkkk kjgkkjjjjjjk kgjjjggggggk .kgggk..kgkg ..kkk...kg.k',
 '.kgk.... kjgkkkkk kgkjjjjk kjggoggg .kk..k.k')
stamp([47],
 '..m.....m.. .g......mg. kkkkkkkkkkk kjcyjjjyygk kjgugoojygk kjugjjjgjgk kjjjgogjjgk kjgogjggggk kkkkkkkkkkk',
 '.g..g.. mkjjjjk kjoggjk kjjgogk kgggjjk kkkkkkk')
stamp([49],
 'kkkkkkkkkkkk ksshhhhhhssk kdbdjdbbbddk kddjojccsddk kdjgjbbbbddk kddddddddddk kkkkkkkkkkkk .....ks..... .....kh..... .....km.....',
 'kkkkkkk kcbjbbk kbjgjdk kddbdkk ...km.. ...km..')
stamp([53],
 '.....mm.... ....mjkm... .mm....mm.. .mycwwyymm. .mcraryyym. .myyywuuyk. .myuuyytwm. .myyywyyym. ..mwmwwmm..',
 '...km.. .mwymm. mycrrym mwwytwm myuwyym .mmwwm.')
stamp([56],
 '....k...... ...kmkk.... ...kmjk.... ..mjjggm... ..kgjgom... .mjcjggok.. .kjggggok.. mjyyyyyjgm. mkkkmkkkmk. ....jo.....',
 '...m... ..ojm.. ..jgm.. .gjggm. mjyyjom ...g...')
stamp([57],
 'mkkkkkkkkkm mjjjjjjjjgm mjkkgjjkkgm mojkkaaakgm mggoookoogo mgkyyykggom mgkjjjjjjkm kkkkkkkkkkk',
 'mjjjjjk mgkkajm kgokoog kjyyjgm kkkkkkk')
stamp([59],
 '...kkkkk... ..umuuoum.. .mtwwwwwum. muttttttuuu mwgyjyjgjwk mmokmkogmmk kgugoggggok kkkkkkkkkkk',
 '..mtmm. mutwttm mjygywk kgooook kkkkkkk')
stamp([63],
 '..hh...hh.. .si.....is. .s.......s. ..s.....s.. ...h...h... ....ggj.... ....mmo.... ...x...x... ..x.....x.. .m.......k.',
 '.s...s. .s...s. ..h.h.. ...g... ..x.x.. .m...m.')
stamp([64],
 '...kkkkk... ..mh...hm.. .mh.....hm. kdddddddddk kicciciccik .kishhhisk. .kshlilick. .ksilliibk. .khsbbibsk. ..kkkkkkk..',
 '..kmk.. .h...h. kbbddbk kcilcik .kilsd. .kkkkk.')
stamp([65],
 '.ksssk..... .kcock..... .kcyck.kskk .kcock.kyck .kshsk.kosk .kbbbl.klik .kcbck.klik ..kkk..kkk.',
 '.kik... .kyk... .kikksk .klkklk .kikkik .kkkkkk')
stamp([67],
 'mwm.....mwm myyyyyyyyyk mwttytwwttk mccwwjyccwk mwwttmwttwk mwwyyywwyyk mwwyywyyytk mmmmmmmmmmm',
 'mw...wm myyttym mwcyctm mtwyywm myywwym')
stamp([158],
 '....mm..... ...mkmk.... ..mgttmk... .myyyywgm.. .kgkmmgjm.. .mjggjjgm.. .kmtgtgok.. .mgjttggm.. ..kkkkkk...',
 '...m... ..mjm.. .myygm. .mgkom. .mgjgm. ..kkk..')
stamp([77],
 'mwwwwwwwywm mwwjjjwwwtm mwjooojwwtm mwgmmmgwwtm mwoggggggwm mwwgggoottm mwwwywwmtmm mtttttttmmm',
 'mwwwwwm mwjojwm mwogggm mwywoom mtttttm')
stamp([78,115],
 '...kkkkk... ...kjjjk... ....kxk.... ...kxxxk... ..kcxxxxk.. ..kixxxxk.. ..kcyyyyk.. ..kwuyrgk.. ..kixxxbk.. ..kkkkkkk..',
 '..kjjk. ...x... ..kixk. ..kyyk. ..kxxk. ..kkkk.')
stamp([81,179],
 'kkkkkkkkkkk kggggjggjjk kxkxkkkxkxk kkkkkxkkkkk kkkxxkkxkxk kxkkkkkkkxk kgggjgggjjk kkkkkkkkkkk',
 'kkkkkkk kxkxkxk kkxkkxk kxkkkxk kggkjgk')
stamp([88],
 '.....j..... ...jj.jj... ..krrkrrk.. .karryrrak. kararyrarak kraarpaarrk .kkagggakk. ...acyca... ...awwwa... ...mrrrm...',
 '...j... ..joj.. .rarar. raryrar ..rar.. ..ycy.. ..rrr..')
stamp([91],
 'kkkkkkkkkkk kyyojkrkcyk kbbkgcykbbk ksikoorkchk kyykajakyyk kkkkkkkkkkk',
 'kkkkkkk kyarcyk kbgyibk kyrocck kkkkkkk')
stamp([92],
 '......kj... ....kafam.. ..kpkfffrk. .kfffararm. .krfjjarrk. ..krrafpkk. ...kjk..... ..ks....... .ch........',
 '....ja. ..arrak .rafjra .kafrm. .smk... h......')
stamp([96],
 'mkkkkkkkkkm kttwwwwtttk ktmtngtmtuk ktgohhomwuk kwmgngmgtok khgtmothggk kwmttohmtuk kttwutwtuuk kkkkkkkkkkk',
 'kkktkkk kgtthtk kmtgmtk kthtgok kmgthmk kkkkkkk')
stamp([101],
 '.....wt.... ....ko..iii ....wt.c... ....sm..... ....hs..... ....hs..i.. ..ihdbkhk.. ...ikhsik.. .....kkk...',
 '...s..i ...t.c. ...s... ..hs.h. ..isih. ...kk..')
stamp([109],
 'kkkkkkkkkkk ktgguguugtk kugokkkoguk kuokyyykoak kuooyyykook kuooggggoak kutjjjjjtuk kuuuutuuuuk kkkkkkkkkkk',
 'kkkkkkk ktujutk kutyyuk kugjyuk ktgggtm kkkkkkk')
stamp([117],
 '...mmmmm... ..mwtttttm. mgyyyyyygom mtmtwtttmtm mwotugttgwm mwggogogggm mogggwgogom moggtgtogom mkkkkkkkkkm',
 '..mmm.. mgyyygm mttwttm mwgogwm mogwgok mkkkkkk')
stamp([118],
 '.........ks ........kic ......kbsjk .....ksiso. ....kjjgd.. ..khsjg.... .kisgj..... khjgg......',
 '......i ....sic ...hjj. .ksiog. hjjg...')
stamp([120],
 '....ss..i.. ...wttttt.. ..agrasgsr. arwgrawwor. .argrar.ra. ...ggr..k.. ...ggr.....',
 '...s.s. .wotwt. aarraar ..r.r.. ..a.a..')
stamp([135],
 '...ym...... ..mgyrrrrk. ..mtyrcryk. ..mtycccrk. ..mtarrark. ..mtkkkmmm. ..mg....... ..mw....... ..mm.......',
 '.jrrrkm .oycyrm .wrrrkk .g..... .m..... .k.....')
stamp([142],
 '...hsshh.. ..hjcyyjs. ..kcyyyyk. ..kyjcjyk. ..kjjgjjk. ...kjjjk.. ...kshhk.. ...khhsk.. ....kkk...',
 '..hss.. .kycyk. .kjyjk. ..kjk.. ..khk.. ...k...')
stamp([144],
 '...kkkkk... ..krraaak.. .kraryrrak. .karrjyrak. yyrryyrark. ..krjraak.. ...kykkk... ....y...... ....y......',
 '..krak. .kajrak yyryyrk ..krak. ...y... ...y...')
stamp([155],
 '...kkk..... ..kgtgk.... .ko...ok... kyyyyyyyk.. ktogyjgtkkk kggcycgkyym kogyjygkuym kygggggtywm kkkkkkkkkkm',
 '..kkk.. .g...g. kyjggjk kgcygwy kojjkyy kkkkkkm')
stamp([185,186],
 '...g......g kkkkkkkkkkk ktogggogjtk kgkkgggkkgk kgmddmdkkgk kgggjgjgggk kmdkomokmdk kkkkkkkkkkk',
 'kkkkkkk kgogjjk kmdgkdg kjogggk kkkkkkk')
stamp([0],
 'kkkkkkkkkkk kicccicccik kilbdlciaik kllliillllk kmikmiiikik',
 'kiiiiibik kilbbliak kmikkikmk')
stamp([16],
 '..kttkkttk. ..kkykkykk. kkkkkkkkkkk kyyyiyiyyyk krraaaarrak kyykryykyyk krakkrkkark kkkkkkkkkkk',
 '..kpkp. kkkkkkk kyykyyk kryyyrk kkkrkrk')
stamp([17],
 '.....ttww.. mcccccgtccm mpmppkmuppm mkycyjkcukm mgyjajschkm mtyfaahukkim myarccciicm mmmmmmmmmm',
 '....gt. mcciicm mtjchkm mwfsykm myrccim')
stamp([18],
 '..kdhhdk... .khdhddsk.. .ksddbbhk.. .kdbhbddsk. .kihdhhcdk. ..hcyjybdk. ..khsdhikh. ...kdhhsik. ....kkkks..',
 'kddb... kdhdhk. khdbhk. .kgyihk .kihhdk ..kkis.')
stamp([19],
 'mgggggggggm mrkkkkkkkrm mrokkyyykrm mjjgkykykrm mgkkkykykrm mnshshsnhnm mrrrawraarm mkkkkkkkkkm',
 'mgggggm mrkmkrm mgkyykm mhshshm mrrrarm')
stamp([20],
 'kkkkkkkkkkk kwkkwkkwkkk ktuuujutuwk kuywkgwkwyk kywwkgykywk kuytktgktuk kwkkwkkwkkk',
 'kkwkwkw kuuttuk kygygyk ktututk kkwkwkw')
stamp([22],
 '..kk...kk... .kyjkkkyjk.. .kcdbkbcik.. kkbdjkbbjkm. kuooogooouk. ktuuutfppwk. kuuoookuouk. kkkkkkkkkkk.',
 '.kjk.jk. kjbbjbik kuoogouk kutffuuk kkkkkkkk')
stamp([24],
 'ddddddddddd ddhddddhddd dhdhddhhdhd hhpyyyhkkhm mkpyyyypkkm mkppwypkkym mkkpppmkktm mkkkkkkmcam mkkkkkkmwwm',
 'ddddddd dhddddh hkyyhkm mkypkkm mkkkmam mkkkywm')
stamp([27],
 '..jjjjjjj.. .gkkkckkkg. jgwkhhhkygj jgykhhhkygj jgwkhhhkygj .gkkkckkkg. ..ooooooo..',
 '.yjjjj. gskhbkg jykskyj gskhbkg .gogog.')
stamp([30],
 '.hsshshs... .ihshihs... .chshchs... .smsksks... mggggggm... mjuuuujmkjk mgyyyygmkyk mooooommgjk mkkkkkkmkkk',
 'hshs... csis... mmggk.. myyymjk oggomyk kkkkmkk')
stamp([32],
 '.....mg.... ....mm..... ..kpk...... kkkkkkkkkkk khiiiiiiihk khdhdhdkdik khdhdhddhhk khshisidshk kkkkkkkkkkk',
 '...j... ..k.... kshhshk kdhdhdk ksihhsk kkkkkkk')
stamp([36],
 'mtttttttttm mkkyykkkykm mjykkyjyjym mkkyykkkmkm mmmjjmmmjmm myykkyykgym mmmkkmmmkkm ...kwyarrrm ...kwrryyym',
 'mtttttm kjygyjk kmkmkmk myywjjk ...kyrk')
stamp([37],
 '.w...w...w. .w...w...w. mmm.mmm.mmm myykmyykmyk myykmyykmyk mdkmdkkmark mdkmdkkmark myykmyykmyk mmm.mmm.mmm',
 'k..k..k mmmmwmm myymyym mdmmdar myymyym mmmwmmm')
stamp([54],
 '........j.. myyyyyyywym myrrrrrrrym mybbbbbbbym myrtyrtyrdm mywyryyydrm myrryrryydm mwtttttttwm',
 '.....j. myrrrym mybbbym mrryrdm mtttttm')
stamp([68],
 '..mmmmm..... .mwwcccm.... mwcyccwymoo. mwcywcwcmjgo mwyywwccmajk .myyyyccmggo ..mmwmwm.oo.',
 '.kmmk... mcyyyko. mcyywmgk myywcmgo .kmmk.o.')
stamp([74],
 '.kkkk..kkkk. ksshskkosggk khhnskkgogjk kshhskkjgggk kccyckkcccck kcshckkcjjck kcnhckkcgock kccyckkcycck .kkkm..kkkk.',
 '.kk..kk. kshkkgjk kcckkcck kchkkcjk kcckkcck .kk..kk.')
stamp([80],
 'miiiiiiiiim midddiddidm midsiiiiidm miciiidddim misiiidddim midddiiiiim midddiddjm. miiiiiijm.. mmmmmmmm...',
 'iiiiiii iddidid iciiidi idddihj iiiiij. mmmmm..')
stamp([84],
 'goooooooooog .k..k..k..k. .m..m..m..m. .m..m..m..m. .m..m..m..m. kkk.kk.ykkk. upukjjkcckpk .u..j..y..m.',
 'goooooo k.m.k.k k.m.k.k m.j.y.m p.g.c.m')
stamp([86],
 '.w..w..s..w. .w..w..s..w. ak..w..s..w. ra..w..s..w. ra..w..s..w. aw..w..w..w. .w..w.mmm.w. kjkkjkmokkjk mjmmjm...mjm',
 'w.w.s.w r.w.s.w r.w.s.w w.w.s.w w.w.m.w j.j.o.j')
stamp([87],
 '.g..w..s..w. .w..w..s..w. .w..w..s..w. .w..w..s..w. .w..w..s..w. .w..w..s..w. mjmmjmkmkmkm mjmmjm.oo..o mmmmmm......',
 'g.w.s.w w.w.s.w w.w.s.w w.w.s.w w.w.m.m j.j.o.o')
stamp([93],
 '..kkkkkk... .kppkpkok.. kkhnkpkkkyj mkhnkpkkkgg kmhnkpkak.. kmhnkpkkkg. kkhnkpkok.g ..kkkkkk...',
 '.kikk.. mkkkkoj ksdkk.. ksdkkgo .kkk..j')
stamp([98],
 'kkkkkkkkkkk kutttttttuk kuuuogogogu kmmmgkgkgkm kgyjmgogogm kjkgmkkukkm kmgmogogogm kkkkkkkkkkk',
 'kkkkkkk kugogog kkujuju kjkgogm ktmmmmk kkkkkkk')
stamp([102],
 '.....mm.... .....mk.... ....jjk.... mwttttttttm mkmkkkkkkkm moggtymytym mgcooymtdtm mttttyttdtm mtttttttttm',
 '...m... ...j... mwwwwwm mkkkkkm mgwmdym mooytdm')
stamp([106],
 '...kkkkk... ...maarm... ...mrrrm... .....g..... .....g..... .....g..... ksssssssssk khkhkjkhkhk kkkkkkkkkkk',
 '..rra.. ...g... ...g... hhhhhhh mkdjdkk')
stamp([107],
 'kkkkkkkkkkk kjjjjjjjjjk kokskkkkskk kmdhmdkdhdk kggsggggsgk kggggoggggk kkkkkkkkkkk',
 'kgyjjgk kdshdsk kmhdmhk kggoggk kkkkkkk')
stamp([110],
 'mttttttttwm muukkukkutm mrrkkrkkyym matkkrkkryy mrarraraawm muukkukkyym mrukkrrkgym muukkukkyym mkkkkkkkkkm',
 'mtttttm mrkmkym mrkmkam mfrarym mrkmkym mkkkkkm')
stamp([113],
 '....aa..... ...arm..... ...rm...... ..kmm...... mmmrrtttttm mwwrryytwtm mwrmrttwwtm mwwmmtttwtm mmmwwttmmmu',
 '...a... ..rm... mtttttm mwramwm mwktttm mmmmmmm')
stamp([119],
 'kkkkkkkkkkk karrrrarark karrryrayrk krararayyrk kraaaaaaark kkkkkkkkkkk .fafafafaf. .rarararar. .arararar.',
 'kkkkkkk krarrrk kaayrak kkkkkkk .rarar. .farfa.')
stamp([125],
 'kkkkkkkkkkk kmkkkkjjjkk kjyjyjjyjjk kgkgkgogogk kkwyyyyykkk kktyrrywkkk kmwwwwwtkkk',
 'kkkkjjk kjyjgyk koggkgk kyyyrkk kkwyykk')
stamp([128],
 'kkkkkkkkkkk kouuuuuuuok kkakkakkakk kakkakkakkk kkkkkkkkkkk kjkkjkkjkkk kkkjkkjkkjk kkkkkkkkkkk',
 'muuuuum kakakak kkkkkkk kwkwkwk kkkkkkk')
stamp([134],
 'kkkkkkkkkkk kgjggkgjggk kyyyykyjjjk koggokoggjk kgjogkgjogk kkkkkkkkkkk',
 'kkkmkkk jjjmjjj gogkgog kkkmkkk')
stamp([138],
 '...hsisss.. hss....shi. skkkkkki.hi mtyyyytmhm. mttttwwiick .mwwwwycdbk ..mmmmmcdik ......kccck',
 '..shh.. hs..si. myyyshi .mwyyic ..mmcdk ..kmcck')
stamp([146],
 '.......ssss ssissss.... .....i..... .....c..... .hsssssssh. .hddbbbbdh. .hclbylblh. .hibyyylbh. .hibblbbbh. .kkkkkkkkk.',
 '..sssss ss.i... .hhhhs. .hllyh. .blybh. .kkkmk.')
stamp([149],
 '.myym.myym. myyyymyyyym msiiimiiiim .mhhhmhhhm. ..kmyyykk.. ..myyyyym.. ...isiii... ...mmmmm...',
 'yiy.yyym iiimhih. mmmyymm. ..yiiy.. ...hh...')
stamp([163],
 'mtttttttttm knknkhknknk kkkkkkkkkkk kjknknkjknk kkkkkkkkkkk knknknkrknk mmmmmmmmmmm',
 'mtttttm knknknk kjknkjk knknkrk kkkkkkk')
stamp([164],
 'mmmm....... mywym...... mykymmmm... mwwymywym.. mmmmmwkymmm ....mwwmyym ....mmmmuwm ........mmm',
 'mwk.... mywwm.. mmkyym. ..mmywk ....mmm')
stamp([174],
 '.mjjjm...a. .krark.myym mrraarmymum mcyyyrmuyum marycrmuyym mcrycrmywum mcyyyrmuyym mraaarmwtum mkkkkkmtttm',
 'kjjk.a. raromym cyyrmwm crrrmut raarkym kkkkktm')
stamp([183],
 '.mjjjm...a. .kdddk.miim mbdddbmihdm kicyccmidbm kicddcmidhmm kicyccmidam kicyccmibim mbdbbdmiiim mkkkkkmtttm',
 'kjjk.a. bdbdmim cccdmib cdhhmia bdbdkih kkkkktm')
stamp([190],
 '..j.j..gm.. ..j.j.oggm. ..j.j.ojjm. khhshhmjgm. khhhhkmjg.. ..j.j..j... .myyyyyyym. .myrrrrrym. .myyyyyyym.',
 '..j.jgk ..j.jjk shhssg. ..j.jg. .myrrym .mwwwwm')
