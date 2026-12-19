---
source: ../product.md
source-hash: 2161f886f948
translated-with: deepseek:deepseek-chat
translated: 2026-12-19
---

> ترجمه‌ی ماشینی، برای خواندن راحت‌تر. مرجع، نسخه‌ی انگلیسی است: [product.md](../product.md)

# Product (سایت شخصی علی)

## Summary

سایت شخصی و CV علی در https://aliarabbasi5155.github.io: کیست، سابقه‌اش، پروژه‌ها، انتشارات و یک بلاگ، به انگلیسی (`/`)، ایتالیایی (`/it/`) و فارسی (`/fa/`، راست به چپ). CV یک canvas از glass paneها روی یک نقشه است؛ پست‌های بلاگ صفحه‌های خودشان را دارند؛ Alino، یک دستیار AI، به سؤال‌ها درباره‌ی CV جواب می‌دهد. GitHub Pages آن را با Jekyll از `master` build می‌کند، پس هر commit روی `master` ظرف چند دقیقه publish می‌شود؛ می‌شود تغییرها را اول در `/lab/` امتحان کرد. علی متن را در یک CMS در `/admin/` یا دستی ویرایش می‌کند. یک ابزار خصوصی "application links" نشان می‌دهد کدام application باعث یک بازدید شده است.

## User story

> به عنوان یک recruiter یا خواننده، می‌خواهم ببینم علی کیست و چه چیزهایی ساخته، به زبان
> خودم، روی هر دستگاهی. — `unknown` (از سایت و تاریخچه‌اش)

## Decisions

- **PRD-1 · یک صفحه، سه زبان (انگلیسی، ایتالیایی، فارسی)، هر کدام در آدرس خودش.** — `unknown` 2026-10-04 و 2026-10-24 (از git history)
- **PRD-2 · توسط GitHub Pages از `master` publish می‌شود؛ هیچ hosting دیگری ندارد.** — `unknown`
- **PRD-3 · محتوا در data fileهاست و از طریق CMS قابل ویرایش است.** — `unknown` 2026-10-04؛ جزئیات در [content.md](content.md)
- **PRD-4 · repo عمومی است؛ تسک‌ها در Linear (خصوصی) هستند و هیچ چیز خصوصی وارد repo یا این صفحه‌ها نمی‌شود.** — `user:ali` 2026-12-19 (راه‌اندازی intent در همین‌جا، با docs عمومی و تسک‌های خصوصی)

## Watch out

- هر چیزی در این repo، از جمله این صفحه‌ها، عمومی است. رکوردهای application، exportها و tokenهای آن‌ها هرگز وارد آن نمی‌شوند.

## History

- 2026-12-19 · Intent v5 راه‌اندازی شد ([Set up intent v5 for Personal Site](https://linear.app/ali-abbasi/issue/PRJ-190)).
- 2026-11 · canvas، Alino، صفحه‌های بلاگ و lab (۱۹ commit تا 2026-11-14).
- 2026-11-04 · Local Image Studio به بلاگ، updates و projects اضافه شد.
- 2026-10-24 · نسخه ایتالیایی؛ 2026-10-04 نسخه فارسی و CMS.

<!-- translation blocks: hashes of the English blocks above, so unchanged ones stay unchanged
2193ba7454
7f12c8c687
2425a0b672
56cff30eed
c17f891c95
32490a85df
85eb1d3554
90337532a0
befb34f2c1
16c2738f8f
d602a47b3e
816874bb1c
82084b6149
e5a057e654
22de9c2b90
a2329b4f05
49d346282b
-->
