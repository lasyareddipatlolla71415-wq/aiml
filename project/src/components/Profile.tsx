import { useState } from 'react';

export function Profile() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : {
      name: '',
      email: '',
      phone: '',
      department: '',
      role: '',
      company: ''
    };
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
    setIsEditing(false);
    alert('Profile saved successfully!');
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">User Profile</h1>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({...profile, name: e.target.value})}
              disabled={!isEditing}
              className="w-full px-3 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({...profile, email: e.target.value})}
              disabled={!isEditing}
              className="w-full px-3 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Phone</label>
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) => setProfile({...profile, phone: e.target.value})}
              disabled={!isEditing}
              className="w-full px-3 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 disabled:opacity-50"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Department</label>
            <select
              value={profile.department}
              onChange={(e) => setProfile({...profile, department: e.target.value})}
              disabled={!isEditing}
              className="w-full px-3 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 disabled:opacity-50"
            >
              <option value="">Select Department</option>
              <option value="fraud-detection">Fraud Detection</option>
              <option value="security">Security</option>
              <option value="compliance">Compliance</option>
              <option value="analytics">Analytics</option>
              <option value="operations">Operations</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Role</label>
            <select
              value={profile.role}
              onChange={(e) => setProfile({...profile, role: e.target.value})}
              disabled={!isEditing}
              className="w-full px-3 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 disabled:opacity-50"
            >
              <option value="">Select Role</option>
              <option value="analyst">Analyst</option>
              <option value="manager">Manager</option>
              <option value="admin">Administrator</option>
              <option value="specialist">Specialist</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Company</label>
            <input
              type="text"
              value={profile.company}
              onChange={(e) => setProfile({...profile, company: e.target.value})}
              disabled={!isEditing}
              className="w-full px-3 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 disabled:opacity-50"
            />
          </div>
        </div>

        {isEditing && (
          <div className="mt-6 flex space-x-4">
            <button
              onClick={handleSave}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg"
            >
              Save Changes
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="bg-slate-600 hover:bg-slate-700 text-white px-6 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}