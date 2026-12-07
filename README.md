# موقع حجز مواعيد صالون (Front-End)

موقع حجز لصالون «لمسة» (React + Vite) — عربي RTL وجاهز للرفع على GitHub والنشر على Vercel.

## إيه اللي موجود
- الصفحة الرئيسية: الخدمات بالأسعار والمدة، فريق العمل، وآراء العميلات.
- خطوات الحجز: الخدمة → المختصة → اليوم (14 يوم) → الساعة → الاسم والموبايل.
- كود حجز لكل عميلة، وصفحة «حجوزاتي» للبحث برقم الموبايل وإلغاء الحجز.
- لوحة إدارة: تأكيد وإلغاء الحجوزات، إحصائيات اليوم، إضافة وتعديل وحذف الخدمات، وتعطيل أيام إجازة.
- البيانات في localStorage (فيها 3 حجوزات تجريبية للعرض).

## التشغيل
```
npm install
npm run dev
```
هيفتح على http://localhost:5173

## البناء
```
npm run build
npm run preview
```
الناتج في فولدر `dist`.

## حساب الإدارة (تجريبي)
- المستخدم: `admin`
- كلمة المرور: `admin123`

## ملاحظات
- Front-End بس: الحجز مش بيوصل لحد تلقائيًا، وكل البيانات في متصفح كل زائر لوحده. لو عايز حجوزات حقيقية محتاج باك-إند وداتابيز.
- صور الخدمات والفريق ألوان مؤقتة (Placeholders) لحد ما تتحط صور حقيقية.

## الرفع على GitHub
1. اعمل حساب على github.com، وبعدين اضغط **New repository**.
2. اسم الريبو: `booking-site` — خليه Public — **Create repository**.
3. في صفحة الريبو اضغط **uploading an existing file**.
4. من الفولدر عندك اسحب `src` و `index.html` و `package.json` و `package-lock.json` و `vite.config.js` و `.gitignore` و `README.md`. **ماتسحبش** `node_modules` ولا `dist`. بعدين **Commit changes**.
5. أو من الـTerminal جوه فولدر المشروع:
   ```
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/booking-site.git
   git push -u origin main
   ```

## النشر على Vercel
1. افتح vercel.com واضغط **Sign up** → **Continue with GitHub**.
2. **Add New** → **Project** → اختار الريبو → **Import**.
3. Framework Preset: **Vite**. Build Command: `npm run build`. Output Directory: `dist`.
4. اضغط **Deploy**، وهيطلعلك لينك زي `booking-site.vercel.app`.
5. أي push جديد على GitHub بينشر نسخة جديدة لوحده.
