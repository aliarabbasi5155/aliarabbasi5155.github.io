---
source: ../README.md
source-hash: 8d5882d1ec7b
translated-with: deepseek:deepseek-chat
translated: 2026-12-19
---

> ترجمه‌ی ماشینی، برای خواندن راحت‌تر. مرجع، نسخه‌ی انگلیسی است: [README.md](../README.md)

# Intent: Personal Site باید چه کاری انجام دهد، چه کسی تصمیم گرفته، و چرا

حافظه‌ی پروژه‌ی Personal Site در `docs/intent/` قرار دارد:

| کجا | برای چه کسی | چه چیزی دارد |
| --- | --- | --- |
| Tracker: [پروژه‌ی Personal Site در Linear](https://linear.app/ali-abbasi/project/personal-site-ddeed932ecd5) (تیم `PRJ`) | اول Ali؛ ابزارهای AI | هر task: status، type، area، تگ‌های Scope، **الان کجاست**، **قدم بعدی**، updateها و decisionهایش، یک خلاصه‌ی فارسی؛ فقط از طریق `scripts/intent_tasks.py` تغییر می‌کند (`tracker.toml`، DEV-3) |
| `developer/` (همین‌جا) | ابزارهای AI؛ Ali برای جزئیات | همین قوانین، decisionها همراه با این‌که چه کسی و چرا، سؤال‌های باز، recommendationها، داده‌ها، تاریخچه |
| `user/` | end userها | راهنمای کاربر فشرده و غیرفنی، فقط وقتی رفتار قابل‌مشاهده برای کاربر تغییر می‌کند به‌روز می‌شود |
| `flows/` | هر دو | مسیرهای کاربر در featureها، هر کدام با یک دیاگرام که مشخص می‌کند چه چیزی تغییر کرده |

`docs/intent/` و هر پوشه (`developer/`، `flows/`، `user/`) یک زیرپوشه‌ی `fa/` دارند: نسخه‌ی خواندنی فارسی که یک مدل ارزان می‌سازد (*Reading copies* در پایین). همه‌ی این‌ها را ابزارهای AI می‌نویسند؛ Ali tracker و `user/` را می‌خواند، و `developer/` را وقتی جزئیات می‌خواهد. «the user» در ادامه یعنی کسی که در session فعلی prompt می‌دهد. قوانین کاری عمومی (project mode، silent/tell/ask، سؤال‌ها، هدر پاسخ، commitها) در `AGENTS.md` سراسری از ریپوی `intent-system` هستند؛ این فایل قوانین همین docs را اضافه می‌کند. طراحی‌ها و runbookهای بلندتر سر جای خودشان می‌مانند (مثلاً `../../<runbook>.md`)؛ فایل‌های intent به آن‌ها لینک می‌دهند.

## چطور یک entry را بخوانیم

> - **BIL-2 · A failed payment keeps the account usable for 7 days, then moves
>   it to the free plan.** — grace period `user:sara` 2026-05-10; reminder emails
>   `ai:codex` 2026-05-11 (Why: Stripe's default retry days) · needs-review
>
> خواندن: *ID · آن decision.* Why (اگر معلوم است). — *label* *date* · *status* · *لینک به کد/doc*

| Label | معنی | آیا AI می‌تواند تغییرش دهد؟ |
| --- | --- | --- |
| `user:<name>` | آن شخص درخواستش کرده (prompt، chat یا doc). | فقط بعد از پرسیدن (ببینید *Conflicts*). |
| `approved:<name>` | یک AI پیشنهادش داده و آن شخص صراحتاً با همین نکته موافقت کرده. | فقط بعد از پرسیدن. |
| `ai:<tool>/<model>` | یک AI موقع implement کردن انتخابش کرده، از جمله نکته‌هایی داخل یک plan که کسی کلش را بدون بحث درباره‌شان اوکی کرده. | بله، با یک خط history. |
| `unknown` | منشأ پیدا نشد (مثلاً کارهای قبل از تاریخچه‌ی chat ذخیره‌شده). | بله، با یک خط history؛ اگر end userها متوجه می‌شوند، اول بپرس. |

- `<name>` همان label آن شخص در جدول *People* در [dev-workflow.md](dev-workflow.md) است که با `git config user.name` پیدا می‌شود. اگر در جدول نبود: اسمش را بپرس و یک ردیف اضافه کن. هرگز حدس نزن.
- entryهای `ai` و `unknown` **هیچ‌کس** requirements نیستند، هر چقدر هم قدیمی باشند. خیلی از entryهای `ai` عادی‌اند؛ لازم نیست کسی همه را review کند. اگر مدل دقیقت را نمی‌دانی، فقط اسم tool را بنویس (`ai:codex`).
- **Approval فقط explicit است:** «approve LX-3»، یا «ok به همه‌ی این‌ها» بلافاصله بعد از این‌که یک AI فهرست IDها را داد. رفتن سراغ یک feature دیگر هیچ چیزی را approve نمی‌کند.
- ✳️ بخشی را علامت می‌زند که کسی درخواستش نکرده (یک اضافه‌ی AI). در task و PR به همین شکل نشان داده می‌شود تا Ali بتواند بگوید «حذفش کن».
- یک entry می‌تواند بعد از labelش یک **status** داشته باشد:
  - `needs-review`: یک AI از یک شخص می‌خواهد تأییدش کند (یک انتخاب مهم و نامطمئن، یا یک تغییر جزئی در entryی از نوع `user:*`/`approved:*`). زیر *Open questions* هم فهرستش کن.
  - `rejected <date> by <name>: <what they want instead>`: آن شخص گفته نه، و ممکن است کد هنوز همان کار را بکند. یک task جایگزین را می‌سازد؛ وقتی ساخته شد، آن را به‌عنوان `user:<name>` ثبت کن و entry ردشده را به *History* منتقل کن.

## بخش‌های یک فایل area

1. **Summary**، و برای featureها یک **User story**.
2. **Decisions**: محصول الان چه کاری انجام می‌دهد و چه کسی تصمیمش را گرفته. decisionهای جایگزین‌شده یا ردشده به **History** در پایین منتقل می‌شوند، هر کدام یک خط.
3. **Data** (جدول‌های DB و فیلدهای کلیدی) برای featureهایی که چیزی ذخیره می‌کنند.
4. **Notable fixed bugs**: فقط آن‌هایی که ارزش دارد دوباره واردشان نکنیم.
5. **Open questions**: decisionهایی که هنوز گرفته نشده‌اند، همراه با چیزی که برای گرفتنشان لازم است.
6. **Recommendations**: پیشنهادها، نه تصمیم‌های گرفته‌شده. ردشده‌ها یک‌خطی می‌مانند.

کار در tracker است (DEV-3)، هرگز این‌جا نه: یک صفحه به task لینک می‌دهد، statusش را با خودش نمی‌آورد. شکل صفحه‌ی v5 (یک summary حداکثر ۱۰ خطی، جزئیات folded، یک خط History برای هر PR merge‌شده) در `references/area-files.md` در skill `intent` است؛ صفحه وقتی شکل تازه می‌گیرد که دفعه‌ی بعد روی areaش کار شود.

یک feature می‌تواند project mode خودش را با `mode: ai-driven` (یا `user-driven`، `combined`) در front matterش تعیین کند؛ وگرنه mode موجود در `AGENTS.md` پروژه اعمال می‌شود.

## فایل‌ها

| فایل | Area | IDها |
| --- | --- | --- |
| [product.md](product.md) | سایت چیست، برای چه کسی | PRD |
| [dev-workflow.md](dev-workflow.md) | کار این‌جا چطور انجام می‌شود | DEV |
| [site.md](site.md) | همان یک صفحه: opening، language picker، themeها، بخش‌های CV، وبلاگ | SITE |
| [content.md](content.md) | فایل‌های داده، زبان‌ها، Sveltia CMS در /admin/ | CMS |
| [outreach.md](outreach.md) | لینک‌های application، consent، eventهای Google Analytics | OUT |
| [alino.md](alino.md) | دستیار داخل سایت: سوال‌ها، Cloudflare Worker، تنظیم AI آن | ASK |

**بدون revision** (DEV-3): یک کار بزرگ یک task والد با sub-taskهاست، هر کدام روی branch خودش.

## قوانین برای ابزارهای AI

### چه زمانی بخوانیم و بنویسیم

1. **Intake:** هر پیام از علی به task تبدیل می‌شود یا taskها را به‌روز می‌کند (`scripts/intent_tasks.py`: request → Todo، idea → Inbox، یک bug در branch ادغام‌نشده → همان task، کار بیرونی خودش → Do). قبل از ساختن، جست‌وجو کن؛ در پاسخ بنویس هر مورد کجا رفت.
2. **قبل از تغییر کد**، task را بخوان (`intent_tasks.py show <id>`)، بخش‌های صفحه‌ی area که `covers:` آن‌ها شامل کد می‌شود (`intent_check.py --covering <paths>`)، و وقتی محصول درگیر است `product.md` را. اگر یک entry با وضعیت `rejected` به task تو مربوط است، درستش کن یا اسمش را بیاور.
3. **کار** را روی branch خود task (`<type>/<number>-<slug>`) از یک `master` تازه انجام بده، هر بار یک task؛ *Where it stands* و *Next* را درست نگه دار (`intent_tasks.py edit`). در همان branch، docs را هم به‌روز کن:
   - **Intent (`developer/`):** نیازهای گفته‌شده‌ی علی با `user:<name>`؛ انتخاب‌های خودت که صلاحیت ثبت دارند (*What to record*) با `ai:<tool>/<model>` و یک *Why* کوتاه؛ یک خط history وقتی تصمیمی عوض می‌شود، مثلاً `History: 2026-12-16 ai:codex — was "X"`؛ bugهای ثابت‌شده‌ی قابل توجه؛ سؤال‌های باز؛ توصیه‌ها (هر کدام هم یک task در Inbox با label *proposal*).
   - **User manual (`user/`):** فقط وقتی رفتار قابل‌مشاهده‌ی کاربر عوض می‌شود، مراحل کوتاه و غیرتکنیکال.
   - **Flows (`flows/`):** صفحه‌های flow که journey آن‌ها تغییر کرده (*Flows* پایین‌تر).
4. **Hand-off:** `python3 scripts/intent_check.py --stamp <file>` برای هر صفحه‌ای که با کد تطبیق داده‌ای، بعد `python3 scripts/intent_check.py`؛ `python3 scripts/intent_translate.py` برای صفحه‌های تغییرکرده؛ `python3 scripts/intent_tasks.py sync-docs` وقتی docs تغییر می‌کند؛ branch را push کن و یک PR باز کن (`.github/pull_request_template.md`)؛ `python3 scripts/intent_tasks.py move <id> "In Review"`.
5. در پاسخ، header را از `AGENTS.md` سراسری بیاور: چه چیزی تغییر کرد، چطور test شود، تصمیم‌هایی که باید بدانی، defaultهایی که منتظر OK هستند؛ taskها را در **Tasks:** نام ببر.

### چه چیزی ثبت کنیم

The goal: anyone can answer "why does it do that, and who decided?" without reading code, and nobody is surprised by a button, field or flow. Record, one line each:

- **Decisions** (انتخاب‌ها): چیزی که کاربر گفته؛ و انتخاب‌های AI از نوع "tell" و "ask" بر اساس قواعد سراسری:
  - رفتاری که کاربر یا تیم متوجهش می‌شود: یک feature، flow، default، limit، timing، یا wording که مهم است؛
  - یک شکل داده یا API contract؛
  - یک external service، model، یا dependency؛
  - cost، privacy، security؛
  - یک env var یا config value که کسی تنظیم می‌کند: نام، نقش، کجا تنظیم می‌شود، و مقدارش اگر secret نیست؛
  - هر چیزی که از میان گزینه‌های واقعی انتخاب شده (آن‌ها را در *Why* نام ببر)؛
  - هر چیزی که کاربر می‌بیند و کسی درخواستش نکرده (یک button، field، section، admin page)، با علامت ✳️.

تغییرات نوع silent را ثبت نکن: refactorها، نام‌گذاری داخلی، styling نامرئی، testها. یک تصمیم `ai:*` همیشه یک *Why* کوتاه دارد؛ انتخاب‌های غیرمعمول را در آن با `unusual:` تگ بزن.

### Conflicts: قبل از override بپرس

- **تغییر major در entry `user:*`/`approved:*`:** اول متوقف شو و بپرس، با ذکر ID همان entry و کسی که تصمیم گرفته. major یعنی رفتاری که کاربر نهایی می‌بیند، data/schema، security/privacy، cost، یک external service، یا چیزی که برگرداندنش سخت است.
- **تغییر minor در entry `user:*`/`approved:*`:** پیاده‌اش کن، entry را `needs-review by <owner>` علامت بزن، و آخر پاسخ بپرس.
- **یک request جدید با entry قبلی `user:*`/`approved:*` تناقض دارد:** قبل از پیاده‌سازی اشاره کن، با ذکر کسی که تصمیم گرفته. بعد تصمیم جدید را با نام کاربر فعلی ثبت کن و قبلی را به *History* منتقل کن.
- **entryهای `ai`/`unknown`:** آزادانه تغییرشان بده، با یک خط history.

### Tasks

Taskها در tracker زندگی می‌کنند، هرگز در این صفحه‌ها (DEV-3). statusها: Inbox، Backlog، Todo، In Progress، Blocked، In Review، Done، Canceled. typeها: Feature، Bug، Chore، Spike (تحقیق، بررسی)، Do (فقط علی می‌تواند انجامش دهد: یک account، یک key، یک payment، یک setting بیرون از کد؛ دقیق بگو چه چیزی و کجا). description هر task با *Where it stands*، *Next* و *Done when* شروع می‌شود، و با *Decisions*، *Code* و یک خلاصه‌ی فارسی تمام می‌شود. taskهایی که از board نسخه‌ی v4 منتقل شده‌اند می‌گویند کدام آیتم `T-…` بوده‌اند. تصمیم‌ها در مقابل taskها: *Decisions* اینجا توضیح می‌دهد محصول الان چه می‌کند؛ انتخابی که هنوز ساخته نشده در task خودش زندگی می‌کند.

### قالب سؤال‌های باز

به طرف آنچه برای تصمیم‌گرفتن لازم دارد بده، نه فقط سؤال را. یک bullet: سؤال با bold، بعد به‌طور خلاصه: گزینه‌ها و trade-offها (وقتی چند تا هستند یک جدول کوچک)، رویه‌ی رایج، اینکه باز گذاشتنش چه چیزی را block می‌کند، و پیشنهادت. چه بپرسی و چقدر تکنیکال باشی، تابع mode پروژه است (`AGENTS.md` سراسری). در پایان بنویس چه کسی مطرح کرده و تاریخ. وقتی یک task به آن اشاره می‌کند، یک ID بده (`Q-<AREA>-<n>`). وقتی جواب داده شد، تصمیم را با نام آن شخص ثبت کن و سؤال را حذف کن.

### قالب توصیه‌ها

یک توصیه یک proposal است، هرگز تا وقتی کسی نگوید "do R-X" ساخته نمی‌شود. شامل مشکل‌هایی است که یک AI بیرون از task خودش دیده. کوتاه نگهش دار:

- **Technical** (architecture، code quality، tooling، performance، security): چیست، فایده‌اش، هزینه‌اش، الان ارزش انجام دارد یا نه.
- **Product یا business**: یک user story (`As a <end user>, I want <goal>, so that <reason>`) برای یک feature؛ چه چیزی اضافه می‌کند، چرا، با چه چیزی ترکیب می‌شود، effort به‌صورت S/M/L.

در پایان با label نویسنده، تاریخ، و یک status (`open`، `later`، …). وقتی تصمیمش گرفته شد، به taskهایی با label نام آن شخص تبدیل می‌شود، یا یک خط زیر *Rejected* با دلیل.

### هرگز

- هیچ secret، token، password، email شخصی، یا hostname/IP خصوصی در این فایل‌ها نباشد.
- هیچ `user:<name>` labelی نگذار مگر اینکه آن شخص واقعاً گفته باشد. تاریخ را cite کن، و وقتی معلوم است ابزار را هم.
- کپی طولانی از docsهای دیگر نگذار. لینکشان بده.

## Tracker

Tracker به "من کجا هستم و بعدی چیست؟" جواب می‌دهد (DEV-3). `/wherewasi` نشان می‌دهد چه چیزی در حال ساخت است، چه چیزی منتظر check یا جواب علی است و بعدی چیست؛ `/update` همه‌ی taskهای باز را به‌ترتیب status فهرست می‌کند، جدیدترین update اول، با PRهایی که باید check شوند؛ `/test <task>` مخزن را روی branch آن task می‌گذارد. حداکثر 5 task در In Review منتظر می‌مانند.

## Flowها

`flows/` برای هر user journey در بین featureها یک صفحه دارد، با یک Mermaid diagram که edge caseهای مهم user story آن را، مراحل را، و نحوه امتحان کردن کل journey به صورت دستی را شامل میشود. Diagramها آنچه را که الان درست است توصیف میکنند: بخشهای تغییرکرده با `:::changed` و بخشهای جدید با `:::new` علامتگذاری میشوند (دور بعد که یک diagram را ویرایش میکند، اول علامتهای قدیمی را پاک میکند).

## نسخههای خواندنی (`fa/`)

وقتی نسخههای خواندنی روشن هستند، هر صفحه (`developer/`، `flows/`، `user/`) یک نسخه در پوشه زبان کنار آن دارد (مثلاً `developer/fa/`)، برای کسانی که آن زبان را راحتتر میخوانند. **انگلیسی منبع حقیقت است:** هیچوقت یک نسخه را به عنوان منبع نخوانید، هیچوقت یکی را دستی ویرایش نکنید، و هنگام جستجو آن پوشهها را نادیده بگیرید. صفحه انگلیسی را تغییر دهید و `intent_translate.py` را اجرا کنید، که فقط نسخههایی را که صفحه انگلیسیشان تغییر کرده رفرش میکند و نسخههایی را که صفحهشان حذف شده پاک میکند.

- زبان و model یک بار برای هر ماشین تنظیم میشوند، در `~/.config/intent-system/settings.yml` (از repo مربوط به `intent-system`). یک پروژه میتواند آنها را در front matter این README override کند (`translate-to: none` نسخهها را خاموش میکند). `translate-with` یک لیست است که به ترتیب امتحان میشود، مثلاً `deepseek:deepseek-chat, xai:grok-4.7, copilot:auto`.
- نسخهها زبان فنی هستند: technical termها انگلیسی میمانند.
- یک نسخه outdated یک warning است، هیچوقت failure نیست؛ نباید جلوی commit را بگیرد.

## تغییرات بزرگ

No revision (DEV-3): یک تغییر بزرگ یک parent task با sub-taskها است، هر کدام روی branch و PR خودش، و به محض اینکه بررسی شد merge میشود.

## Staleness check

هر فایل area و صفحه flow یک front matter دارد که آن را به کدی که توصیف میکند وصل میکند:

```yaml
covers:            # code paths, relative to the repo (or workspace) root
  - src/billing/
verified: 2026-12-16   # last time an AI checked this file against that code
code-hash: 3f2a9c1b7e4d  # fingerprint of the covered code at that moment
```

`python3 scripts/intent_check.py` هر fingerprint را دوباره محاسبه میکند. وقتی کد پوشش دادهشده از زمان stamp تغییر کرده باشد (چه commit شده چه نه)، فایل را **STALE** گزارش میکند و commitهای مربوطه را لیست میکند. همچنین linkهای گمشده، labelهای بینام و IDهای تکراری را flag میکند، نسخههای خواندنی را که نیاز به رفرش دارند یا orphan هستند لیست میکند (فقط یک warning)، و labelها را میشمارد. `--brief` فقط مشکلها و شمارشها را نشان میدهد؛ `--covering <paths>` فایلهایی را که کد تغییرکرده را پوشش میدهند لیست میکند. برای fix کردن یک فایل stale، تغییرات لیستشده را بخوانید، فایل را بهروز کنید، و بعد `--stamp` کنید.

هشدار: fingerprint روی هر branchی که در repo checkout شده باشد گرفته میشود. با checkout بودن یک branch آزمایشی، فایلها ممکن است stale نشان داده شوند حتی اگر در main line چیزی تغییر نکرده باشد.

در شروع یک work session، قبل از release، و هر وقت کسی میپرسد «آیا intent بهروز است؟» آن را اجرا کنید.

## نحوه راهاندازی

- 2026-12-19: با intent v5 (DEV-3) توسط Claude Code (`claude-opus-5-5`) راهاندازی شد، از روی کد، README، docs و git history؛ labelها `unknown` هستند جایی که هیچ منبعی نشان نمیدهد چه کسی تصمیم گرفته است.

<!-- translation blocks: hashes of the English blocks above, so unchanged ones stay unchanged
ae8a9af08b
dec5e5d59c
c93934962c
f1ef3538cf
3039f2f0e7
ee6e705a71
b0f649cafb
db2bbcd749
d78c13fabc
b0e8657186
85c4fd2177
15c89cb825
f1ef3538cf
057603827b
763e118952
6ea0877d2b
7ae13e5982
2fad0e4fdb
6c094929d5
8e235eaec4
508393d945
eb26b02d33
82a2592a54
bb8434b528
76407bdad0
f228c9eb52
945522d274
0c3763b2a5
3a30d6f43f
fef6e6496f
be23a103f5
04bfbde6a6
ed5a88bd4b
35366fb144
036c06f360
f1ef3538cf
730cd89d64
b84719497b
9c301f9e91
4eff0e5111
fd1382aaf3
a28ad2f391
aff0f17e1d
79fb382c60
613bb1676b
74631a7531
355a8b70f0
fd5a446ccc
268aac9e21
3349fc9399
e8fa156a78
29c28a8866
b8149b64d3
14a731a6dd
d4cc5b72c7
5cd4ef84d9
7af70ad4b2
cc0a97f699
471fdd836b
c6bcc7a0c3
d674fa27eb
2fcd959f4b
47fa393e4f
5df0eec785
3264389135
ecb3db5c3f
a7392a785f
f51a8b084d
1fa64865c3
b309bd2aa4
41ad75b70a
7334369a8b
e90a0bcf5f
6866e06119
be5a3f2c6b
4e724fa9e4
f88cb14b61
d6da90a4ca
495acb10ee
4c436e8693
fb766b8d1b
03ebc213bd
0f938fd2c4
3503fdaf58
a4094d4f29
fc43d858b7
5d84d2fb8b
269a4109db
fea738f36e
d48ad8832d
2006f4ca91
75eeb06704
e5316b9139
35e5817d2b
dfd0dbef70
ca0eae2003
ffe0bc6d39
251e381122
87e6f5e436
fe9ed57071
d601f274cc
-->
