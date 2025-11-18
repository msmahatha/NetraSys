import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Admin API endpoints
export const adminApi = {
  // Authentication
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),

  getMe: () => api.get('/auth/me'),

  // Dashboard Stats
  getDashboardStats: async () => {
    try {
      const [users, blog, contacts, projects, analytics] = await Promise.all([
        api.get('/users/count').catch(() => ({ data: { count: 0 } })),
        api.get('/blog/count').catch(() => ({ data: { count: 0 } })),
        api.get('/contact/count').catch(() => ({ data: { count: 0 } })),
        api.get('/projects/count').catch(() => ({ data: { count: 0 } })),
        api.get('/analytics/summary').catch(() => ({ data: { data: {} } })),
      ]);

      return {
        totalUsers: users.data.count || 0,
        totalBlogPosts: blog.data.count || 0,
        totalContacts: contacts.data.count || 0,
        totalProjects: projects.data.count || 0,
        pageviews: analytics.data.data?.pageviews || 0,
        events: analytics.data.data?.events || 0,
        conversions: analytics.data.data?.conversions || 0,
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  },

  // Users
  getUsers: (params?: { page?: number; limit?: number; search?: string }) =>
    api.get('/users', { params }),

  deleteUser: (id: string) => api.delete(`/users/${id}`),

  updateUserRole: (id: string, role: string) =>
    api.patch(`/users/${id}/role`, { role }),

  // Blog Posts
  getBlogPosts: (params?: {
    page?: number;
    limit?: number;
    category?: string;
    published?: boolean;
  }) => api.get('/blog', { params }),

  getBlogPost: (slug: string) => api.get(`/blog/${slug}`),

  createBlogPost: (data: any) => api.post('/blog', data),

  updateBlogPost: (id: string, data: any) => api.put(`/blog/${id}`, data),

  deleteBlogPost: (id: string) => api.delete(`/blog/${id}`),

  // Contacts
  getContacts: (params?: { page?: number; limit?: number; status?: string }) =>
    api.get('/contact', { params }),

  getContact: (id: string) => api.get(`/contact/${id}`),

  updateContactStatus: (id: string, status: string) =>
    api.patch(`/contact/${id}/status`, { status }),

  deleteContact: (id: string) => api.delete(`/contact/${id}`),

  // Projects
  getProjects: (params?: {
    page?: number;
    limit?: number;
    category?: string;
    status?: string;
  }) => api.get('/projects', { params }),

  getProject: (id: string) => api.get(`/projects/${id}`),

  createProject: (data: any) => api.post('/projects', data),

  updateProject: (id: string, data: any) => api.put(`/projects/${id}`, data),

  deleteProject: (id: string) => api.delete(`/projects/${id}`),

  // Analytics
  getAnalytics: (params?: { startDate?: string; endDate?: string; type?: string }) =>
    api.get('/analytics/summary', { params }),

  // Newsletter
  getNewsletterSubscribers: (params?: { page?: number; limit?: number }) =>
    api.get('/newsletter', { params }),

  deleteSubscriber: (id: string) => api.delete(`/newsletter/${id}`),

  sendNewsletter: (data: { subject: string; content: string; emails: string[] }) =>
    api.post('/newsletter/send', data),
};

export default adminApi;
