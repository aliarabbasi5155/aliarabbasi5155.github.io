---
source: ../alino.md
source-hash: 0abc190f0943
translated-with: deepseek:deepseek-chat
translated: 2026-12-22
---

> ترجمه‌ی ماشینی، برای خواندن راحت‌تر. مرجع، نسخه‌ی انگلیسی است: [alino.md](../alino.md)

# Alino (دستیار سایت)

## خلاصه

Alino دستیار Ali در سایت است: همان orb گلی‌رنگی که دنبال بازدیدکننده می‌آید (یا کلید `/`). بازدیدکننده یک سؤال می‌پرسد و یک جواب کوتاه و گرم از CV علی می‌گیرد، که اغلب اولش یک شوخی دارد. ارجاع‌های شماره‌دار به همان خط‌هایی که از آن‌ها آمده‌اند پرواز می‌کنند. سؤال‌های بی‌ربط یکی از ده رد مهربان را می‌گیرند. یک AI model (DeepSeek یا OpenAI، که در CMS انتخاب می‌شود) جواب‌ها را از طریق یک Cloudflare Worker کوچک می‌نویسد که API key را مخفی نگه می‌دارد. اگر Worker در دسترس نباشد، صفحه خودش از بهترین خط‌های CV جواب می‌دهد. متن انتخاب‌شده در سایت یک chip با عنوان "Ask Alino about this" می‌گیرد.

## تصمیم‌ها

- **ASK-1 · هر سؤال مستقل است: فقط خود سؤال، زبانش و اینکه اولین سؤال است یا نه فرستاده می‌شود؛ هیچ چیزی نگه داشته نمی‌شود.** — `unknown` 2026-11
- **ASK-2 · کلید فقط در encrypted secretهای Cloudflare است، نه در repo، نه در صفحه و نه در chat؛ Worker در هر سؤال CV (`cv.txt` برای هر زبان) را اضافه می‌کند.** — `unknown` 2026-11؛ راه‌اندازی در [cloudflare/alino/README.md](../../../../cloudflare/alino/README.md)
- **ASK-3 · اینکه کدام AI، کدام model و Alino هر چند وقت شوخی کند، در CMS تنظیم می‌شود (Settings → Alino's AI، `_data/alino.yml`، که به‌صورت `/alino.json` publish می‌شود؛ Worker هر چند دقیقه یک بار آن را دوباره می‌خواند).** — `unknown` 2026-11
- **ASK-4 · متن‌های Alino در صفحه (سلام، سؤال‌های پیشنهادی، bubbleها، ردها) در هر زبان زیر Site text → Alino هستند.** — `unknown`

- **ASK-5 · همان Worker نسخه‌های شخصی‌سازی‌شده‌ی سایت را نگه می‌دارد (OUT-4): `GET /v/<id>` برای صفحه (فقط از origin های سایت؛ `?p=1` حساب نمی‌شود)، `PUT` و `DELETE /v/<id>` و `POST /v-opens` برای Japply با upload key (secret به اسم `UPLOAD_KEY`، با مقایسه‌ی constant time، ۲۴ کاراکتر یا بیشتر). ciphertext و شمارنده‌ی open ها در KV store با binding به اسم `VARIANTS` می‌مانند، ۴۰۰ روز؛ بدون آن این آدرس‌ها 503 برمی‌گردانند و Alino تغییری نمی‌کند.** چرا: سایت همین Worker را اجرا می‌کند و نسخه‌ها نمی‌توانند در public repo باشند. — design: بخش ۱۴ redesign در Japply، `user:ali` 2026-12-21؛ how: `ai:claude-code/opus-5.5` 2026-12-22؛ setup در [cloudflare/alino/README.md](../../../../cloudflare/alino/README.md)

## حواست باشه

- سؤال‌های بازدیدکننده‌ها به AI provider انتخاب‌شده می‌رود؛ هر کدام کسری از یک سنت هزینه دارد (DeepSeek پیش‌پرداخت است، پس نمی‌تواند بیشتر از موجودی خرج کند).
- Worker به‌صورت دستی در dashboard کلاودفلر deploy می‌شود: تغییر در `cloudflare/alino/worker.js` تا وقتی آنجا paste و deploy نشود هیچ کاری نمی‌کند.

## تاریخچه

- 2026-12-22 · Worker نسخه‌های شخصی‌سازی‌شده و open هایشان را نگه می‌دارد (PRJ-285).
- 2026-11 · Alino اضافه شد، بعد هوشمندتر شد و AI آن از CMS قابل تغییر است.

<!-- translation blocks: hashes of the English blocks above, so unchanged ones stay unchanged
376804b5d5
7f12c8c687
c3f492e8ad
32490a85df
9938380a0b
dcb02a4f4a
24fdac6550
50d463e267
ff01caab65
d602a47b3e
84eba09ce5
eb8d267a2c
82084b6149
8f9d8d4b9f
595438dd19
-->
