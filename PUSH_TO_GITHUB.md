# تعليمات رفع الكود إلى GitHub

## الخطوات الكاملة

### 1. إنشاء مستودع جديد على GitHub

1. اذهب إلى [GitHub.com](https://github.com)
2. اضغط على **+** في الأعلى > **New repository**
3. أدخل اسم المستودع (مثلاً: `n8n-api-client`)
4. اختر **Public** أو **Private**
5. **لا** تضع علامة على "Initialize this repository with a README"
6. اضغط **Create repository**

### 2. رفع الكود من Terminal

افتح Terminal/PowerShell في مجلد المشروع وقم بتنفيذ الأوامر التالية:

```bash
# 1. تهيئة Git (إذا لم يكن موجوداً)
git init

# 2. إضافة الملفات الآمنة فقط
git add .gitignore
git add n8n-client.js
git add package.json
git add README.md
git add example.js
git add .github/
git add GITHUB_SETUP.md
git add ACTIONS_GUIDE.md
git add PUSH_TO_GITHUB.md

# 3. Commit
git commit -m "feat: n8n API client library with GitHub Actions"

# 4. إضافة remote (استبدل YOUR_USERNAME و REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# 5. رفع الكود
git branch -M main
git push -u origin main
```

### 3. إضافة GitHub Secrets

بعد رفع الكود:

1. اذهب إلى المستودع على GitHub
2. **Settings** > **Secrets and variables** > **Actions**
3. **New repository secret**

#### Secret 1: N8N_URL
- **Name**: `N8N_URL`
- **Value**: `https://mayomina2020.app.n8n.cloud`

#### Secret 2: N8N_API_KEY
- **Name**: `N8N_API_KEY`
- **Value**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkMzIxYzExZi0wMzk0LTQxNzMtYTRmOS1jMGZiYzFlZGRjMzciLCJpc3MiOiJuOG4iLCJhdWQiOiJwdWJsaWMtYXBpIiwiaWF0IjoxNzY3MDE3OTY5fQ.fHQC0_jqhrTWpTgn8u57fcEuBj8d8wbXqRv1zWCZOBU`

### 4. التحقق من GitHub Actions

1. اذهب إلى تبويب **Actions** في GitHub
2. سترى workflows تعمل تلقائياً
3. اضغط على workflow run لرؤية النتائج

## الملفات التي سيتم رفعها

✅ **آمن للرفع:**
- `.gitignore`
- `n8n-client.js`
- `package.json`
- `README.md`
- `example.js`
- `.github/workflows/` (جميع ملفات workflows)
- `GITHUB_SETUP.md`
- `ACTIONS_GUIDE.md`
- `PUSH_TO_GITHUB.md`

❌ **لن يتم رفعه (محمي):**
- `.env` (محمي بواسطة `.gitignore`)
- `node_modules/` (محمي)
- `package-lock.json` (يمكن رفعه لكن ليس ضروري)

## ملاحظات مهمة

- تأكد من استبدال `YOUR_USERNAME` و `REPO_NAME` في الأمر
- إذا طُلب منك اسم المستخدم وكلمة المرور، استخدم GitHub Personal Access Token
- بعد رفع الكود، GitHub Actions سيعمل تلقائياً

## استكشاف الأخطاء

### خطأ: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

### خطأ: Authentication failed
استخدم Personal Access Token بدلاً من كلمة المرور:
1. GitHub > Settings > Developer settings > Personal access tokens > Tokens (classic)
2. Generate new token
3. استخدمه ككلمة مرور

### خطأ: Branch protection
```bash
git branch -M main
git push -u origin main
```
