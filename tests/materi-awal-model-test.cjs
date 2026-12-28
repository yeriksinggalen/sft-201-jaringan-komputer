const assert=require('node:assert/strict');const {models,calc,topology}=require('../src/materi-awal-models.js');
let count=0;for(let m of models){let keys=Object.keys(m.controls);function walk(i,s){if(i<keys.length){const k=keys[i];for(const [v] of m.controls[k].values)walk(i+1,{...s,[k]:v});return}const out=m.run(s);assert.ok(out.result.length>=4);assert.ok(out.nodes.length>=4);assert.ok(out.edges.every(([a,b,valid])=>a!==b&&a>=0&&b>=0&&a<out.nodes.length&&b<out.nodes.length&&typeof valid==='boolean'));assert(!JSON.stringify(out).includes('NaN'));count++}walk(0,{})}
assert.deepEqual(calc('192.0.2.65',26),{network:'192.0.2.64',broadcast:'192.0.2.127',first:'192.0.2.65',last:'192.0.2.126',mask:'255.255.255.192',hosts:62,size:64});
assert.equal(topology('mesh',5).length,10);assert.equal(topology('ring',5).length,5);
assert.equal(models[1].run({topology:'star',fault:'first',media:'1000'}).result[2][1],'4/5');assert.equal(models[1].run({topology:'mesh',fault:'first',media:'1000'}).result[2][1],'5/5');
assert.equal(models[2].run({table:'learn',destination:'b',port:'up'}).result[2][1],'2');assert.equal(models[2].run({table:'empty',destination:'b',port:'up'}).result[2][1],'2, 3, 4');
assert.equal(models[3].run({service:'icmp',link:'up',endpoint:'up'}).result[1][1],'Tidak ada port');
assert.equal(models[4].run({peer:'other',link:'up',gateway:'none'}).result[3][1],'Gagal');assert.equal(models[4].run({peer:'other',link:'up',gateway:'route'}).result[3][1],'Berhasil');
assert.equal(models[6].run({plan:'60,30,12',method:'vlsm',ipv6:'48'}).result[3][1],'112 dari 256');assert.equal(models[6].run({plan:'120,100,80',method:'flsm',ipv6:'64'}).result[5][1],'Ruang tidak cukup');
console.log('PASS '+count+' combinations + 12 explicit invariants');
