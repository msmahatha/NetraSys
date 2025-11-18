import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Users,
  FileText,
  Mail,
  FolderKanban,
  Eye,
  Heart,
  TrendingUp,
  Calendar,
  Shield,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { usePreference } from '@/hooks/useCookies';

// Mock data - replace with actual API calls
const mockStats = {
  totalUsers: 1247,
  totalBlogPosts: 45,
  totalContacts: 89,
  totalProjects: 23,
  totalPageviews: 15420,
  totalLikes: 892,
  weeklyGrowth: 12.5,
  monthlyGrowth: 23.7,
};

const mockRecentActivity = [
  { type: 'user', action: 'New user registered', name: 'John Doe', time: '5 min ago' },
  { type: 'contact', action: 'Contact form submitted', name: 'Jane Smith', time: '15 min ago' },
  { type: 'blog', action: 'Blog post published', name: 'AI Trends 2025', time: '1 hour ago' },
  { type: 'like', action: 'Blog post liked', name: 'Future of ML', time: '2 hours ago' },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = usePreference('admin_auth', false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Check authentication
    if (!isAuthenticated) {
      // navigate('/admin/login');
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate('/');
  };

  const StatCard = ({ icon: Icon, title, value, change, color }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{title}</p>
            <h3 className="text-3xl font-bold mb-2">{value.toLocaleString()}</h3>
            {change && (
              <div className="flex items-center gap-1 text-sm">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-500">+{change}%</span>
                <span className="text-muted-foreground">vs last month</span>
              </div>
            )}
          </div>
          <div className={`p-3 rounded-lg bg-${color}-500/10`}>
            <Icon className={`w-6 h-6 text-${color}-500`} />
          </div>
        </div>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-xl border-b border-primary/20">
        <div className="flex items-center justify-between px-6 h-16">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-bold gradient-text">NETRASYS Admin</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/')}
              className="hidden md:flex"
            >
              View Site
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleLogout}
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 bottom-0 w-64 bg-card/50 backdrop-blur-xl border-r border-primary/20 transition-transform duration-300 z-40 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <nav className="p-4 space-y-2">
          {[
            { id: 'overview', icon: BarChart3, label: 'Overview' },
            { id: 'users', icon: Users, label: 'Users' },
            { id: 'blog', icon: FileText, label: 'Blog Posts' },
            { id: 'contacts', icon: Mail, label: 'Contacts' },
            { id: 'projects', icon: FolderKanban, label: 'Projects' },
            { id: 'analytics', icon: TrendingUp, label: 'Analytics' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'text-muted-foreground hover:bg-primary/10 hover:text-foreground'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className={`pt-20 transition-all duration-300 ${isSidebarOpen ? 'lg:pl-64' : ''}`}>
        <div className="container px-6 py-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Dashboard Overview</h2>
                <p className="text-muted-foreground">
                  Welcome back! Here's what's happening with your site.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  icon={Users}
                  title="Total Users"
                  value={mockStats.totalUsers}
                  change={mockStats.weeklyGrowth}
                  color="primary"
                />
                <StatCard
                  icon={FileText}
                  title="Blog Posts"
                  value={mockStats.totalBlogPosts}
                  color="blue"
                />
                <StatCard
                  icon={Eye}
                  title="Page Views"
                  value={mockStats.totalPageviews}
                  change={mockStats.monthlyGrowth}
                  color="green"
                />
                <StatCard
                  icon={Heart}
                  title="Total Likes"
                  value={mockStats.totalLikes}
                  color="red"
                />
              </div>

              {/* Recent Activity */}
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {mockRecentActivity.map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-4 p-4 rounded-lg bg-background/50 hover:bg-primary/5 transition-colors"
                    >
                      <div className="p-2 rounded-full bg-primary/10">
                        {activity.type === 'user' && <Users className="w-4 h-4 text-primary" />}
                        {activity.type === 'contact' && <Mail className="w-4 h-4 text-primary" />}
                        {activity.type === 'blog' && <FileText className="w-4 h-4 text-primary" />}
                        {activity.type === 'like' && <Heart className="w-4 h-4 text-primary" />}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.name}</p>
                      </div>
                      <span className="text-sm text-muted-foreground">{activity.time}</span>
                    </motion.div>
                  ))}
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Button className="w-full" onClick={() => setActiveTab('blog')}>
                    <FileText className="w-4 h-4 mr-2" />
                    New Blog Post
                  </Button>
                  <Button className="w-full" variant="outline" onClick={() => setActiveTab('projects')}>
                    <FolderKanban className="w-4 h-4 mr-2" />
                    Add Project
                  </Button>
                  <Button className="w-full" variant="outline" onClick={() => setActiveTab('users')}>
                    <Users className="w-4 h-4 mr-2" />
                    View Users
                  </Button>
                  <Button className="w-full" variant="outline" onClick={() => setActiveTab('analytics')}>
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">User Management</h2>
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <p className="text-muted-foreground">User management interface coming soon...</p>
              </Card>
            </div>
          )}

          {activeTab === 'blog' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Blog Management</h2>
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <p className="text-muted-foreground">Blog management interface coming soon...</p>
              </Card>
            </div>
          )}

          {activeTab === 'contacts' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Contact Submissions</h2>
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <p className="text-muted-foreground">Contact management interface coming soon...</p>
              </Card>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Projects</h2>
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <p className="text-muted-foreground">Project management interface coming soon...</p>
              </Card>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Analytics & Insights</h2>
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <p className="text-muted-foreground">Analytics dashboard coming soon...</p>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
