(()=>{try{
 const q=s=>document.querySelector(s);
 for(let i=9;i<=15;i++){
  const hash='#p'+String(i).padStart(2,'0');location.hash=hash;window.dispatchEvent(new HashChangeEvent('hashchange'));
  if(q('#pt-guide').open)throw Error('guide not reset');
  q('#pt-shortcut').click();
  if(location.hash!==hash||!q('#pt-guide').open||q('#pt-body ol').children.length<4)throw Error('guide '+i);
  const img=q('#pt-body img');
  if(i<=11&&(!img||!img.src.startsWith('data:image/jpeg;base64,')||!img.alt))throw Error('PT archive image '+i);
  if(i>11&&(img||!q('#pt-body figcaption').textContent.includes('belum tersedia')))throw Error('diagram labeling '+i);
  if(document.documentElement.scrollWidth>innerWidth)throw Error('overflow '+i);
 }
 document.body.dataset.guidetest='PASS 7 guides; 3 embedded course captures; 4 labeled lab schematics; '+innerWidth+'px';
}catch(e){document.body.dataset.guidetest='FAIL '+e.message}
if(parent!==window)parent.postMessage([document.body.dataset.test,document.body.dataset.guidetest],'*');
})();
