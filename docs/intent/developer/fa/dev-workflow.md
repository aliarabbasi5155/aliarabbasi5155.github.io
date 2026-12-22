---
source: ../dev-workflow.md
source-hash: 6d97ce66be2f
translated-with: deepseek:deepseek-chat
translated: 2026-12-19
---

> ترجمه‌ی ماشینی، برای خواندن راحت‌تر. مرجع، نسخه‌ی انگلیسی است: [dev-workflow.md](../dev-workflow.md)

# Dev workflow

## خلاصه

Jekyll 3، همان‌طور که GitHub Pages اجرا می‌کند. پیش‌نمایش local با `./bin/dev` (http://127.0.0.1:4000، با save دوباره build می‌شود)؛ تغییرات را اول روی Pages واقعی در `/lab/` امتحان کنید. تست‌ها: `node --test tests/*.test.mjs`. تسک‌ها: [Linear project Personal Site](https://linear.app/ali-abbasi/project/personal-site-ddeed932ecd5)، از طریق `scripts/intent_tasks.py`. `master` سایت live است: merge آن را publish می‌کند.

## تصمیم‌ها

- **DEV-1 · Intent v5: تسک‌ها در Linear (team PRJ، project Personal Site)، مستندات در `docs/intent/`، نسخه‌های فارسی در `fa/`.** — `user:ali` 2026-12-19؛ راه‌اندازی با `ai:claude-code/claude-opus-5-5`
- **DEV-2 · `docs`، `scripts`، `AGENTS.md` و `CLAUDE.md` در `exclude:` فایل `_config.yml` هستند، تا Jekyll هیچ‌وقت آن‌ها را به صفحه‌های سایت تبدیل نکند.** چرا: صفحه‌های intent front matter دارند، پس Jekyll در غیر این صورت آن‌ها را به عنوان صفحه publish می‌کرد. — `ai:claude-code/claude-opus-5-5` 2026-12-19
- **DEV-3 · کار از طریق branch و PR انجام می‌شود؛ merge به `master` deploy می‌کند.** CMS استثناست: هر save در CMS یک commit به `master` است. — `unknown`
- **DEV-4 · The lab: برای امتحان کردن یک تغییر روی GitHub Pages واقعی قبل از اینکه live شود، فایل را به `lab/` کپی کنید و کپی را تغییر دهید (یک stylesheet می‌تواند live را `@import` کند)؛ با `git mv -f lab/<file> <file>` آن را live کنید. lab از search و analytics پنهان است؛ با فقط سه صفحه‌اش، همان سایت live است.** — `unknown` 2026-11 (از README)

## حواستان باشد

- `python3 -m http.server` یا VS Code Live Server، front matter خام Jekyll را نشان می‌دهند؛ از `./bin/dev` استفاده کنید.
- بعد از تغییر در `_config.yml`، چک کنید که سایت build شده همان فایل‌های قبل را داشته باشد (image `jekyll-build-pages` گیت‌هاب آن را به صورت local build می‌کند).

## سوال‌های باز و پیشنهادها

- **R-DEV-1 · به پیش‌نمایش local یک port block اختصاصی بدهیم** از `~/Repos/LocalCaddy/ports.toml` به جای 4000 پیش‌فرض Jekyll، که ابزارهای دیگر هم از آن استفاده می‌کنند. — `ai:claude-code/claude-opus-5-5` 2026-12-19 · open

## تاریخچه

- 2026-12-19 · Intent v5 راه‌اندازی شد ([Set up intent v5 for Personal Site](https://linear.app/ali-abbasi/issue/PRJ-190)).

<!-- translation blocks: hashes of the English blocks above, so unchanged ones stay unchanged
29bd6c0e2e
7f12c8c687
3faafbacdb
32490a85df
e35ca30f4a
e1874659ed
7b9e9eac24
44db12eaec
d602a47b3e
4ce0f64b63
63560dc462
dd37c69062
2b12759c5c
82084b6149
e5a057e654
-->
