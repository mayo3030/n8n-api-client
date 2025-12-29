# دليل تفعيل GitHub Actions

## ✅ خطوات تفعيل GitHub Actions

### 1. إضافة GitHub Secrets

قبل رفع الكود أو بعد رفعه، يجب إضافة Secrets:

1. اذهب إلى مستودع GitHub
2. اضغط على **Settings** (الإعدادات)
3. في القائمة الجانبية، اضغط على **Secrets and variables** > **Actions**
4. اضغط على **New repository secret**

#### إضافة Secret 1: N8N_URL
- **Name**: `N8N_URL`
- **Value**: `https://mayomina2020.app.n8n.cloud`
- اضغط **Add secret**

#### إضافة Secret 2: N8N_API_KEY
- **Name**: `N8N_API_KEY`
- **Value**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkMzIxYzExZi0wMzk0LTQxNzMtYTRmOS1jMGZiYzFlZGRjMzciLCJpc3MiOiJuOG4iLCJhdWQiOiJwdWJsaWMtYXBpIiwiaWF0IjoxNzY3MDE3OTY5fQ.fHQC0_jqhrTWpTgn8u57fcEuBj8d8wbXqRv1zWCZOBU`
- اضغط **Add secret**

### 2. رفع الكود إلى GitHub

```bash
# إذا لم يكن Git مهيأ
git init

# إضافة الملفات
git add .

# Commit
git commit -m "feat: n8n API client with GitHub Actions"

# إضافة remote (استبدل YOUR_USERNAME و REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# رفع الكود
git branch -M main
git push -u origin main
```

### 3. التحقق من GitHub Actions

بعد رفع الكود:

1. اذهب إلى مستودع GitHub
2. اضغط على تبويب **Actions**
3. سترى workflow جديد يسمى "Test n8n API Client"
4. اضغط عليه لرؤية النتائج

### 4. تشغيل يدوي (اختياري)

يمكنك تشغيل workflow يدوياً:

1. اذهب إلى **Actions**
2. اختر workflow "Test n8n API Client"
3. اضغط على **Run workflow**
4. اختر Branch واضغط **Run workflow**

## 📋 Workflows المتوفرة

### 1. Test n8n API Client (`test.yml`)
- يختبر الاتصال مع n8n
- يشغل الأمثلة
- يتحقق من وجود Secrets

**متى يعمل:**
- عند push إلى main/master
- عند pull request
- يدوياً (workflow_dispatch)

### 2. CI - Continuous Integration (`ci.yml`)
- يتحقق من عدم وجود معلومات حساسة في الكود
- يتحقق من أن `.env` محمي في `.gitignore`
- يثبت التبعيات

**متى يعمل:**
- عند push إلى main/master
- عند pull request

## 🔍 التحقق من النتائج

### في GitHub Actions:

1. اذهب إلى **Actions** tab
2. اضغط على workflow run
3. اضغط على job (مثل "test")
4. راجع الخطوات (steps)

### النتائج المتوقعة:

✅ **نجح:**
- ✅ N8N_URL secret is set
- ✅ N8N_API_KEY secret is set
- ✅ .env file created
- ✅ Connection successful
- ✅ اكتملت جميع الأمثلة بنجاح

❌ **فشل:**
- ⚠️ Warning: N8N_URL secret is not set (يجب إضافة Secret)
- ⚠️ Warning: N8N_API_KEY secret is not set (يجب إضافة Secret)
- ❌ Connection failed (تحقق من Secrets)

## 🛠️ استكشاف الأخطاء

### المشكلة: Secrets غير موجودة
**الحل:** أضف Secrets في Settings > Secrets and variables > Actions

### المشكلة: Workflow لا يعمل
**الحل:** 
- تحقق من أن الملفات في `.github/workflows/` موجودة
- تحقق من أن branch هو `main` أو `master`
- تحقق من أن Actions مفعلة في Settings > Actions

### المشكلة: Connection failed
**الحل:**
- تحقق من صحة `N8N_URL` في Secrets
- تحقق من صحة `N8N_API_KEY` في Secrets
- تأكد من أن n8n instance متاح

## 📝 ملاحظات

- Secrets محمية ولا يمكن رؤيتها في logs
- يمكن تحديث Secrets في أي وقت
- Workflows تعمل على Ubuntu latest
- Node.js version: 18
