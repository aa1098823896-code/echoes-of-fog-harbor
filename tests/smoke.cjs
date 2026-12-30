// First case via ordinary pointer input. Each route starts with a clean browser context.
const assert = require('node:assert/strict')
const {chromium} = require('playwright')
const {pathToFileURL} = require('node:url')
const {resolve} = require('node:path')
const langs = require('../制作/回声/本地化/发行语言.json')
const base = process.argv[2] || pathToFileURL(resolve(__dirname, '../dist/index.html')).href
const full = process.argv.includes('--full')
async function run() {
  const browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || 'chrome'})
  try {
    for(const code of (full ? langs : ['en', 'zh-Hans'])) {
      const route = full ? [0,1,2] : [0]
      for(const i of route) {
        const target = new URL(base)
        target.searchParams.set('lang',code)
        const p = await browser.newPage({viewport:{width:1440,height:810},reducedMotion:'reduce'})
        const errors = []
        p.on('pageerror',e=>errors.push(String(e)))
        let http = await p.goto(target.href,{waitUntil:'domcontentloaded',timeout:45000})
        if(target.protocol!=='file:') assert.equal(http.status(),200)
        await p.waitForFunction(()=>window.echoReady||document.body.dataset.error,null,{timeout:20000})
        assert.equal(await p.evaluate(()=>document.documentElement.lang), code)
        const click = async id => {
          const point=await p.evaluate(id=>{
            const z=zones.find(o=>o.id===id)
            if(!z) throw new Error(id+" missing on "+ui.page)
            const r=stage.getBoundingClientRect(),[x,y,w,h]=z.r
            return [r.left+(x+w/2)*r.width/480,r.top+(y+h/2)*r.height/270]
          },id)
          await p.mouse.click(...point)
        }
        await p.waitForFunction(()=>zones.some(z=>z.id==='start'))
        for(const z of ['start','fact0','go','fact1','go','show0','stub1','route'+i,'yes'])await click(z)
        const [page,balance,done] = await p.evaluate(()=>[ui.page,g.purse,checked(0)])
        assert.deepEqual([page,balance,done],['consequence',[59,64,78][i],1])
        await click('visit')
        await click('visit')
        assert.equal(await p.evaluate(()=>g.purse),balance)
        if(i===0) {
          for(const z of ['go','porridge','go','yes','go','go'])await click(z)
          assert.deepEqual(await p.evaluate(()=>[g.day,ui.page]),[2,'watch'])
        }
        assert.deepEqual(errors,[])
        console.log(code, i, page, balance, i===0?'day 2':'reviewed')
        await p.close()
      }
    }
  } finally { await browser.close() }
}
run().catch(e=>{console.error(e);process.exitCode=1})
