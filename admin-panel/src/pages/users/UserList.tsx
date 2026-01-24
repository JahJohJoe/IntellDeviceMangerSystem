import React from 'react';
import { Plus, Search, MoreVertical, Mail, Phone } from 'lucide-react';

export const UserList: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Team Management</h2>
          <p className="text-slate-500">Manage technicians and administrators.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors">
          <Plus size={20} />
          <span>Add Member</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5].map((i) => (
          <UserCard key={i} index={i} />
        ))}
      </div>
    </div>
  );
};

const UserCard = ({ index }: { index: number }) => (
  <div className="bg-surface p-6 rounded-2xl shadow-soft border border-slate-100 hover:shadow-medium transition-all group relative">
    <button className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
      <MoreVertical size={20} />
    </button>
    
    <div className="flex flex-col items-center text-center mb-6">
      <div className="w-20 h-20 rounded-full bg-slate-100 mb-4 overflow-hidden border-4 border-white shadow-sm">
        <img src={`https://ui-avatars.com/api/?name=User+${index}&background=random`} alt="User" />
      </div>
      <h3 className="text-lg font-bold text-slate-800">Technician User {index}</h3>
      <p className="text-sm text-primary font-medium bg-blue-50 px-3 py-1 rounded-full mt-2">Field Technician</p>
    </div>

    <div className="space-y-3 pt-6 border-t border-slate-100">
      <div className="flex items-center gap-3 text-slate-500 text-sm">
        <Mail size={16} />
        <span>user{index}@techcorp.com</span>
      </div>
      <div className="flex items-center gap-3 text-slate-500 text-sm">
        <Phone size={16} />
        <span>+1 (555) 000-{1000 + index}</span>
      </div>
    </div>
  </div>
);
