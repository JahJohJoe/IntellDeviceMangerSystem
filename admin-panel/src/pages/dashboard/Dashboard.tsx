import React from 'react';
import { Users, Cpu, AlertTriangle, Activity } from 'lucide-react';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Dashboard</h2>
        <p className="text-slate-500">Welcome back, here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Devices" 
          value="12" 
          icon={<Cpu className="text-primary" />} 
          trend="+2.5%" 
        />
        <StatCard 
          title="Active Alerts" 
          value="2" 
          icon={<AlertTriangle className="text-error" />} 
          trend="+1" 
          trendColor="text-error"
        />
        <StatCard 
          title="Technicians" 
          value="5" 
          icon={<Users className="text-success" />} 
          trend="Stable" 
        />
        <StatCard 
          title="System Health" 
          value="98%" 
          icon={<Activity className="text-warning" />} 
          trend="-1%" 
          trendColor="text-warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface p-6 rounded-2xl shadow-soft border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <Activity size={18} />
                </div>
                <div>
                  <p className="font-medium text-slate-800">Maintenance Completed</p>
                  <p className="text-sm text-slate-500">Device #1234 • 2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface p-6 rounded-2xl shadow-soft border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">System Status</h3>
          <div className="flex items-center justify-center h-48 text-slate-400">
            Chart Placeholder
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend, trendColor = "text-success" }: any) => (
  <div className="bg-surface p-6 rounded-2xl shadow-soft border border-slate-100 hover:shadow-medium transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-slate-50 rounded-xl">
        {icon}
      </div>
      <span className={`text-sm font-medium ${trendColor}`}>{trend}</span>
    </div>
    <h3 className="text-3xl font-bold text-slate-800 mb-1">{value}</h3>
    <p className="text-slate-500 text-sm">{title}</p>
  </div>
);
