// Yangiliklar lotin yozuvida: lex.uz lotin lentasi birinchi, kirill zaxirasi frontendda lotinga o'giriladi.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import '../public/legal-core.js';
const {toLatin}=globalThis.HKCore;

test('kirill → lotin: o‘zbek harflari, e/ye, tutuq va katta harflar', () => {
 assert.equal(toLatin('Ўзбекистон Республикаси Президентининг қарори'),'O‘zbekiston Respublikasi Prezidentining qarori');
 assert.equal(toLatin('Енгил саноат ҳуқуқ ғалла эълон оилада'),'Yengil sanoat huquq g‘alla e’lon oilada');
 assert.equal(toLatin('ЎЗБЕКИСТОН ПҚ-407'),'O‘ZBEKISTON PQ-407');
 assert.equal(toLatin('Shahar oʻzgarmaydi 2026'),'Shahar oʻzgarmaydi 2026'); // lotin matn o'zgarmaydi
});

test('RSS: lotin lentasi birinchi, sarlavha lotinga o‘giriladi', () => {
 const src=fs.readFileSync('netlify/functions/news.mjs','utf8');
 assert.match(src,/RSS_URLS = \["https:\/\/lex\.uz\/uz\/rss", "https:\/\/lex\.uz\/rss"\]/);
 const ui=fs.readFileSync('public/ui.js','utf8');
 assert.match(ui,/escapeHtml\(lat\(it\.title\)\)/); assert.match(ui,/organName\(lat\(it\.organ\)\)/);
});

// TEST ONLY: lex.uz lentasidagi tavsif shakllari (2026-12-03 holatiga), hujjat nomlari shartli.
test('RSS: sana va raqam lotin hamda kirill lentasida ajratiladi', async () => {
 const {parseRss}=await import('../netlify/functions/news.mjs');
 const item=(link,desc)=>`<item><title>Sinov hujjati</title><link>${link}</link><description><![CDATA[${desc}]]></description></item>`;
 const got=parseRss([
  item('/uz/docs/1','Oʻzbekiston Respublikasi Vazirlar Mahkamasi huzuridagi qoʻmitaning qarori рег. № МЮ 3980. Qabul qilingan sana 02.12.2026. Kuchga kirish sanasi 04.03.2027'),
  item('/uz/docs/-2','Oʻzbekiston Respublikasi Prezidentining Farmoni №PF-256. Qabul qilingan sana 01.12.2026. Kuchga kirish sanasi 02.12.2026'),
  item('/docs/-3','Ўзбекистон Республикаси Вазирлар Маҳкамаси ҳузуридаги қўмитанинг қарори АВ рег. № 3980. Қабул қилинган сана 02.12.2026. Кучга кириш санаси 04.03.2027'),
  item('/docs/4','Ўзбекистон Республикаси Президентининг Фармони ПФ-256-сон. Қабул қилинган сана 01.12.2026. Кучга кириш санаси 02.12.2026'),
  item('/docs/5','Ўзбекистон Республикаси Вазирлар Маҳкамасининг қарори 657-сон. Қабул қилинган сана 02.12.2026. Кучга кириш санаси 03.12.2026'),
  item('/docs/6','Tavsif boshqa shaklda'),
 ].join(''));
 assert.deepEqual(got.map(i=>[i.reg,i.adopted,i.effective]),[['AV reg. № 3980','02.12.2026','04.03.2027'],['№ PF-256','01.12.2026','02.12.2026'],['AV reg. № 3980','02.12.2026','04.03.2027'],['№ ПФ-256','01.12.2026','02.12.2026'],['№ 657','02.12.2026','03.12.2026'],[null,null,null]]);
 assert.equal(got[0].organ,'Oʻzbekiston Respublikasi Vazirlar Mahkamasi huzuridagi qoʻmitaning qarori');
 assert.equal(got[3].organ,'Ўзбекистон Республикаси Президентининг Фармони'); assert.equal(toLatin(got[3].reg),'№ PF-256');
 assert.equal(got[5].organ,'Tavsif boshqa shaklda');
 const ui=fs.readFileSync('public/ui.js','utf8');
 assert.match(ui,/escapeHtml\(regLabel\(it\.reg\)\)/); assert.match(ui,/escapeHtml\(dayOf\(data\.updated\)\)/);
});
