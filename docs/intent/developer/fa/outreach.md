---
source: ../outreach.md
source-hash: 4ae3b0e4624f
translated-with: deepseek:deepseek-chat
translated: 2026-12-19
---

> ترجمه‌ی ماشینی، برای خواندن راحت‌تر. مرجع، نسخه‌ی انگلیسی است: [outreach.md](../outreach.md)

# Outreach و analytics

## خلاصه

برای هر job application، علی یک لینک در `/admin/outreach.html` می‌سازد. لینک فقط برچسب‌های ثابت campaign و یک کد تصادفی `r_…` دارد. اینکه لینک برای کدام شرکت یا شخص بوده، فقط در storage همان browser می‌ماند و هرگز در repo نیست. Google Analytics فقط روی سایت واقعی اجرا می‌شود، و آن هم فقط بعد از اینکه visitor در بخش *Privacy settings* در footer گزینه "Allow analytics" را انتخاب کند. این ابزار ثبت می‌کند که مردم کدام بخش‌ها را می‌بینند و چقدر، تا علی بفهمد چه چیزی برای خواننده‌ها جالب است.

## تصمیم‌ها

- **OUT-1 · رکوردهای application فقط در local storage مرورگر ذخیره می‌شوند؛ خروجی‌های JSON و CSV خصوصی هستند؛ هیچ اطلاعاتی درباره گیرنده‌ها وارد repo عمومی نمی‌شود.** — `unknown` 2026-10-21
- **OUT-2 · analytics فقط بعد از اینکه visitor اجازه بدهد load می‌شود؛ prompt هرگز خودش باز نمی‌شود؛ Global Privacy Control رعایت می‌شود؛ query parameterها و pathهای ناشناخته حذف می‌شوند.** — `unknown` 2026-10-25
- **OUT-3 · فقط hostname داخل allowlist داده‌های analytics را به دو measurement ID از طریق یک tag loader می‌فرستد؛ صفحه‌های admin چیزی نمی‌فرستند و آن browser را exclude می‌کنند.** — `unknown`

## حواست باشد

- Browser storage sync نمی‌شود: مرتب JSON را export کن و خصوصی نگهش دار.
- کد outreach مدرکی بر اینکه چه کسی لینک را باز کرده نیست.

## History

- 2026-10-25 · prompt مربوط به analytics دیگر خودش باز نمی‌شود.
- 2026-10-21 · analytics، لینک‌های outreach و local preview اضافه شدند.

<!-- translation blocks: hashes of the English blocks above, so unchanged ones stay unchanged
fd06698184
7f12c8c687
0118697e9a
32490a85df
1678a3e867
50b5150102
89d2f7f110
d602a47b3e
237f98a6da
fe8085dd80
82084b6149
3238cd7dfc
e94215246d
-->
