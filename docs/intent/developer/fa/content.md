---
source: ../content.md
source-hash: 70df93558c16
translated-with: deepseek:deepseek-chat
translated: 2026-12-19
---

> ترجمه‌ی ماشینی، برای خواندن راحت‌تر. مرجع، نسخه‌ی انگلیسی است: [content.md](../content.md)

# محتوا و CMS

## خلاصه

همهٔ متن‌ها داده هستند: بخش‌های CV در `_data/<lang>/*.yml` (همان فایل‌ها در `en`، `it` و `fa`)، پست‌های بلاگ در `_blog/<lang>/<slug>.md` (همان slug در همهٔ زبان‌ها)، منوها و دکمه‌ها در `_data/<lang>/ui.yml`، زبان‌ها و ترتیبشان در `_config.yml`. علی آن را در Sveltia CMS در `/admin/` ویرایش می‌کند و با یک GitHub fine-grained token فقط برای همین repo وارد می‌شود. هر save یک commit به `master` است و سایت در یک یا دو دقیقه rebuild می‌شود.

## تصمیم‌ها

- **CMS-1 · Sveltia CMS با یک fine-grained token (Contents: read and write، فقط همین repository)؛ هیچ سرویس login دیگری نیست.** — `unknown` 2026-10-04
- **CMS-2 · لیست‌ها بین زبان‌ها مشترک هستند (`i18n: duplicate`): اضافه کردن، حذف کردن یا تغییر ترتیب در انگلیسی، همین کار را در ایتالیایی و فارسی هم می‌کند؛ متن هر آیتم به‌ازای هر زبان جداست.** — `unknown`
- **CMS-3 · تصویر کاور (cover) یک بلاگ‌پست از front matter آن می‌آید (`image`، `image_thumb`، `image_alt`، و `cover_side` برای تصویر عمودی)؛ پروژه‌ها، شغل‌ها، مدارک تحصیلی و publications می‌توانند تصویر با caption جداگانه برای هر زبان داشته باشند.** — `unknown` 2026-11
- **CMS-4 · AI الینو (provider، model، و اینکه هر چند وقت یک‌بار سرکوفت بزند) یک تنظیم CMS است ([alino.md](alino.md)).** — `unknown` 2026-11
- **CMS-5 · به‌صورت local، `./bin/dev` به‌همراه «Work with Local Repository» در Chrome یا Edge فایل‌ها را بدون commit ویرایش می‌کند.** — `unknown`

## حواست باشد

- save در CMS فوراً publish می‌شود (به `master` commit می‌کند).
- token هرگز به داخل repo یا این صفحه‌ها نمی‌رود.

## تاریخچه

- 2026-10-04 · محتوا به CMS منتقل شد.

<!-- translation blocks: hashes of the English blocks above, so unchanged ones stay unchanged
cb17267a99
7f12c8c687
501d45fd9a
32490a85df
cbb2c405c9
570df896b3
6b1487cbd6
6cc313dcbd
112ab8a81e
d602a47b3e
c2fd517ddf
479affd15a
82084b6149
b5035181e2
-->
