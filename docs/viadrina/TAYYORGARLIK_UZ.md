# 8-dekabr uchrashuviga tayyorgarlik

Uchrashuv: 2026-12-08, 11:00 (Germaniya vaqti), Europa-Universität Viadrina Gründungszentrum, Founders Area co-working, AM binosi, Logenstraße 3, Frankfurt (Oder). Aloqa: Natalie Klyk.

Holat (2026-12-07, 16:00 Toshkent): jonli sayt hali eski versiyada, AI javob bermaydi (Gemini billing sozlanmagan). Shuning uchun demo noutbukdan, lokal serverdan ko‘rsatiladi. Lokal serverda AI javoblari soxta (MOCK), buni uchrashuvda ochiq ayting.

## 1. Bugun kechqurun (30 daqiqa)

1. Noutbukni quvvatlang, zaryadlovchini soling.
2. Lokal serverni bir marta sinab ko‘ring (pastdagi buyruq), sahifalar ochilishini tekshiring.
3. `ONE_PAGER_EN.md` dagi [name], [email], [phone] o‘rniga o‘z ma’lumotingizni yozing va 2–3 nusxa chop eting (yoki PDF qilib telefonga saqlang).
4. Nutqni ovoz chiqarib 2 marta o‘qing, vaqtni o‘lchang (2 daqiqadan oshmasin).
5. Agar ulgursangiz: AI Studio’da billingni yoqing va Netlify’da farrukhbekfarruxfx hisobi bilan deploy qiling. Ulgurmasangiz, lokal demo yetarli.

## 2. Demo: lokal serverni ishga tushirish

Loyiha papkasida terminal oching:

```bash
node scripts/dev-mock.mjs --port 4174
```

Brauzerda oching va yorliq qilib qo‘ying:

- `http://localhost:4174/` (bosh sahifa)
- `http://localhost:4174/demo/international/` (inglizcha demo, 3 ta tayyor misol)
- `http://localhost:4174/vaziyat/ish-haqi-kechikishi/` (qo‘llanma sahifasi)

Internet kerak emas. Uchrashuvdan oldin serverni ishga tushirib, noutbukni yopmasdan olib boring.

## 3. Demo ssenariysi (5 daqiqa)

1. **Bosh sahifa** (30 soniya). Tilni English ga o‘tkazing. "Odam muammosini oddiy so‘z bilan yozadi."
2. **Qidiruv** (1 daqiqa). `ish haqi kechikdi` deb yozing. Topilgan moddalar va lex.uz havolasini ko‘rsating. Keyin `JK 168` deb yozing: aniq modda ochiladi.
3. **Inglizcha demo** `/demo/international/` (2 daqiqa).
   - 2-misol (kechikkan yetkazib beruvchi): javob, o‘ng tomonda rasmiy parchalar, manba tekshiruvi.
   - 3-misol (viza): tizim "bazada yo‘q" deydi va AI’ni chaqirmaydi. Bu eng muhim joy: tizim bilmagan narsasini to‘qimaydi.
   - Sahifadagi DEMO belgisini o‘zingiz ko‘rsating: javob matni oldindan yozilgan, manbalar va tekshiruv haqiqiy tizimdan.
4. **Kazus ustaxonasi** (1 daqiqa). Talabalar uchun: tahlil, maslahat rejimi, Word eksporti.
5. **Qamrov sahifasi** `#qamrov` (30 soniya). Qaysi hujjat bazada bor, qaysi biri yo‘q.

Zaxira reja: noutbuk ishlamasa, telefonda jonli saytni oching (eski ko‘rinish, AI’siz) va bir sahifalik ma’lumotni bering.

## 4. Nutq (inglizcha, taxminan 2 daqiqa)

> Thank you for your time. My name is [name]. [One sentence about your background.] I have just started at Viadrina.
>
> In Uzbekistan the laws are public, but they are written for lawyers. If your employer does not pay your salary, you do not know which code to open. And a general chatbot can answer fluently and still cite an article that does not exist.
>
> I am building HuquqYordamchi, which means "Legal Assistant". It is a free website. You describe your problem in plain words. The system first searches a local database of the official texts, fifteen codes and laws, about six thousand articles. Only then does the AI write an explanation, and only from those excerpts. After that, the system checks every article the AI mentioned against the database and shows the result to the user.
>
> If the database does not cover a topic, the system says so. I will show you this in the demo.
>
> There are also thirty-two step-by-step guides for everyday situations, document templates, and a workshop where law students practise case studies.
>
> I want to be clear about the stage. This is a test version. No lawyer has reviewed the content yet, there is no company and no revenue. The public site runs an older version, so I will show the current one from my laptop.
>
> I came here for three things: your feedback on the idea, advice on how to found this properly from Germany, and contacts to mentors and to lawyers who can review the content.
>
> May I show you a short demo?

## 5. Savollarga halol javoblar

| Savol | Javob |
|---|---|
| How many users do you have? | "I do not have reliable numbers yet. The site is in a test phase." Raqam to‘qimang. |
| How do you earn money? | "It is free now. Ideas: a paid plan for students and a business product in English. Nothing is decided and nothing is sold yet." |
| Is the legal content correct? | "The texts are the official ones from lex.uz. The explanations are not reviewed by a lawyer yet. That is my next step." |
| Which AI do you use? | "Google Gemini, only with excerpts from my own database. Personal identifiers are masked before sending." |
| What about data protection? | "The site is hosted on Netlify outside Uzbekistan. This needs a legal check, and I would like advice on it." |
| Why from Germany? | "I study here. I have started a small section for Uzbek students in Germany, built only from official German sources." |
| What do you need from us? | Nutqdagi uch narsa: fikr, ta’sis bo‘yicha maslahat, aloqalar. |

## 6. O‘zingiz bilan oling

- Noutbuk va zaryadlovchi, telefon (internet tarqatish uchun).
- Bir sahifalik ma’lumot, 2–3 nusxa.
- Talabalik guvohnomasi.
- Daftar: maslahat va ismlarni yozib olish uchun.
