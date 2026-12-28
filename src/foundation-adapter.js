// Adapt the seven verified foundation models to the established SFT201 lab renderer.
// Existing calculation functions are deliberately unchanged.
globalThis.SFTFoundationCases=globalThis.SFTFirstCases;
globalThis.SFTModules.push(...globalThis.SFTFirstModels.map(m=>({
 id:m.id,title:m.title,intro:m.desc,source:m.source,
 controls:Object.entries(m.controls).map(([k,c])=>[k,c.label,c.values]),
 run(s){const r=m.run(s);const v=r.result.map(x=>x[1]),pct=(a,b)=>Math.round(100*a/b);
 const bars=({
 1:()=>[['Payload dalam frame',pct(parseInt(v[0]),parseInt(v[3]))],['Overhead frame',pct(parseInt(v[4]),parseInt(v[3]))]],
 2:()=>[['Sambungan aktif',pct(v[1],v[0])],['Node terjangkau',pct(parseInt(v[2]),5)]],
 3:()=>[['Port tujuan aktif untuk penerusan',pct(r.edges.filter(([a,b,ok])=>a===0&&ok).length,3)]],
 4:()=>[['Kondisi jalur tersedia',s.link==='up'?100:0],['Respons tujuan',v[3]==='Respons diterima'?100:0]],
 5:()=>[['Link aktif',s.link==='up'?100:0],['Konektivitas konseptual',v[3]==='Berhasil'?100:0]],
 6:()=>[['Kebutuhan dibanding kapasitas (maks. 100%)',pct(Number(s.need),v[4])]],
 7:()=>[['Pemakaian blok /24 (maks. 100%)',pct(parseInt(v[3]),256)]]
 })[m.id]();
 return {nodes:r.nodes,links:r.edges,metrics:r.result,bars,
 steps:r.result.map(([k,v])=>k+': '+v),takeaway:r.note};}
})));
