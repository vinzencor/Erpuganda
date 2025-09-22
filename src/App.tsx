import React, { useState } from 'react';
import {
  BarChart3,
  DollarSign,
  Package,
  ShoppingCart,
  Users,
  FileText,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  Home,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Edit,
  Download,
  Filter,
  Plus,
  ArrowRight,
  Globe,
  Shield,
  BookOpen,
  Warehouse,
  Tag,
  Layers,
  Archive,
  Trash2,
  Calendar,
  MapPin,
  BarChart,
  PieChart,
  Activity,
  UserCheck,
  GraduationCap,
  HelpCircle,
  Phone,
  Mail,
  MessageSquare,
  FileCheck,
  ClipboardList,
  Database,
  Lock,
  Key,
  UserPlus,
  UserMinus
} from 'lucide-react';

interface User {
  name: string;
  role: string;
  avatar: string;
}

interface KPICard {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
  color: string;
}

interface Module {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  notifications?: number;
}

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  location: string;
  expiryDate?: string;
  batchNumber?: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock' | 'expired';
}

interface Category {
  id: string;
  name: string;
  description: string;
  itemCount: number;
  color: string;
}

interface Inventory {
  id: string;
  name: string;
  description: string;
  location: string;
  categories: Category[];
  items: InventoryItem[];
  totalValue: number;
}

function App() {
  const [currentUser] = useState<User>({
    name: 'Rajesh Sharma',
    role: 'Finance Manager',
    avatar: 'RS'
  });

  const [activeModule, setActiveModule] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeInventoryTab, setActiveInventoryTab] = useState('overview');
  const [showCreateInventory, setShowCreateInventory] = useState(false);
  const [showCreateCategory, setShowCreateCategory] = useState(false);

  // Sample inventory data
  const [inventories, setInventories] = useState<Inventory[]>([
    {
      id: 'inv-001',
      name: 'Main Warehouse',
      description: 'Primary storage facility for all products',
      location: 'Mumbai, Maharashtra',
      totalValue: 2450000,
      categories: [
        { id: 'cat-001', name: 'Electronics', description: 'Electronic components and devices', itemCount: 45, color: 'blue' },
        { id: 'cat-002', name: 'Pharmaceuticals', description: 'Medical and pharmaceutical products', itemCount: 78, color: 'green' },
        { id: 'cat-003', name: 'Food & Beverages', description: 'Consumable products', itemCount: 123, color: 'orange' }
      ],
      items: [
        { id: 'item-001', name: 'Laptop Dell XPS 13', category: 'Electronics', quantity: 25, unit: 'pcs', location: 'A-01-15', status: 'in-stock' },
        { id: 'item-002', name: 'Paracetamol 500mg', category: 'Pharmaceuticals', quantity: 5, unit: 'boxes', location: 'B-02-08', expiryDate: '2025-12-31', batchNumber: 'PAR2024001', status: 'low-stock' },
        { id: 'item-003', name: 'Organic Green Tea', category: 'Food & Beverages', quantity: 0, unit: 'boxes', location: 'C-01-22', expiryDate: '2025-06-15', status: 'out-of-stock' }
      ]
    },
    {
      id: 'inv-002',
      name: 'Regional Depot - Delhi',
      description: 'Northern region distribution center',
      location: 'New Delhi, Delhi',
      totalValue: 1850000,
      categories: [
        { id: 'cat-004', name: 'Textiles', description: 'Clothing and fabric materials', itemCount: 67, color: 'purple' },
        { id: 'cat-005', name: 'Home Appliances', description: 'Household electronic appliances', itemCount: 34, color: 'red' }
      ],
      items: [
        { id: 'item-004', name: 'Cotton T-Shirts', category: 'Textiles', quantity: 150, unit: 'pcs', location: 'D-01-05', status: 'in-stock' },
        { id: 'item-005', name: 'Microwave Oven', category: 'Home Appliances', quantity: 12, unit: 'pcs', location: 'E-02-10', status: 'in-stock' }
      ]
    }
  ]);

  const modules: Module[] = [
    { id: 'dashboard', name: 'Dashboard', icon: <Home size={20} />, description: 'Overview & Analytics' },
    { id: 'finance', name: 'Finance & Accounting', icon: <DollarSign size={20} />, description: 'GST, Multi-currency, Reports', notifications: 3 },
    { id: 'inventory', name: 'Inventory & Warehouse', icon: <Package size={20} />, description: 'Stock, Batches, Expiry Alerts', notifications: 7 },
    { id: 'sales', name: 'Sales & Procurement', icon: <ShoppingCart size={20} />, description: 'Orders, Workflows, Invoicing', notifications: 2 },
    { id: 'compliance', name: 'Compliance & Audit', icon: <Shield size={20} />, description: 'Audit Trails, Excise, Reporting' },
    { id: 'users', name: 'User Management', icon: <Users size={20} />, description: 'Roles, Access Control' },
    { id: 'training', name: 'Training & Support', icon: <BookOpen size={20} />, description: 'Guides, Change Management' }
  ];

  const kpiData: KPICard[] = [
    {
      title: 'Monthly Revenue',
      value: '₹2,45,67,890',
      change: '+12.5%',
      trend: 'up',
      icon: <TrendingUp size={24} />,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Inventory Accuracy',
      value: '98.7%',
      change: '+2.1%',
      trend: 'up',
      icon: <Package size={24} />,
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      title: 'Compliance Score',
      value: '96.2%',
      change: '-0.8%',
      trend: 'down',
      icon: <Shield size={24} />,
      color: 'from-amber-500 to-amber-600'
    },
    {
      title: 'Active Orders',
      value: '1,247',
      change: '+8.3%',
      trend: 'up',
      icon: <ShoppingCart size={24} />,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const recentActivities = [
    { id: 1, type: 'finance', message: 'GST filing completed for March 2025', time: '2 hours ago', status: 'success' },
    { id: 2, type: 'inventory', message: 'Batch ABC123 expiring in 30 days', time: '4 hours ago', status: 'warning' },
    { id: 3, type: 'sales', message: 'Purchase Order PO-2025-001 approved', time: '6 hours ago', status: 'success' },
    { id: 4, type: 'compliance', message: 'Audit trail generated for Q1 2025', time: '1 day ago', status: 'info' }
  ];

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {currentUser.name}</h1>
            <p className="text-blue-100 text-lg">Here's what's happening with your business today.</p>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <span className="text-2xl font-bold">{currentUser.avatar}</span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <div key={index} className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${kpi.color} flex items-center justify-center text-white`}>
                {kpi.icon}
              </div>
              <span className={`text-sm font-medium ${kpi.trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>
                {kpi.change}
              </span>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">{kpi.title}</h3>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Activities</h2>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View all</button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50/50 rounded-lg hover:bg-gray-100/50 transition-colors">
                <div className={`w-3 h-3 rounded-full ${
                  activity.status === 'success' ? 'bg-emerald-500' :
                  activity.status === 'warning' ? 'bg-amber-500' :
                  'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">{activity.message}</p>
                  <p className="text-gray-500 text-sm">{activity.time}</p>
                </div>
                <Eye size={16} className="text-gray-400 hover:text-gray-600 cursor-pointer" />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="space-y-3">
            {[
              { label: 'Create Purchase Order', icon: <Plus size={16} />, color: 'bg-blue-500' },
              { label: 'Generate GST Report', icon: <FileText size={16} />, color: 'bg-emerald-500' },
              { label: 'Check Inventory Status', icon: <Package size={16} />, color: 'bg-amber-500' },
              { label: 'Review Pending Approvals', icon: <Clock size={16} />, color: 'bg-purple-500' }
            ].map((action, index) => (
              <button
                key={index}
                className="w-full flex items-center space-x-3 p-3 bg-gray-50/50 hover:bg-gray-100/50 rounded-lg transition-colors group"
              >
                <div className={`w-8 h-8 ${action.color} rounded-lg flex items-center justify-center text-white`}>
                  {action.icon}
                </div>
                <span className="text-gray-700 font-medium flex-1 text-left">{action.label}</span>
                <ArrowRight size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Sales Trends</h2>
          <div className="h-64 flex items-center justify-center bg-gradient-to-br from-blue-50 to-emerald-50 rounded-lg">
            <div className="text-center">
              <BarChart3 size={48} className="text-blue-500 mx-auto mb-2" />
              <p className="text-gray-600">Chart visualization would be here</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Inventory Distribution</h2>
          <div className="h-64 flex items-center justify-center bg-gradient-to-br from-emerald-50 to-amber-50 rounded-lg">
            <div className="text-center">
              <Package size={48} className="text-emerald-500 mx-auto mb-2" />
              <p className="text-gray-600">Chart visualization would be here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderModuleContent = () => {
    switch (activeModule) {
      case 'finance':
        return (
          <div className="space-y-8">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Finance & Accounting Dashboard</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                  <h3 className="font-semibold text-emerald-800 mb-2">GST Compliance</h3>
                  <p className="text-2xl font-bold text-emerald-600">98.5%</p>
                  <p className="text-sm text-emerald-600">Up-to-date filings</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Multi-Currency</h3>
                  <p className="text-2xl font-bold text-blue-600">5</p>
                  <p className="text-sm text-blue-600">Active currencies</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg">
                  <h3 className="font-semibold text-amber-800 mb-2">Pending Approvals</h3>
                  <p className="text-2xl font-bold text-amber-600">12</p>
                  <p className="text-sm text-amber-600">Awaiting review</p>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'inventory':
        return (
          <div className="space-y-8">
            {/* Header with Actions */}
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Inventory & Warehouse Management</h2>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowCreateCategory(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
                  >
                    <Tag size={16} />
                    Create Category
                  </button>
                  <button
                    onClick={() => setShowCreateInventory(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <Warehouse size={16} />
                    Create Inventory
                  </button>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="p-4 bg-gradient-to-br from-red-50 to-red-50 rounded-lg">
                  <h3 className="font-semibold text-red-800 mb-2">Expiry Alerts</h3>
                  <p className="text-2xl font-bold text-red-600">23</p>
                  <p className="text-sm text-red-600">Items expiring soon</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                  <h3 className="font-semibold text-emerald-800 mb-2">Stock Accuracy</h3>
                  <p className="text-2xl font-bold text-emerald-600">98.7%</p>
                  <p className="text-sm text-emerald-600">System vs Physical</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Active Batches</h3>
                  <p className="text-2xl font-bold text-blue-600">1,247</p>
                  <p className="text-sm text-blue-600">Currently tracked</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-50 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">RFID Ready</h3>
                  <p className="text-2xl font-bold text-purple-600">85%</p>
                  <p className="text-sm text-purple-600">Infrastructure ready</p>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="flex space-x-1 bg-gray-100/50 rounded-lg p-1 mb-6">
                {[
                  { id: 'overview', label: 'Overview', icon: <BarChart size={16} /> },
                  { id: 'inventories', label: 'Inventories', icon: <Warehouse size={16} /> },
                  { id: 'categories', label: 'Categories', icon: <Tag size={16} /> },
                  { id: 'items', label: 'Items', icon: <Package size={16} /> }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveInventoryTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                      activeInventoryTab === tab.id
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              {activeInventoryTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Inventory Summary</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50/50 rounded-lg">
                        <span className="text-gray-600">Total Inventories</span>
                        <span className="font-semibold text-gray-900">{inventories.length}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50/50 rounded-lg">
                        <span className="text-gray-600">Total Categories</span>
                        <span className="font-semibold text-gray-900">{inventories.reduce((acc, inv) => acc + inv.categories.length, 0)}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50/50 rounded-lg">
                        <span className="text-gray-600">Total Items</span>
                        <span className="font-semibold text-gray-900">{inventories.reduce((acc, inv) => acc + inv.items.length, 0)}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50/50 rounded-lg">
                        <span className="text-gray-600">Total Value</span>
                        <span className="font-semibold text-gray-900">₹{inventories.reduce((acc, inv) => acc + inv.totalValue, 0).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">New inventory "Main Warehouse" created</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Category "Electronics" updated</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-lg">
                        <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Low stock alert for Paracetamol 500mg</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeInventoryTab === 'inventories' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {inventories.map((inventory) => (
                    <div key={inventory.id} className="bg-gray-50/50 rounded-lg p-6 hover:bg-gray-100/50 transition-colors">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{inventory.name}</h3>
                          <p className="text-sm text-gray-600">{inventory.description}</p>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                            <Edit size={16} />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin size={14} />
                          {inventory.location}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Tag size={14} />
                          {inventory.categories.length} categories
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Package size={14} />
                          {inventory.items.length} items
                        </div>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                        <span className="text-sm text-gray-600">Total Value</span>
                        <span className="font-semibold text-gray-900">₹{inventory.totalValue.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeInventoryTab === 'categories' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {inventories.flatMap(inv => inv.categories).map((category) => (
                    <div key={category.id} className="bg-gray-50/50 rounded-lg p-4 hover:bg-gray-100/50 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div className={`w-3 h-3 rounded-full bg-${category.color}-500`}></div>
                        <div className="flex gap-2">
                          <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                            <Edit size={14} />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{category.description}</p>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Items</span>
                        <span className="font-medium text-gray-900">{category.itemCount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeInventoryTab === 'items' && (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Item Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Quantity</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Location</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inventories.flatMap(inv => inv.items).map((item) => (
                        <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                          <td className="py-3 px-4">
                            <div>
                              <div className="font-medium text-gray-900">{item.name}</div>
                              {item.batchNumber && (
                                <div className="text-sm text-gray-500">Batch: {item.batchNumber}</div>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{item.category}</td>
                          <td className="py-3 px-4 text-gray-600">{item.quantity} {item.unit}</td>
                          <td className="py-3 px-4 text-gray-600">{item.location}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              item.status === 'in-stock' ? 'bg-green-100 text-green-800' :
                              item.status === 'low-stock' ? 'bg-amber-100 text-amber-800' :
                              item.status === 'out-of-stock' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {item.status.replace('-', ' ')}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                                <Eye size={14} />
                              </button>
                              <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                                <Edit size={14} />
                              </button>
                              <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        );

      case 'compliance':
        return (
          <div className="space-y-8">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Compliance & Audit Management</h2>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                  <h3 className="font-semibold text-emerald-800 mb-2">Compliance Score</h3>
                  <p className="text-2xl font-bold text-emerald-600">96.2%</p>
                  <p className="text-sm text-emerald-600">Overall rating</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Active Audits</h3>
                  <p className="text-2xl font-bold text-blue-600">3</p>
                  <p className="text-sm text-blue-600">In progress</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg">
                  <h3 className="font-semibold text-amber-800 mb-2">Pending Actions</h3>
                  <p className="text-2xl font-bold text-amber-600">7</p>
                  <p className="text-sm text-amber-600">Require attention</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-50 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">Reports Generated</h3>
                  <p className="text-2xl font-bold text-purple-600">24</p>
                  <p className="text-sm text-purple-600">This month</p>
                </div>
              </div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Audit Trails */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Recent Audit Trails</h3>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
                  </div>
                  <div className="space-y-3">
                    {[
                      { id: 1, action: 'Financial Transaction Modified', user: 'Rajesh Sharma', timestamp: '2025-01-15 14:30', type: 'modification', severity: 'medium' },
                      { id: 2, action: 'User Access Granted', user: 'System Admin', timestamp: '2025-01-15 12:15', type: 'access', severity: 'low' },
                      { id: 3, action: 'Inventory Adjustment', user: 'Priya Patel', timestamp: '2025-01-15 10:45', type: 'inventory', severity: 'high' },
                      { id: 4, action: 'Report Generated', user: 'Amit Kumar', timestamp: '2025-01-15 09:20', type: 'report', severity: 'low' },
                      { id: 5, action: 'Policy Update', user: 'System Admin', timestamp: '2025-01-14 16:30', type: 'policy', severity: 'high' }
                    ].map((trail) => (
                      <div key={trail.id} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-lg hover:bg-gray-100/50 transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${
                            trail.severity === 'high' ? 'bg-red-500' :
                            trail.severity === 'medium' ? 'bg-amber-500' :
                            'bg-green-500'
                          }`} />
                          <div>
                            <p className="font-medium text-gray-900">{trail.action}</p>
                            <p className="text-sm text-gray-600">by {trail.user}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">{trail.timestamp}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            trail.type === 'modification' ? 'bg-blue-100 text-blue-800' :
                            trail.type === 'access' ? 'bg-green-100 text-green-800' :
                            trail.type === 'inventory' ? 'bg-purple-100 text-purple-800' :
                            trail.type === 'report' ? 'bg-gray-100 text-gray-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {trail.type}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compliance Checklist */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Compliance Checklist</h3>
                    <button className="flex items-center gap-2 px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm">
                      <Plus size={14} />
                      Add Check
                    </button>
                  </div>
                  <div className="space-y-3">
                    {[
                      { id: 1, title: 'GST Filing - March 2025', status: 'completed', dueDate: '2025-03-20', priority: 'high' },
                      { id: 2, title: 'Annual Financial Audit', status: 'in-progress', dueDate: '2025-03-31', priority: 'high' },
                      { id: 3, title: 'Employee Data Privacy Review', status: 'pending', dueDate: '2025-02-15', priority: 'medium' },
                      { id: 4, title: 'Inventory Compliance Check', status: 'completed', dueDate: '2025-01-30', priority: 'medium' },
                      { id: 5, title: 'Excise Duty Documentation', status: 'pending', dueDate: '2025-02-28', priority: 'high' }
                    ].map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                            item.status === 'completed' ? 'bg-green-500' :
                            item.status === 'in-progress' ? 'bg-blue-500' :
                            'bg-gray-300'
                          }`}>
                            {item.status === 'completed' && <CheckCircle size={12} className="text-white" />}
                            {item.status === 'in-progress' && <Clock size={12} className="text-white" />}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{item.title}</p>
                            <p className="text-sm text-gray-600">Due: {item.dueDate}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            item.priority === 'high' ? 'bg-red-100 text-red-800' :
                            item.priority === 'medium' ? 'bg-amber-100 text-amber-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {item.priority}
                          </span>
                          <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                            <Edit size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Reports Section */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Compliance Reports</h3>
                  <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors">
                    <FileCheck size={16} />
                    Generate Report
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { title: 'Monthly Compliance Report', date: '2025-01-31', status: 'ready', type: 'monthly' },
                    { title: 'Audit Trail Summary', date: '2025-01-15', status: 'ready', type: 'audit' },
                    { title: 'Excise Compliance Report', date: '2025-01-30', status: 'generating', type: 'excise' },
                    { title: 'Data Privacy Assessment', date: '2025-02-01', status: 'scheduled', type: 'privacy' },
                    { title: 'Financial Controls Review', date: '2025-02-15', status: 'scheduled', type: 'financial' },
                    { title: 'Regulatory Updates Summary', date: '2025-01-31', status: 'ready', type: 'regulatory' }
                  ].map((report, index) => (
                    <div key={index} className="p-4 bg-gray-50/50 rounded-lg hover:bg-gray-100/50 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-medium text-gray-900">{report.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          report.status === 'ready' ? 'bg-green-100 text-green-800' :
                          report.status === 'generating' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {report.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{report.date}</p>
                      <div className="flex gap-2">
                        {report.status === 'ready' && (
                          <>
                            <button className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 transition-colors">
                              <Eye size={12} />
                              View
                            </button>
                            <button className="flex items-center gap-1 px-3 py-1 bg-emerald-500 text-white rounded text-xs hover:bg-emerald-600 transition-colors">
                              <Download size={12} />
                              Download
                            </button>
                          </>
                        )}
                        {report.status === 'generating' && (
                          <div className="flex items-center gap-2 text-xs text-blue-600">
                            <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                            Generating...
                          </div>
                        )}
                        {report.status === 'scheduled' && (
                          <span className="text-xs text-gray-500">Scheduled</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="space-y-8">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                    <UserPlus size={16} />
                    Add User
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors">
                    <Shield size={16} />
                    Manage Roles
                  </button>
                </div>
              </div>

              {/* User Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Total Users</h3>
                  <p className="text-2xl font-bold text-blue-600">47</p>
                  <p className="text-sm text-blue-600">Active accounts</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                  <h3 className="font-semibold text-emerald-800 mb-2">Online Now</h3>
                  <p className="text-2xl font-bold text-emerald-600">12</p>
                  <p className="text-sm text-emerald-600">Currently active</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-50 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">Roles Defined</h3>
                  <p className="text-2xl font-bold text-purple-600">8</p>
                  <p className="text-sm text-purple-600">Permission sets</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg">
                  <h3 className="font-semibold text-amber-800 mb-2">Pending Approvals</h3>
                  <p className="text-2xl font-bold text-amber-600">3</p>
                  <p className="text-sm text-amber-600">Access requests</p>
                </div>
              </div>

              {/* Users Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">User</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Role</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Department</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Last Active</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 1, name: 'Rajesh Sharma', email: 'rajesh@company.com', role: 'Finance Manager', department: 'Finance', lastActive: '2 hours ago', status: 'online', avatar: 'RS' },
                      { id: 2, name: 'Priya Patel', email: 'priya@company.com', role: 'Inventory Supervisor', department: 'Operations', lastActive: '1 day ago', status: 'offline', avatar: 'PP' },
                      { id: 3, name: 'Amit Kumar', email: 'amit@company.com', role: 'Sales Executive', department: 'Sales', lastActive: '30 minutes ago', status: 'online', avatar: 'AK' },
                      { id: 4, name: 'Sneha Gupta', email: 'sneha@company.com', role: 'HR Manager', department: 'Human Resources', lastActive: '3 hours ago', status: 'away', avatar: 'SG' },
                      { id: 5, name: 'Vikram Singh', email: 'vikram@company.com', role: 'Compliance Officer', department: 'Legal', lastActive: '1 hour ago', status: 'online', avatar: 'VS' }
                    ].map((user) => (
                      <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                              {user.avatar}
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">{user.name}</div>
                              <div className="text-sm text-gray-500">{user.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{user.role}</td>
                        <td className="py-3 px-4 text-gray-600">{user.department}</td>
                        <td className="py-3 px-4 text-gray-600">{user.lastActive}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            user.status === 'online' ? 'bg-green-100 text-green-800' :
                            user.status === 'away' ? 'bg-amber-100 text-amber-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                              <Eye size={14} />
                            </button>
                            <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                              <Edit size={14} />
                            </button>
                            <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                              <UserMinus size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Role Management Section */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Role & Permission Management</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { name: 'Super Admin', users: 2, permissions: 'All Access', color: 'red' },
                    { name: 'Finance Manager', users: 3, permissions: 'Finance & Reports', color: 'blue' },
                    { name: 'Inventory Manager', users: 5, permissions: 'Inventory & Warehouse', color: 'green' },
                    { name: 'Sales Executive', users: 12, permissions: 'Sales & Procurement', color: 'purple' },
                    { name: 'HR Manager', users: 2, permissions: 'User Management', color: 'amber' },
                    { name: 'Compliance Officer', users: 3, permissions: 'Compliance & Audit', color: 'emerald' },
                    { name: 'Viewer', users: 15, permissions: 'Read Only', color: 'gray' },
                    { name: 'Guest', users: 5, permissions: 'Limited Access', color: 'slate' }
                  ].map((role, index) => (
                    <div key={index} className="p-4 bg-gray-50/50 rounded-lg hover:bg-gray-100/50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-gray-900">{role.name}</h4>
                        <div className="flex gap-1">
                          <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                            <Edit size={12} />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">Users:</span>
                          <span className="font-medium text-gray-900">{role.users}</span>
                        </div>
                        <div className="text-xs text-gray-500">{role.permissions}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'training':
        return (
          <div className="space-y-8">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Training & Support</h2>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                    <Plus size={16} />
                    Create Training
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors">
                    <HelpCircle size={16} />
                    Get Support
                  </button>
                </div>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Training Modules</h3>
                  <p className="text-2xl font-bold text-blue-600">24</p>
                  <p className="text-sm text-blue-600">Available courses</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                  <h3 className="font-semibold text-emerald-800 mb-2">Completion Rate</h3>
                  <p className="text-2xl font-bold text-emerald-600">87%</p>
                  <p className="text-sm text-emerald-600">Average completion</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-50 rounded-lg">
                  <h3 className="font-semibold text-purple-800 mb-2">Support Tickets</h3>
                  <p className="text-2xl font-bold text-purple-600">15</p>
                  <p className="text-sm text-purple-600">Open tickets</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg">
                  <h3 className="font-semibold text-amber-800 mb-2">Knowledge Base</h3>
                  <p className="text-2xl font-bold text-amber-600">156</p>
                  <p className="text-sm text-amber-600">Articles available</p>
                </div>
              </div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Training Modules */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Training Modules</h3>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
                  </div>
                  <div className="space-y-4">
                    {[
                      { id: 1, title: 'ERP System Basics', description: 'Introduction to ERPNext features and navigation', duration: '2 hours', progress: 100, status: 'completed', category: 'basics' },
                      { id: 2, title: 'Financial Management', description: 'Learn accounting, GST, and financial reporting', duration: '4 hours', progress: 75, status: 'in-progress', category: 'finance' },
                      { id: 3, title: 'Inventory Management', description: 'Stock management, batches, and warehouse operations', duration: '3 hours', progress: 0, status: 'not-started', category: 'inventory' },
                      { id: 4, title: 'Sales & Procurement', description: 'Order management and procurement workflows', duration: '3.5 hours', progress: 45, status: 'in-progress', category: 'sales' },
                      { id: 5, title: 'Compliance & Audit', description: 'Regulatory compliance and audit trail management', duration: '2.5 hours', progress: 0, status: 'not-started', category: 'compliance' }
                    ].map((module) => (
                      <div key={module.id} className="p-4 bg-gray-50/50 rounded-lg hover:bg-gray-100/50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 mb-1">{module.title}</h4>
                            <p className="text-sm text-gray-600 mb-2">{module.description}</p>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Clock size={12} />
                                {module.duration}
                              </span>
                              <span className={`px-2 py-1 rounded-full ${
                                module.category === 'basics' ? 'bg-blue-100 text-blue-800' :
                                module.category === 'finance' ? 'bg-green-100 text-green-800' :
                                module.category === 'inventory' ? 'bg-purple-100 text-purple-800' :
                                module.category === 'sales' ? 'bg-amber-100 text-amber-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {module.category}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              module.status === 'completed' ? 'bg-green-100 text-green-800' :
                              module.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {module.status.replace('-', ' ')}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex-1 mr-4">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  module.progress === 100 ? 'bg-green-500' :
                                  module.progress > 0 ? 'bg-blue-500' :
                                  'bg-gray-300'
                                }`}
                                style={{ width: `${module.progress}%` }}
                              ></div>
                            </div>
                            <span className="text-xs text-gray-500 mt-1">{module.progress}% complete</span>
                          </div>
                          <button className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 transition-colors">
                            {module.status === 'completed' ? 'Review' : module.status === 'in-progress' ? 'Continue' : 'Start'}
                            <ArrowRight size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Support & Help */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Support Center</h3>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All Tickets</button>
                  </div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-3">
                    <button className="flex items-center gap-2 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                      <Phone size={16} className="text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">Call Support</span>
                    </button>
                    <button className="flex items-center gap-2 p-3 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors">
                      <Mail size={16} className="text-emerald-600" />
                      <span className="text-sm font-medium text-emerald-800">Email Support</span>
                    </button>
                    <button className="flex items-center gap-2 p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                      <MessageSquare size={16} className="text-purple-600" />
                      <span className="text-sm font-medium text-purple-800">Live Chat</span>
                    </button>
                    <button className="flex items-center gap-2 p-3 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors">
                      <BookOpen size={16} className="text-amber-600" />
                      <span className="text-sm font-medium text-amber-800">Knowledge Base</span>
                    </button>
                  </div>

                  {/* Recent Support Tickets */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Recent Support Tickets</h4>
                    <div className="space-y-3">
                      {[
                        { id: 'TKT-001', title: 'GST Report Generation Issue', status: 'open', priority: 'high', created: '2 hours ago', category: 'finance' },
                        { id: 'TKT-002', title: 'Inventory Sync Problem', status: 'in-progress', priority: 'medium', created: '1 day ago', category: 'inventory' },
                        { id: 'TKT-003', title: 'User Permission Question', status: 'resolved', priority: 'low', created: '3 days ago', category: 'users' },
                        { id: 'TKT-004', title: 'Training Module Access', status: 'open', priority: 'medium', created: '5 hours ago', category: 'training' }
                      ].map((ticket) => (
                        <div key={ticket.id} className="p-3 bg-gray-50/50 rounded-lg hover:bg-gray-100/50 transition-colors">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-medium text-gray-900 text-sm">{ticket.title}</p>
                              <p className="text-xs text-gray-500">#{ticket.id} • {ticket.created}</p>
                            </div>
                            <div className="flex gap-1">
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                ticket.status === 'open' ? 'bg-red-100 text-red-800' :
                                ticket.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                                'bg-green-100 text-green-800'
                              }`}>
                                {ticket.status.replace('-', ' ')}
                              </span>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                ticket.priority === 'high' ? 'bg-red-100 text-red-800' :
                                ticket.priority === 'medium' ? 'bg-amber-100 text-amber-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {ticket.priority}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Knowledge Base Section */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Popular Knowledge Base Articles</h3>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Browse All Articles</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { title: 'How to Set Up GST Configuration', category: 'Finance', views: 1250, rating: 4.8 },
                    { title: 'Managing Inventory Batches and Expiry', category: 'Inventory', views: 980, rating: 4.6 },
                    { title: 'Creating Purchase Orders', category: 'Procurement', views: 875, rating: 4.7 },
                    { title: 'User Role and Permission Setup', category: 'Administration', views: 720, rating: 4.5 },
                    { title: 'Generating Compliance Reports', category: 'Compliance', views: 650, rating: 4.9 },
                    { title: 'Troubleshooting Common Issues', category: 'Support', views: 1100, rating: 4.4 }
                  ].map((article, index) => (
                    <div key={index} className="p-4 bg-gray-50/50 rounded-lg hover:bg-gray-100/50 transition-colors cursor-pointer">
                      <h4 className="font-medium text-gray-900 mb-2">{article.title}</h4>
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">{article.category}</span>
                        <span>{article.views} views</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < Math.floor(article.rating) ? 'text-amber-400' : 'text-gray-300'}>★</span>
                          ))}
                        </div>
                        <span className="text-xs text-gray-500">({article.rating})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Change Management Section */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Change Management & Updates</h3>
                <div className="space-y-4">
                  {[
                    { id: 1, title: 'System Update v2.1.5 Released', description: 'New features for inventory management and improved GST compliance', date: '2025-01-10', type: 'update', status: 'completed' },
                    { id: 2, title: 'New Training Module: Advanced Reporting', description: 'Learn to create custom reports and dashboards', date: '2025-01-08', type: 'training', status: 'available' },
                    { id: 3, title: 'Scheduled Maintenance Window', description: 'System maintenance scheduled for improved performance', date: '2025-01-20', type: 'maintenance', status: 'scheduled' },
                    { id: 4, title: 'Policy Update: Data Retention', description: 'Updated data retention policies for compliance', date: '2025-01-05', type: 'policy', status: 'completed' }
                  ].map((change) => (
                    <div key={change.id} className="flex items-start gap-4 p-4 bg-gray-50/50 rounded-lg">
                      <div className={`w-3 h-3 rounded-full mt-2 ${
                        change.type === 'update' ? 'bg-blue-500' :
                        change.type === 'training' ? 'bg-green-500' :
                        change.type === 'maintenance' ? 'bg-amber-500' :
                        'bg-purple-500'
                      }`} />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{change.title}</h4>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            change.status === 'completed' ? 'bg-green-100 text-green-800' :
                            change.status === 'available' ? 'bg-blue-100 text-blue-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {change.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{change.description}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>{change.date}</span>
                          <span className={`px-2 py-1 rounded-full ${
                            change.type === 'update' ? 'bg-blue-100 text-blue-800' :
                            change.type === 'training' ? 'bg-green-100 text-green-800' :
                            change.type === 'maintenance' ? 'bg-amber-100 text-amber-800' :
                            'bg-purple-100 text-purple-800'
                          }`}>
                            {change.type}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return renderDashboard();
    }
  };

  // Modal components
  const CreateInventoryModal = () => (
    showCreateInventory && (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl p-6 w-full max-w-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Create New Inventory</h3>
            <button
              onClick={() => setShowCreateInventory(false)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <X size={20} />
            </button>
          </div>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Inventory Name</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter inventory name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Enter description"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter location"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => setShowCreateInventory(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Create Inventory
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  );

  const CreateCategoryModal = () => (
    showCreateCategory && (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl p-6 w-full max-w-md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Create New Category</h3>
            <button
              onClick={() => setShowCreateCategory(false)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <X size={20} />
            </button>
          </div>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter category name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Enter description"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Inventory</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="">Select inventory</option>
                {inventories.map((inv) => (
                  <option key={inv.id} value={inv.id}>{inv.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
              <div className="flex gap-2">
                {['blue', 'green', 'purple', 'red', 'amber', 'emerald', 'gray'].map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`w-8 h-8 rounded-full bg-${color}-500 hover:ring-2 hover:ring-${color}-300 transition-all`}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => setShowCreateCategory(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
              >
                Create Category
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/20 sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">
                E
              </div>
              <span className="text-xl font-bold text-gray-900">Uganda</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search..."
                className="w-64 pl-10 pr-4 py-2 bg-gray-100/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            </div>
            
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell size={20} className="text-gray-600" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
            </button>

            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                <p className="text-xs text-gray-500">{currentUser.role}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                {currentUser.avatar}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed lg:relative lg:translate-x-0 z-40 w-80 h-screen bg-white/80 backdrop-blur-sm border-r border-white/20 transition-transform duration-300`}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-8 lg:hidden">
              <h2 className="text-lg font-bold text-gray-900">Navigation</h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="space-y-2">
              {modules.map((module) => (
                <button
                  key={module.id}
                  onClick={() => {
                    setActiveModule(module.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    activeModule === module.id
                      ? 'bg-gradient-to-r from-blue-500 to-emerald-500 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-gray-100/50'
                  }`}
                >
                  <div className={`flex items-center justify-center ${
                    activeModule === module.id ? 'text-white' : 'text-gray-500'
                  }`}>
                    {module.icon}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium">{module.name}</p>
                    <p className={`text-xs ${
                      activeModule === module.id ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {module.description}
                    </p>
                  </div>
                  {module.notifications && (
                    <span className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {module.notifications}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {renderModuleContent()}
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Modals */}
      <CreateInventoryModal />
      <CreateCategoryModal />
    </div>
  );
}

export default App;