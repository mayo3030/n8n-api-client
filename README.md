# n8n API Client

مكتبة JavaScript شاملة للتفاعل مع n8n API مباشرة من Cursor أو أي بيئة Node.js.

## المميزات

- ✅ إدارة كاملة لـ Workflows (إنشاء، قراءة، تحديث، حذف)
- ✅ تنفيذ Workflows
- ✅ إدارة Executions
- ✅ إدارة Credentials
- ✅ معالجة شاملة للأخطاء
- ✅ دعم كامل لجميع عمليات n8n API

## التثبيت

```bash
npm install
```

## الإعداد

1. **قم بإنشاء ملف `.env`** في المجلد الرئيسي للمشروع:

```env
N8N_URL=https://your-n8n-instance.com
N8N_API_KEY=your-api-key-here
```

**ملاحظة**: احصل على مفتاح API من إعدادات n8n > API. يمكنك استخدام ملف `.env.example` كقالب.

## الاستخدام

### استيراد المكتبة

```javascript
import N8nClient from './n8n-client.js';

const n8n = new N8nClient();
```

### أمثلة الاستخدام

#### جلب جميع Workflows

```javascript
const workflows = await n8n.getAllWorkflows();
console.log(workflows);
```

#### جلب Workflow محدد

```javascript
const workflow = await n8n.getWorkflow('workflow-id');
console.log(workflow);
```

#### إنشاء Workflow جديد

```javascript
const newWorkflow = await n8n.createWorkflow({
  name: 'My New Workflow',
  nodes: [...],
  connections: {},
  active: false
});
```

#### تحديث Workflow

```javascript
const updated = await n8n.updateWorkflow('workflow-id', {
  name: 'Updated Name',
  active: true
});
```

#### حذف Workflow

```javascript
await n8n.deleteWorkflow('workflow-id');
```

#### تفعيل/تعطيل Workflow

```javascript
await n8n.activateWorkflow('workflow-id');
await n8n.deactivateWorkflow('workflow-id');
```

#### تنفيذ Workflow

```javascript
const result = await n8n.executeWorkflow('workflow-id', {
  inputData: 'your data here'
});
```

#### جلب Executions

```javascript
const executions = await n8n.getExecutions({
  workflowId: 'workflow-id',
  limit: 10
});
```

#### إدارة Credentials

```javascript
// جلب جميع credentials
const credentials = await n8n.getAllCredentials();

// إنشاء credential جديد
const credential = await n8n.createCredential({
  name: 'My Credential',
  type: 'httpBasicAuth',
  data: { ... }
});
```

#### اختبار الاتصال

```javascript
const isConnected = await n8n.testConnection();
console.log(isConnected); // true or false
```

#### جلب الإحصائيات

```javascript
const stats = await n8n.getStats();
console.log(stats);
// {
//   totalWorkflows: 10,
//   activeWorkflows: 5,
//   hasExecutions: true
// }
```

## تشغيل الأمثلة

```bash
node example.js
```

## الوثائق الكاملة

جميع الوظائف متاحة في ملف `n8n-client.js` مع توثيق كامل بالعربية.

## الأمان

⚠️ **مهم**: 
- لا ترفع ملف `.env` إلى Git. تم إضافته تلقائياً إلى `.gitignore`.
- استخدم GitHub Secrets لحفظ المعلومات الحساسة في CI/CD.
- استخدم متغيرات البيئة في الإنتاج.

## الترخيص

MIT
