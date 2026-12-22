---
source: ../site.md
source-hash: 43ba98c92492
translated-with: deepseek:deepseek-chat
translated: 2026-12-22
---

> ترجمه‌ی ماشینی، برای خواندن راحت‌تر. مرجع، نسخه‌ی انگلیسی است: [site.md](../site.md)

# Site (بوم، صفحه‌های بلاگ، تم‌ها، زبان‌ها)

## خلاصه

CV یک صفحه است که به شکل canvas چیده شده: pane های شیشه‌ای روی یک map که روی یک dot field متحرک است، دور یک pane برای علی، و هر بخش مثل یک node graph به آن وصل است. بازدیدکننده با لیست بخش‌ها (و map کوچکش)، pill پایین صفحه، drag، wheel، کلیدهای arrow یا Esc برای کل map جابه‌جا می‌شود. روی موبایل هر pane کل صفحه را پر می‌کند: برای حرکت swipe کنید، برای map دو انگشت (pinch) بزنید. Experience و Projects و Education و Publications تایم‌لاین هستند و آیتم‌هایشان باز و بسته می‌شوند. هر پست بلاگ صفحه‌ی خودش را با cover و دکمه‌های share دارد. سایت تیره باز می‌شود و با یک switch به تم روشن می‌رود. اولین بازدید یک language picker نشان می‌دهد. `/cv.txt` نسخه‌ی plain text رزومه است.

## تصمیم‌ها

- **SITE-1 · The canvas: pane ها روی یک map، روی موبایل هر pane یک صفحه؛ جای و اندازه‌ی هر pane همان خط `places` در `_layouts/cv.html` است؛ در فارسی راست‌به‌چپ mirror می‌شود.** — `unknown` 2026-11 (از git history)
- **SITE-2 · تایم‌لاین برای Experience و Projects و Education و Publications؛ چیزی که فعلی است باز شروع می‌شود و یک نقطه‌ی coral دارد.** — `unknown` 2026-11
- **SITE-3 · dot field برای هر pane شکلی از کارهای علی می‌گیرد (neural network، Lorenz attractor، knowledge graph، swiss roll، brain، قوس Arak-to-Turin، football).** — `unknown` 2026-11
- **SITE-4 · عکس علی کمی نفس می‌کشد؛ صورت هیچ‌وقت تغییر نمی‌کند؛ با reduced motion ثابت می‌ماند.** — `unknown` 2026-11
- **SITE-5 · پست‌های بلاگ صفحه‌ی خودشان را دارند (`/blog/<slug>/` و نسخه‌های `/it/`، `/fa/`) با cover، زمان مطالعه، دکمه‌های share و زبان‌های دیگر.** — `unknown` 2026-11
- **SITE-6 · سایت تیره باز می‌شود؛ switch خورشید/ماه آن را روشن می‌کند و در همان browser یادش می‌ماند.** — `unknown` 2026-11-06 (قبلاً از system پیروی می‌کرد)
- **SITE-7 · اولین بازدید از `/` با یک language picker باز می‌شود (یک pane شیشه‌ای برای هر culture)؛ لینک‌های campaign از آن رد می‌شوند؛ `/?picker` آن را نشان می‌دهد بدون اینکه یادش بماند.** — `unknown` 2026-10-28
- **SITE-8 · رنگ‌ها یک‌بار در `styles.css` به‌صورت `light-dark(…)` تعریف می‌شوند.** — `unknown`
- **SITE-9 · یک لینک شخصی‌سازی‌شده (`#t=…`، OUT-4) مثل هر لینک دیگری به صفحه، از language picker می‌گذرد؛ درست بعد از مرحله‌ی picker، صفحه key را برای آن visit نگه می‌دارد و از address bar حذف می‌کند، بنابراین opening animation و بقیه‌ی چیزها آدرس ساده را می‌بینند.** — `ai:claude-code/opus-5.5` 2026-12-22

## حواست باشد

- تغییرات visual را اول در lab امتحان کنید ([dev-workflow.md](dev-workflow.md)، DEV-4).

## تاریخچه

- 2026-12-22 · key یک لینک شخصی‌سازی‌شده فوراً از address bar خارج می‌شود (PRJ-285).
- 2026-11-14 · pane علی در صفحه‌ی موبایل جا می‌شود.
- 2026-11-06 · تیره باز می‌شود؛ map موبایل، تایم‌لاین‌ها و شکل‌های dot زنده شدند.
- 2026-11 · canvas شد خود سایت؛ پست‌های بلاگ صفحه‌ی خودشان را گرفتند.
- 2026-10-28 · language picker در اولین بازدید.

<!-- translation blocks: hashes of the English blocks above, so unchanged ones stay unchanged
8f31103921
7f12c8c687
443513e091
32490a85df
6a70f725e3
6d2da4b89f
8738efb544
228005058a
58848fc225
31030eea17
017eafe23d
d38b519633
831d645d3f
d602a47b3e
c8c9ac35a6
82084b6149
756837d4c2
34ae75aacf
d51a6c153b
0780346fd7
2389826e16
-->
