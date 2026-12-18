// From the project root, after building index.html, run with Node and jsdom installed.
const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');
const source=fs.readFileSync('index.html','utf8');
const storage=new Map();let posts=0;
function client(){
  const w=new JSDOM(source,{runScripts:'dangerously',url:'https://example.test/#p09',beforeParse(win){
    win.HTMLElement.prototype.scrollIntoView=function(){};
    win.IntersectionObserver=class {observe(){} disconnect(){}};
  }}).window;
  const el=id=>w.document.getElementById(id);
  w.fetch=async(url,opts)=>{
    assert.equal(opts.credentials,'omit');
    const payload=opts.body?JSON.parse(opts.body):null;
    const n=payload?.lesson||Number(new URL(url).searchParams.get('lesson'));
    const list=storage.get(n)||[];
    if(payload){
      posts++;assert.equal(payload.answer,'6');
      const item={id:'mock'+posts,body:payload.body,name:payload.name||'Anonim',time:Date.now(),reply:payload.reply};
      list.unshift(item);storage.set(n,list);
      return {ok:true,json:async()=>({ok:true,lesson:n,item})};
    }
    return {ok:true,json:async()=>({ok:true,lesson:n,key:'test',a:4,b:2,items:[...list],total:list.length,more:false})};
  };
  const input=(id,text)=>{el(id).value=text;el(id).dispatchEvent(new w.Event('input'))};
  const go=async n=>{w.location.hash='#p'+String(n).padStart(2,'0');w.dispatchEvent(new w.HashChangeEvent('hashchange'));await w.loadForum(true)};
  return {el,w,input,go};
}
(async()=>{
 const a=client(),b=client();
 for(let n=9;n<=15;n++){
   await a.go(n);assert.equal(a.el('posts').children.length,0);
   const msg='P'+n+' <img src=x> & <script>test</script>';
   a.input('note',msg);assert(!a.el('draftCard').hidden);assert.equal(a.el('draftText').textContent,msg);
   assert.equal(storage.get(n),undefined);assert(a.el('sendPost').disabled);
   a.input('sumInput','6');await a.el('sendPost').onclick();
   assert.equal(a.el('note').value,msg);assert(a.el('draftCard').hidden);
   await b.go(n);assert.equal(b.el('posts').children.length,1);
   assert.equal(b.el('posts').querySelector('p').textContent,msg);
   assert.equal(b.el('posts').querySelector('img,script'),null);
   b.el('posts').querySelector('button').click();b.input('nickname','Peserta');b.input('review','Tanggapan '+n);b.input('sumInput','6');
   await b.el('sendPost').onclick();await a.w.loadForum(true);
   assert.equal(a.el('posts').children.length,2);assert(a.el('posts').querySelector('.replyRef').textContent.includes(msg));
 }
 await a.go(9);assert(a.el('note').value.startsWith('P9 '));
 a.input('review','Draf untuk koneksi terputus');a.input('sumInput','6');a.w.fetch=async()=>{throw Error('offline')};
 await a.el('sendPost').onclick();assert(a.el('sendStatus').textContent.includes('belum terkonfirmasi'));
 assert.equal(a.el('review').value,'Draf untuk koneksi terputus');
 assert.equal(posts,14);console.log('PASS 7 isolated rooms, 2 clients, private preview, 14 submissions/replies, plain text and offline recovery');
 a.w.close();b.w.close();
})().catch(err=>{console.error(err);process.exitCode=1});
