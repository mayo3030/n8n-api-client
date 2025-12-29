# إعداد GitHub Secrets

## خطوات إضافة GitHub Secrets

### 1. في GitHub Repository

1. اذهب إلى المستودع على GitHub
2. اضغط على **Settings** (الإعدادات)
3. في القائمة الجانبية، اضغط على **Secrets and variables** > **Actions**
4. اضغط على **New repository secret**

### 2. إضافة Secrets

#### Secret 1: N8N_URL
- **Name**: `N8N_URL`
- **Value**: `https://mayomina2020.app.n8n.cloud`
- اضغط **Add secret**

#### Secret 2: N8N_API_KEY
- **Name**: `N8N_API_KEY`
- **Value**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkMzIxYzExZi0wMzk0LTQxNzMtYTRmOS1jMGZiYzFlZGRjMzciLCJpc3MiOiJuOG4iLCJhdWQiOiJwdWJsaWMtYXBpIiwiaWF0IjoxNzY3MDE3OTY5fQ.fHQC0_jqhrTWpTgn8u57fcEuBj8d8wbXqRv1zWCZOBU`
- اضغط **Add secret**

## استخدام GitHub Secrets في GitHub Actions

الـ workflow الموجود في `.github/workflows/test.yml` يستخدم هذه الـ secrets تلقائياً.

## الملفات الآمنة للرفع

✅ **آمن للرفع:**
- `n8n-client.js`
- `package.json`
- `README.md`
- `.gitignore`
- `.env.example`
- `example.js`
- `.github/workflows/test.yml`

❌ **لن يتم رفعه (محمي):**
- `.env`
- `node_modules/`

## خطوات الرفع إلى GitHub

```bash
# 1. تهيئة Git (إذا لم يكن موجوداً)
git init

# 2. إضافة الملفات الآمنة
git add n8n-client.js package.json README.md .gitignore .env.example example.js .github/

# 3. Commit
git commit -m "feat: n8n API client library with GitHub Secrets support"

# 4. إضافة remote (استبدل YOUR_USERNAME و REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/n8n-api-client.git

# 5. رفع الكود
git branch -M main
git push -u origin main
```

## بعد الرفع

1. اذهب إلى **Settings** > **Secrets and variables** > **Actions**
2. أضف الـ secrets كما هو موضح أعلاه
3. GitHub Actions سيعمل تلقائياً عند push أو pull request
