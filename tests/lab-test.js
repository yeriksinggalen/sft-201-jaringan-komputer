(()=>{
 const assert=(x,msg)=>{if(!x)throw Error(msg)};
 let count=0,exercises=0;
 try{
 for(const m of SFTModules.filter(m=>m.id>=9)){
   location.hash='#p'+String(m.id).padStart(2,'0');
   window.dispatchEvent(new HashChangeEvent('hashchange'));
   el('reset').click();
   const walk=(i,s)=>{
     if(i<m.controls.length){
       const [k,,opts]=m.controls[i];
       for(const [v] of opts)walk(i+1,{...s,[k]:v});
       return;
     }
     setControls(s);render();
     assert(trace.length>=2,'trace '+m.id);
     assert(el('net').querySelectorAll('rect').length===m.run(s).nodes.length,'nodes');
     assert(!el('net').outerHTML.includes('NaN'),'geometry');
     assert(el('diff').children.length===m.run(s).metrics.length,'comparison');
     if(m.id===13){
       assert(el('net').querySelectorAll('line').length===6,'return');
       assert(trace.length===(s.go==='no'?2:s.back==='yes'?6:5),'directions');
     }
     if(m.id===15)assert(el('extra').querySelectorAll('td').length===4,'matrix');
     if(m.id===9&&s.size==='22'&&s.capacity==='24'&&s.reserve==='20')assert(el('detail').textContent.includes('Kurang 4 port'),'shortage');
     if(m.id===10&&s.pool==='0')assert(trace.length===2,'no lease');
     if(m.id===14&&s.fault==='name'&&s.fix==='none')assert(trace.at(-1)[1].includes('tidak cocok'),'DNS');
     el('next').click();assert(index===0,'next');
     el('pin').click();assert(!el('diff').querySelector('.changed'),'pin');
     count++;
   };
   walk(0,{});
   el('reset').click();el('challenge').click();
   for(const item of casesByLesson[m.id]){
     assert(el('lab').hidden&&el('explanation').hidden&&el('apply').hidden,'hide solution');
     const choices=[...el('answers').children];
     choices.find(btn=>btn.textContent!==item[3]).click();
     assert(el('apply').hidden&&el('feedback').textContent.includes('Belum'),'retry');
     choices.find(btn=>btn.textContent===item[3]).click();
     assert(!el('apply').hidden,'correct');
     el('apply').click();
     assert(el('diff').querySelector('.changed'),'outcomes '+m.id);
     for(const [k,v] of Object.entries(item[1]))assert(current[k]===v,'changed '+k);
     el('challenge').click();el('nextcase').click();exercises++;
   }
   el('explore').click();el('reset').click();
 }
 document.body.dataset.labtest='PASS '+count+' scenarios, '+exercises+' cases at '+innerWidth;
 }catch(e){document.body.dataset.labtest='FAIL '+e.message+' '+e.stack.slice(0,200)}
})();
