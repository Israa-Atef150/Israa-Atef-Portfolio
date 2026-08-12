# Israa Atef — Portfolio (React + Vite + Tailwind)

بورتفوليو React كامل، مبني بستايل مشابه لـ basemsamir.vercel.app (خلفية غامقة + لون بنفسجي أساسي)، ومبني ببياناتك الحقيقية من الـ CV.

## تشغيل المشروع على جهازك

```bash
npm install
npm run dev
```

هيفتح على http://localhost:5173

## رفعه على Vercel (أسهل طريقة – بدون GitHub)

1. ادخلي على https://vercel.com وسجلي دخول (تقدري تسجلي بإيميلك مباشرة)
2. من الـ Dashboard دوسي **Add New → Project**
3. اختاري **"Deploy without Git" / Upload** (أو اسحبي فولدر المشروع كامل بعد ما تعملي `npm install` مرة على جهازك)
4. Vercel هيكتشف تلقائي إنه مشروع Vite ويبني وينشر الموقع
5. هتاخدي رابط زي `israa-atef.vercel.app` تقدري تغيّريه من Settings → Domains

## رفعه على Vercel عن طريق GitHub (الطريقة الموصى بيها)

1. ارفعي المشروع على ريبو جديد في GitHub بتاعك:
   ```bash
   git init
   git add .
   git commit -m "Israa Atef portfolio"
   git branch -M main
   git remote add origin https://github.com/Israa-Atef150/israa-portfolio.git
   git push -u origin main
   ```
2. على vercel.com دوسي **Add New → Project** واختاري الريبو
3. سيبي الإعدادات الافتراضية (Framework: Vite) ودوسي **Deploy**
4. أي تعديل تعمليه وتعملي `git push` هيتحدث الموقع لوحده تلقائي

## إرسال الإيميل من فورم Contact (EmailJS)

الفورم دلوقتي بيبعت إيميل حقيقي على `israaatef150@gmail.com` من خلال EmailJS، ولما الإرسال ينجح بيظهر Toast فوق الصفحة + صوت نجاح قصير.

المفاتيح بتاعتك متحطوطة في ملف `.env` (مش هترفع مع الكود على GitHub لأنه متضاف في `.gitignore`، ده أفضل وأأمن).

**لو رفعتي المشروع على Vercel، لازم تضيفي نفس القيم دي كـ Environment Variables من هناك (مش هتشتغل الإيميلات من غير الخطوة دي):**
1. من مشروعك على vercel.com → **Settings → Environment Variables**
2. ضيفي المتغيرات التلاتة دي بنفس القيم اللي في ملف `.env`:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
3. اعملي Redeploy للمشروع بعد إضافتهم

تأكدي كمان إن الـ Template بتاعك على dashboard.emailjs.com بيستخدم نفس أسماء المتغيرات اللي بعتهم الكود: `from_name`، `from_email`، `message`، `to_email`.

## حاجات ناقصة/تحتاجي تضيفيها بنفسك

- **رابط الـ CV**: زرار "Download Resume" بيدور على ملف `/Israa_Atef_CV.pdf` — حطي نسخة الـ PDF بتاعتك في فولدر `public/` بنفس الاسم ده
- **Live Demo لمشروع Ishraq LMS و Fresh Cart**: مفيش رابط live demo واضح في الـ CV، فحطيت GitHub بس. لو المشاريع منشورة ابعتيلي الروابط وهضيفها
- **صور المشاريع**: مشروع الـ Diabetes App بقى بصورة الـ Behance الحقيقية بتاعتك. مشروعين Ishraq وFresh Cart وLand Choice لسه بصور عامة مؤقتة (Unsplash) — لو عندك سكرين شوت حقيقي من المشاريع دي ابعتيهولي وهستبدلها
