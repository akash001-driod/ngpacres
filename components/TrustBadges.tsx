
import React from 'react';
import { ShieldCheck, FileCheck, Landmark, Users } from 'lucide-react';

const TrustBadges: React.FC = () => {
  const badges = [
    { icon: <ShieldCheck className="text-orange-600" />, label: "NATP Approved" },
    { icon: <FileCheck className="text-orange-600" />, label: "Clear Documents" },
    { icon: <Landmark className="text-orange-600" />, label: "Bank Loan Facilitation" },
    { icon: <Users className="text-orange-600" />, label: "500+ Happy Investors" }
  ];

  return (
    <div className="bg-slate-50 border-y border-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-6 overflow-x-auto">
        <div className="flex justify-between items-center gap-8 min-w-max md:min-w-0">
          {badges.map((badge, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-full shadow-sm border border-slate-100">
                {badge.icon}
              </div>
              <span className="font-bold text-slate-700 text-sm md:text-base uppercase tracking-tight">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBadges;
