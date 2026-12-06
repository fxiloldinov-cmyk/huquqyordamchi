// "Sodda tilda": kodeks tanlanganda "160-modda" aynan shu kodeks moddasi sifatida topiladi; yashirin manbalar belgisi ekranga chiqmaydi.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import {retrieve,sourcesMarker} from '../netlify/shared/rag.mjs';

const arts=(r,id)=>r.passages.filter(p=>p.doc===id).map(p=>p.art);

test('explain: kodeks nomisiz modda raqami tanlangan kodeksdan olinadi', () => {
 assert.equal(arts(retrieve('160-moddani tushuntiring',{k:6,budget:10000,force:'mk',bareRefs:'mk'}),'mk')[0],'160');
 assert.equal(arts(retrieve('168-modda',{k:6,budget:10000,force:'jk',bareRefs:'jk'}),'jk')[0],'168');
 assert.equal(arts(retrieve('168',{k:6,budget:10000,force:'jk',bareRefs:'jk'}),'jk')[0],'168');
 assert.deepEqual(arts(retrieve('541-modda va 544-modda nima deydi?',{k:6,budget:10000,force:'fk',bareRefs:'fk'}),'fk').slice(0,2),['541','544']);
});

test('explain: aniq kodeks ko‘rsatilgan havola ustun, bazada yo‘q modda to‘qilmaydi, boshqa rejimlar o‘zgarmaydi', () => {
 const r=retrieve('JK 168-modda bilan solishtiring',{k:6,budget:10000,force:'mk',bareRefs:'mk'});
 assert.ok(arts(r,'jk').includes('168')); assert.ok(!arts(r,'mk').includes('168')||r.passages[0].doc==='jk');
 assert.ok(!arts(retrieve('9999-modda',{k:6,budget:10000,force:'mk',bareRefs:'mk'}),'mk').includes('9999'));
 const plain=q=>retrieve(q,{k:6,budget:10000,force:'mk'}).passages.map(p=>p.doc+':'+p.art);
 assert.deepEqual(plain('ish haqi kechiksa nima qilaman'),retrieve('ish haqi kechiksa nima qilaman',{k:6,budget:10000,force:'mk',bareRefs:null}).passages.map(p=>p.doc+':'+p.art));
});

test('explain: chat funksiyasi kirish jumlasini qidiruvdan olib tashlaydi va bareRefs beradi', () => {
 const src=fs.readFileSync('netlify/functions/chat.mjs','utf8');
 assert.match(src,/lastText\.replace\(\/\^\[\\s\\S\]\*\?Savol yoki modda matni:\\s\*\/,''\)\|\|lastText/);
 assert.match(src,/bareRefs:explain\?forced:null/);
});

test('explain: HK:SRC belgisi matndan va nusxadan olib tashlanadi', () => {
 const src=fs.readFileSync('public/explain.js','utf8');
 const explainClean=new Function(src.match(/const explainClean=[^\n]+/)[0]+'return explainClean;')();
 const rag=retrieve('160-modda',{k:6,budget:10000,force:'mk',bareRefs:'mk'});
 const full='Sodda izoh. MK 160-modda.'+sourcesMarker('Sodda izoh. MK 160-modda.',rag);
 assert.equal(explainClean(full),'Sodda izoh. MK 160-modda.');
 assert.equal(explainClean(full.slice(0,full.length-40)),'Sodda izoh. MK 160-modda.'); // oqim o'rtasida uzilgan belgi
 assert.ok(!/md\(explainAnswer\)|writeText\(explainAnswer\)/.test(src));
});
