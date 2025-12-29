import axios from 'axios';
import dotenv from 'dotenv';

// تحميل متغيرات البيئة
dotenv.config();

/**
 * مكتبة شاملة للتفاعل مع n8n API
 * توفر وصولاً كاملاً لجميع عمليات n8n
 */
class N8nClient {
  constructor(baseURL = null, apiKey = null) {
    // إزالة القيم الافتراضية الحساسة - يجب تمريرها من متغيرات البيئة
    this.baseURL = baseURL || process.env.N8N_URL;
    this.apiKey = apiKey || process.env.N8N_API_KEY;
    this.apiVersion = 'v1';
    
    // التحقق من وجود القيم المطلوبة
    if (!this.baseURL) {
      throw new Error('N8N_URL is required. Set it in .env file, environment variables, or pass it to constructor.');
    }
    
    if (!this.apiKey) {
      throw new Error('N8N_API_KEY is required. Set it in .env file, environment variables, or pass it to constructor.');
    }
    
    // إنشاء axios instance مع الإعدادات الافتراضية
    this.client = axios.create({
      baseURL: `${this.baseURL}/api/${this.apiVersion}`,
      headers: {
        'X-N8N-API-KEY': this.apiKey,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      timeout: 30000 // 30 ثانية
    });

    // معالج للأخطاء
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response) {
          throw new Error(
            `n8n API Error: ${error.response.status} - ${error.response.data?.message || error.message}`
          );
        }
        throw error;
      }
    );
  }

  // ==================== Workflows ====================

  /**
   * جلب جميع workflows
   * @param {Object} options - خيارات البحث (active, tags, etc.)
   * @returns {Promise<Array>} قائمة workflows
   */
  async getAllWorkflows(options = {}) {
    try {
      const response = await this.client.get('/workflows', { params: options });
      return response.data.data || response.data;
    } catch (error) {
      throw new Error(`فشل جلب workflows: ${error.message}`);
    }
  }

  /**
   * جلب workflow محدد
   * @param {string} workflowId - معرف workflow
   * @returns {Promise<Object>} بيانات workflow
   */
  async getWorkflow(workflowId) {
    try {
      const response = await this.client.get(`/workflows/${workflowId}`);
      return response.data;
    } catch (error) {
      throw new Error(`فشل جلب workflow: ${error.message}`);
    }
  }

  /**
   * إنشاء workflow جديد
   * @param {Object} workflowData - بيانات workflow
   * @returns {Promise<Object>} workflow المنشأ
   */
  async createWorkflow(workflowData) {
    try {
      const response = await this.client.post('/workflows', workflowData);
      return response.data;
    } catch (error) {
      throw new Error(`فشل إنشاء workflow: ${error.message}`);
    }
  }

  /**
   * تحديث workflow موجود
   * @param {string} workflowId - معرف workflow
   * @param {Object} workflowData - البيانات المحدثة
   * @returns {Promise<Object>} workflow المحدث
   */
  async updateWorkflow(workflowId, workflowData) {
    try {
      const response = await this.client.put(`/workflows/${workflowId}`, workflowData);
      return response.data;
    } catch (error) {
      throw new Error(`فشل تحديث workflow: ${error.message}`);
    }
  }

  /**
   * حذف workflow
   * @param {string} workflowId - معرف workflow
   * @returns {Promise<boolean>} نجح الحذف
   */
  async deleteWorkflow(workflowId) {
    try {
      await this.client.delete(`/workflows/${workflowId}`);
      return true;
    } catch (error) {
      throw new Error(`فشل حذف workflow: ${error.message}`);
    }
  }

  /**
   * تفعيل workflow
   * @param {string} workflowId - معرف workflow
   * @returns {Promise<Object>} workflow المفعل
   */
  async activateWorkflow(workflowId) {
    try {
      const response = await this.client.post(`/workflows/${workflowId}/activate`);
      return response.data;
    } catch (error) {
      throw new Error(`فشل تفعيل workflow: ${error.message}`);
    }
  }

  /**
   * تعطيل workflow
   * @param {string} workflowId - معرف workflow
   * @returns {Promise<Object>} workflow المعطل
   */
  async deactivateWorkflow(workflowId) {
    try {
      const response = await this.client.post(`/workflows/${workflowId}/deactivate`);
      return response.data;
    } catch (error) {
      throw new Error(`فشل تعطيل workflow: ${error.message}`);
    }
  }

  // ==================== Executions ====================

  /**
   * تنفيذ workflow
   * @param {string} workflowId - معرف workflow
   * @param {Object} inputData - بيانات الإدخال
   * @returns {Promise<Object>} نتيجة التنفيذ
   */
  async executeWorkflow(workflowId, inputData = {}) {
    try {
      const response = await this.client.post(`/workflows/${workflowId}/execute`, {
        data: inputData
      });
      return response.data;
    } catch (error) {
      throw new Error(`فشل تنفيذ workflow: ${error.message}`);
    }
  }

  /**
   * جلب جميع executions
   * @param {Object} options - خيارات البحث (workflowId, status, etc.)
   * @returns {Promise<Array>} قائمة executions
   */
  async getExecutions(options = {}) {
    try {
      const response = await this.client.get('/executions', { params: options });
      return response.data.data || response.data;
    } catch (error) {
      throw new Error(`فشل جلب executions: ${error.message}`);
    }
  }

  /**
   * جلب execution محدد
   * @param {string} executionId - معرف execution
   * @returns {Promise<Object>} بيانات execution
   */
  async getExecution(executionId) {
    try {
      const response = await this.client.get(`/executions/${executionId}`);
      return response.data;
    } catch (error) {
      throw new Error(`فشل جلب execution: ${error.message}`);
    }
  }

  /**
   * حذف execution
   * @param {string} executionId - معرف execution
   * @returns {Promise<boolean>} نجح الحذف
   */
  async deleteExecution(executionId) {
    try {
      await this.client.delete(`/executions/${executionId}`);
      return true;
    } catch (error) {
      throw new Error(`فشل حذف execution: ${error.message}`);
    }
  }

  // ==================== Credentials ====================

  /**
   * جلب جميع credentials
   * @returns {Promise<Array>} قائمة credentials
   */
  async getAllCredentials() {
    try {
      const response = await this.client.get('/credentials');
      return response.data.data || response.data;
    } catch (error) {
      throw new Error(`فشل جلب credentials: ${error.message}`);
    }
  }

  /**
   * جلب credential محدد
   * @param {string} credentialId - معرف credential
   * @returns {Promise<Object>} بيانات credential
   */
  async getCredential(credentialId) {
    try {
      const response = await this.client.get(`/credentials/${credentialId}`);
      return response.data;
    } catch (error) {
      throw new Error(`فشل جلب credential: ${error.message}`);
    }
  }

  /**
   * إنشاء credential جديد
   * @param {Object} credentialData - بيانات credential
   * @returns {Promise<Object>} credential المنشأ
   */
  async createCredential(credentialData) {
    try {
      const response = await this.client.post('/credentials', credentialData);
      return response.data;
    } catch (error) {
      throw new Error(`فشل إنشاء credential: ${error.message}`);
    }
  }

  /**
   * تحديث credential موجود
   * @param {string} credentialId - معرف credential
   * @param {Object} credentialData - البيانات المحدثة
   * @returns {Promise<Object>} credential المحدث
   */
  async updateCredential(credentialId, credentialData) {
    try {
      const response = await this.client.put(`/credentials/${credentialId}`, credentialData);
      return response.data;
    } catch (error) {
      throw new Error(`فشل تحديث credential: ${error.message}`);
    }
  }

  /**
   * حذف credential
   * @param {string} credentialId - معرف credential
   * @returns {Promise<boolean>} نجح الحذف
   */
  async deleteCredential(credentialId) {
    try {
      await this.client.delete(`/credentials/${credentialId}`);
      return true;
    } catch (error) {
      throw new Error(`فشل حذف credential: ${error.message}`);
    }
  }

  // ==================== Webhooks ====================

  /**
   * جلب webhook URL لـ workflow
   * @param {string} workflowId - معرف workflow
   * @param {string} path - مسار webhook
   * @returns {Promise<string>} webhook URL
   */
  async getWebhookUrl(workflowId, path = '') {
    try {
      const workflow = await this.getWorkflow(workflowId);
      const baseUrl = this.baseURL.replace('/api/v1', '');
      return `${baseUrl}/webhook/${path || workflow.id}`;
    } catch (error) {
      throw new Error(`فشل جلب webhook URL: ${error.message}`);
    }
  }

  // ==================== Utility Methods ====================

  /**
   * اختبار الاتصال بـ n8n
   * @returns {Promise<boolean>} نجح الاتصال
   */
  async testConnection() {
    try {
      await this.client.get('/workflows?limit=1');
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * جلب إحصائيات n8n
   * @returns {Promise<Object>} الإحصائيات
   */
  async getStats() {
    try {
      const workflows = await this.getAllWorkflows();
      const executions = await this.getExecutions({ limit: 1 });
      
      return {
        totalWorkflows: workflows.length || 0,
        activeWorkflows: workflows.filter(w => w.active).length || 0,
        hasExecutions: executions.length > 0
      };
    } catch (error) {
      throw new Error(`فشل جلب الإحصائيات: ${error.message}`);
    }
  }
}

export default N8nClient;
