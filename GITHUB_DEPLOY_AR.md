# 🚀 خطوات رفع MYSTERY REMEDY على GitHub Pages

> **الحالة:** كل ما يخص النشر جاهز ومُختبر — ملف `deploy.yml` موجود وسليم، والبناء (`npm run build`) ينجح في ظروف CI، وكل مسارات الأصول **نسبية** (تم اختبار التطبيق فعلياً داخل مجلد فرعي `/mystery-remedy/` ونجح بدون أي أخطاء).
> **الوحيد المطلوب:** إنشاء المستودع + رفع الملفات + تفعيل GitHub Pages من الإعدادات.

---

## المرحلة 1 — إنشاء المستودع ورفع الملفات

### الطريقة الأسهل (بدون أوامر Git) — للمبتدئين
1. افتح <https://github.com/new>
2. **Repository name:** `mystery-remedy` (أو أي اسم تختاره)
3. **Visibility:** `Public` ← **مهم**: GitHub Pages مجاني للمستودعات العامة فقط
4. **لا تُضِف** README / .gitignore / license (اتركها فاضية) → اضغط **Create repository**
5. فك ضغط `mystery-remedy-latest.zip` على جهازك — عندك الآن مجلد `mystery-remedy/`
6. في صفحة المستودع اضغط **uploading an existing file**
7. اسحب **محتويات** المجلد `mystery-remedy/` (مش المجلد نفسه) — لازم `package.json` و`index.html` و`.github` يكونوا في **جذر** المستودع
8. اكتب رسالة الـ commit: `Mystery Remedy — Arabic + English build` → **Commit changes**

> ⚠️ **قبل الرفع احذف مجلد `dist/`** (موجود في الأرشيف لتجربته فوراً بالدبل كليك). مش لازم يترفع: ملف `.gitignore` بيستثنيه، وحجمه ~15 ميجا هيكبّر المستودع بلا داعي — GitHub Actions هيبنيه بنفسه صح. وكذلك احذف `uploads/` (PDFs تعليمية ملهاش لازمة في الموقع) لو حابب.
> ⚠️ لو الملفات اترفعت جوّه مجلد `mystery-remedy/` بدل الجذر، الحل: انقلها بـ GitHub UI أو من Local، وإلا الـ workflow مش هيلاقي `package.json`.

### الطريقة الاحترافية (Git من الجهاز)
```bash
# داخل مجلد المشروع
git init
git add .
git commit -m "Mystery Remedy — Arabic + English build"
git branch -M main
git remote add origin https://github.com/<USERNAME>/mystery-remedy.git
git push -u origin main
```
> `.gitignore` جاهز ومظبوط: بيستثني `node_modules` و`dist` و`*.zip` و`.env` — يعني `git add .` آمن.

---

## المرحلة 2 — تفعيل GitHub Pages (مرة واحدة)

1. في المستودع: **Settings** → **Pages**
2. تحت **Build and deployment** → **Source** = **`GitHub Actions`** ✅
   ← **مش** "Deploy from a branch". لو اخترت الفرع، الموقع هيطلع صفحة بيضاء.
3. خلاص. أي `push` على `main` (أو `master`) هيبني وينشر أوتوماتيك.

---

## المرحلة 3 — متابعة أول نشر

1. افتح تاب **Actions** في المستودع
2. هتلاقي workflow اسمه **Deploy Mystery Remedy to GitHub Pages** شغال (دقيقتين تقريباً)
3. لازم تشوف ✅ على الوظيفتين: **build** ثم **deploy**
4. الرابط هيظهر: `https://<USERNAME>.github.io/mystery-remedy/`
   وكمان في **Settings → Pages** فوق مكتوب *Your site is live at ...*

### لو الـ build فشل — أشهر 3 أسباب وحلولها
| الخطأ في Actions | السبب | الحل |
|---|---|---|
| `Could not read package.json` | الملفات اترفعت جوّه مجلد | انقل المحتويات لجذر المستودع |
| `npm ci` fails / lockfile | `package-lock.json` مش مرفوع | تأكد إنه موجود في الجذر |
| الموقع فتح صفحة بيضاء أو 404 | Source لسه "Deploy from a branch" | غيّرها لـ **GitHub Actions** |
| الأصول ضايعة (CSS/صور) | — | مش هيحصل: `base: './'` مُختبر داخل مجلد فرعي ✅ |

> **ملاحظة:** التطبيق بيعتمد على **حالة داخلية** مش على راوتر، فمفيش مشكلة 404 عند عمل Refresh على أي شاشة.

---

## المرحلة 4 — التحديث لاحقاً (بعد أي تعديل)

```bash
git add .
git commit -m "update"
git push
```
كل push = نشر جديد أوتوماتيك. (أو من GitHub UI: **Add file → Upload files** فوق الملفات القديمة).

---

## المرحلة 5 — (اختياري) دومين خاص
1. **Settings → Pages → Custom domain** → اكتب الدومين (مثال: `game.yourdomain.com`)
2. عند مزوّد الدومين أضف سجل **CNAME** يشاور على `<USERNAME>.github.io`
3. فعّل **Enforce HTTPS** (شهادة مجانية من GitHub)

---

## ✅ قائمة تحقق سريعة قبل/بعد الرفع

- [ ] المستودع **Public**
- [ ] `package.json` + `index.html` في **جذر** المستودع (مش جوّه مجلد)
- [ ] `dist/` **محذوف** قبل الرفع (مش ضروري أونلاين)
- [ ] Settings → Pages → Source = **GitHub Actions**
- [ ] Actions تاب فيه ✅ build + ✅ deploy
- [ ] جرّب الموقع على **موبايل** وعلى **بروجيكتور القاعة** (زر التكبير موجود في الشريط العلوي)
- [ ] جرّب مبدّل اللغة: `EN` / `عربي` / `AR+EN` — والعربي لازم يقلب الصفحة RTL بالكامل
- [ ] اضغط **Print Certificate** في شاشة الفائز — لازم تطلع شهادة عربية سليمة

---

## 🔒 ملاحظة أمنية
الكود كله من غير أي مفاتيح أو بيانات حساسة (مفيش `.env` ولا API keys) — آمن للرفع العام.
