# موقع علي عادل (Next.js)

بورتفوليو علي عادل: فرونت + باك إند في مشروع واحد، جاهز للرفع على GitHub والنشر على Vercel (الخطة المجانية).

## فيه إيه

- **الفرونت**: Next.js (App Router) + TypeScript + GSAP. نفس الشكل والحركة والصوت المعتمدين بالظبط.
- **الباك إند** (API routes في نفس المشروع، من غير سيرفر منفصل ولا قاعدة بيانات):
  - `GET /api/projects` بيرجّع مشروع الساعات ومشروع العربية بصورهم وروابطهم.
  - `POST /api/contact` بيتحقق من الرسالة (إيميل اختياري + رسالة لحد 1600 حرف) وفيه حد للطلبات (6 كل 10 دقايق لكل IP). مفيش أسرار ولا خدمات مدفوعة.
  - `GET /api/health` فحص إن الموقع شغال.
- التواصل الأساسي يفضل **واتساب**: الفورم بيفتح واتساب والرسالة جاهزة، والإرسال بإيد الزائر.

## هيكل المشروع

```
app/            الصفحة + الـ layout + الـ CSS + api/
components/     Dock, Hero, FolderCards, StoryStage, Why, Kalamni, Contact, icons
lib/            content (النصوص), projects, audio, brief, validation, rate-limit, portfolio-motion (GSAP)
public/         fonts, assets (SVG), projects (صور), audio
.env.example    المتغيرات (كلها عامة، مفيش أسرار)
```

## تشغيل على جهازك

محتاج Node 18.18 أو أحدث.

```
npm install
npm run dev                      # http://localhost:3000
npm run build && npm run start   # نسخة production
```

## تغيير رقم الواتساب (مهم)

الرابط الحالي `https://wa.me/0c9q` بيتفسّر كيوزرنيم واتساب مش رقم. لو عايزه يفتح على رقمك:

1. في Vercel: Settings > Environment Variables.
2. ضيف `NEXT_PUBLIC_WHATSAPP_URL` بقيمة `https://wa.me/201XXXXXXXXX` (الرقم بصيغة دولية من غير + ولا أصفار).
3. اعمل Redeploy.

الرقم هيظهر في كود الصفحة، فحطه بس لو موافق.

## رفع المشروع على GitHub (خطوة بخطوة)

الـ username بتاعك: `meali1212888-blip`، واسم الريبو المقترح: `ali-adel-portfolio`.

1. ادخل https://github.com/new
2. اكتب Repository name: `ali-adel-portfolio`. سيبه Public أو Private زي ما تحب. **متعلّمش** على "Add a README" ولا .gitignore.
3. اضغط Create repository.
4. فك ضغط ملف المشروع، وافتح Terminal جوه الفولدر، وشغّل:

```
git remote add origin https://github.com/meali1212888-blip/ali-adel-portfolio.git
git push -u origin main
```

المشروع جاي ومعاه أول commit جاهز على فرع `main`. لو الفولدر مفيهوش `.git`، شغّل الأول:

```
git init -b main
git add .
git commit -m "Initial commit: Ali Adel portfolio"
```

لو GitHub طلب باسورد: استخدم Personal Access Token (Settings > Developer settings > Tokens)، أو ادخل عن طريق GitHub Desktop.

## النشر على Vercel (مجاني)

1. ادخل https://vercel.com وسجّل بحساب GitHub.
2. اضغط Add New > Project.
3. اختار ريبو `ali-adel-portfolio` واضغط Import.
4. سيب كل الإعدادات زي ما هي (Vercel بيعرف إنه Next.js لوحده).
5. اضغط Deploy، وبعد دقيقة هتاخد رابط شبه `https://ali-adel-portfolio.vercel.app`.
6. أي push جديد على `main` بيتنشر تلقائي.

## متغيرات البيئة

شوف `.env.example`. كلها اختيارية، وكلها عامة: `NEXT_PUBLIC_WHATSAPP_URL`، `NEXT_PUBLIC_TIKTOK_URL`، `NEXT_PUBLIC_HERO_PHOTO`، `CONTACT_RATE_LIMIT`.

## ملاحظات

- الحد للطلبات في الذاكرة: على Vercel كل instance ليه عدّاده، وده كفاية لفورم تواصل.
- `npm run build:standalone` بيطلع نسخة مستقلة تتشغل بـ `node .next/standalone/server.js` لو هترفع على سيرفر خاص.
