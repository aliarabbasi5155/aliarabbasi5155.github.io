---
source: ../outreach.md
source-hash: 671eee6dd870
translated-with: deepseek:deepseek-chat
translated: 2026-12-22
---

> ترجمه‌ی ماشینی، برای خواندن راحت‌تر. مرجع، نسخه‌ی انگلیسی است: [outreach.md](../outreach.md)

# Outreach و analytics

## خلاصه

برای هر job application، علی یک لینک در `/admin/outreach.html` می‌سازد. لینک فقط برچسب‌های ثابت campaign و یک کد تصادفی `r_…` دارد. اینکه لینک برای کدام شرکت یا شخص بوده، فقط در storage همان browser می‌ماند و هرگز در repo نیست. Google Analytics فقط روی سایت واقعی اجرا می‌شود، و آن هم فقط بعد از اینکه visitor در بخش *Privacy settings* در footer گزینه "Allow analytics" را انتخاب کند. این ابزار ثبت می‌کند که مردم کدام بخش‌ها را می‌بینند و چقدر، تا علی بفهمد چه چیزی برای خواننده‌ها جالب است.

Japply، شغل‌یاب علی، برای هر application یک **نسخه شخصی‌سازی‌شده** از سایت می‌سازد: لینک وب‌سایت داخل CV سایت را با عنوان آن CV زیر اسم او باز می‌کند، summary آن به‌عنوان متن about، skills و projects آن اول از همه، و همان CV برای دانلود. لینک بعد از `#` یک key دارد که هیچ سروری آن را نمی‌بیند؛ نسخه به‌صورت encrypted در Worker ذخیره می‌شود، با یک id ساخته‌شده از key fetch می‌شود و در browser بازدیدکننده decrypt می‌شود. Worker تعداد باز شدن‌ها را می‌شمارد.

## تصمیم‌ها

- **OUT-1 · رکوردهای application فقط در local storage مرورگر ذخیره می‌شوند؛ خروجی‌های JSON و CSV خصوصی هستند؛ هیچ اطلاعاتی درباره گیرنده‌ها وارد repo عمومی نمی‌شود.** — `unknown` 2026-10-21
- **OUT-2 · analytics فقط بعد از اینکه visitor اجازه بدهد load می‌شود؛ prompt هرگز خودش باز نمی‌شود؛ Global Privacy Control رعایت می‌شود؛ query parameterها و pathهای ناشناخته حذف می‌شوند.** — `unknown` 2026-10-25
- **OUT-3 · فقط hostname داخل allowlist داده‌های analytics را به دو measurement ID از طریق یک tag loader می‌فرستد؛ صفحه‌های admin چیزی نمی‌فرستند و آن browser را exclude می‌کنند.** — `unknown`

- **OUT-4 · نسخه‌های شخصی‌سازی‌شده برای هر application (PRJ-285، Japply #56): لینک همان آدرس معمولی است با یک key بعد از `#t=` (۳۲ کاراکتر hex) که هرگز به سرور نمی‌رسد. head صفحه key را برای آن بازدید نگه می‌دارد و قبل از اینکه چیز دیگری آن را بخواند از address bar برمی‌دارد؛ `variant.mjs` نسخه را از Worker با یک id ساخته‌شده از key (یک hash جدا) fetch می‌کند، آن را decrypt می‌کند (AES-GCM، با id bind‌شده) و نشان می‌دهد: role، پاراگراف‌های about، ترتیب skills، skill groups و projects، و CV پشت دکمه دانلود، با همان اسم فایل معمول. فقط صفحه انگلیسی تغییر می‌کند. نسخه اشتباه، منقضی یا ناموجود سایت معمولی را نشان می‌دهد. هیچ چیز شخصی‌سازی‌شده‌ای در این repo نیست، و هیچ‌جای صفحه نمی‌گوید برای خواننده ساخته شده.** چرا: یک recruiter که روی لینک CV کلیک می‌کند سمت علی را می‌بیند که با آن شغل جور است، در حالی که repo عمومی در غیر این صورت هر شرکتی را که او برایش application داده منتشر می‌کرد. — design: بخش ۱۴ redesign در Japply، `user:ali` 2026-12-21؛ how: `ai:claude-code/opus-5.5` 2026-12-22
- **OUT-5 · باز شدن یک نسخه (open) روی سرور وقتی نسخه fetch می‌شود شمرده می‌شود (چند بار، اولین و آخرین بار؛ هیچ چیزی درباره بازدیدکننده نیست)، بدون consent banner؛ `#p=…` (علی که از Japply نگاهش می‌کند) شمرده نمی‌شود.** — شمارش بدون consent `user:ali` 2026-12-22 (علی سمت GDPR را می‌داند)؛ preview `ai:claude-code/opus-5.5` 2026-12-22

## حواست باشد

- Browser storage sync نمی‌شود: مرتب JSON را export کن و خصوصی نگهش دار.
- کد outreach مدرکی بر اینکه چه کسی لینک را باز کرده نیست.
- یک open یعنی یک fetch از نسخه: یک mail scanner که صفحه‌ها را اجرا می‌کند می‌تواند یکی حساب شود، و بازدیدکننده‌ای که قبلاً زبان دیگری را انتخاب کرده سایت معمولی را می‌بیند و هیچ حسابی نمی‌شود.
- نسخه‌ها ۴۰۰ روز در KV store مربوط به Worker می‌مانند؛ برای تغییر در کد Worker باید آن را دستی دوباره deploy کرد (cloudflare/alino/README.md).

## History

- 2026-12-22 · نسخه‌های شخصی‌سازی‌شده برای هر application، با تعداد open آن‌ها (PRJ-285).
- 2026-10-25 · prompt مربوط به analytics دیگر خودش باز نمی‌شود.
- 2026-10-21 · analytics، لینک‌های outreach و local preview اضافه شدند.

<!-- translation blocks: hashes of the English blocks above, so unchanged ones stay unchanged
fd06698184
7f12c8c687
0118697e9a
0db3f4554a
32490a85df
1678a3e867
50b5150102
89d2f7f110
93ddbdebba
f84e467dcb
d602a47b3e
237f98a6da
fe8085dd80
b1fb0b0523
0ea26d0f01
82084b6149
17bf574054
3238cd7dfc
e94215246d
-->
