import React from 'react';
import { Scholarship, UserProfile } from '../types';

interface ScholarshipTableProps {
  scholarships: Scholarship[];
  profile: UserProfile;
}

export const ScholarshipTable: React.FC<ScholarshipTableProps> = ({ scholarships, profile }) => {
  if (scholarships.length === 0) {
    return (
      <div className="text-center p-8 bg-white rounded-2xl border border-red-200 shadow-sm animate-fade-in">
        <span className="text-4xl">😕</span>
        <h3 className="text-xl font-bold text-slate-800 mt-2 mb-2">No Viable Matches Found</h3>
        <p className="text-slate-500 max-w-md mx-auto">
          Zynome Scholar could not find opportunities matching your strict criteria. Try widening your search (e.g., change destination or fee preference).
        </p>
      </div>
    );
  }

  const handleDownload = () => {
    const headers = ["Rank", "Scholarship", "Country", "Deadline", "English Req", "Fee", "URL"];
    const rows = scholarships.map(s => [
      `"${s.rank}"`,
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.country.replace(/"/g, '""')}"`,
      `"${s.deadline}"`,
      `"${s.englishRequirement.replace(/"/g, '""')}"`,
      `"${s.applicationFee.replace(/"/g, '""')}"`,
      `"${s.url}"`
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `zynome_scholar_${profile.target}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderDeadlineBadge = (days: number | null, date: string) => {
     if (days === null) return <span className="text-slate-500">{date}</span>;
     
     if (days <= 30) {
         return (
            <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 px-2.5 py-1 rounded-full text-xs font-semibold border border-red-100">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> {date}
            </span>
         );
     }
     if (days <= 60) {
        return (
            <span className="inline-flex items-center gap-1.5 bg-yellow-50 text-yellow-700 px-2.5 py-1 rounded-full text-xs font-semibold border border-yellow-100">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span> {date}
            </span>
        );
     }
     return (
        <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 px-2.5 py-1 rounded-full text-xs font-semibold border border-green-100">
             {date}
        </span>
     );
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center bg-indigo-50 gap-4">
          <h3 className="font-bold text-indigo-900">Top {scholarships.length} Matched Scholarships</h3>
          <button 
            onClick={handleDownload}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 border border-indigo-200 bg-white px-3 py-1 rounded-md shadow-sm transition-colors hover:shadow-md"
          >
            Download CSV 📥
          </button>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="p-4 font-bold border-b border-slate-200 w-16">Rank</th>
                <th className="p-4 font-bold border-b border-slate-200">Scholarship / University</th>
                <th className="p-4 font-bold border-b border-slate-200">Deadline</th>
                <th className="p-4 font-bold border-b border-slate-200">English Req</th>
                <th className="p-4 font-bold border-b border-slate-200">Fee</th>
                <th className="p-4 font-bold border-b border-slate-200">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm text-slate-700 divide-y divide-slate-100">
              {scholarships.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-bold text-slate-400">
                    {String(item.rank).padStart(2, '0')}
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-slate-900">{item.name}</div>
                    <div className="text-xs text-slate-500">📍 {item.country} • {item.university}</div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    {renderDeadlineBadge(item.daysRemaining, item.deadline)}
                  </td>
                  <td className="p-4 text-slate-600">
                    {item.englishRequirement}
                  </td>
                  <td className="p-4 font-medium">
                     <span className={item.applicationFee.toLowerCase().includes('free') ? "text-green-600 font-bold" : "text-slate-600"}>
                       {item.applicationFee}
                     </span>
                  </td>
                  <td className="p-4">
                    <a 
                      href={item.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors inline-block"
                    >
                      Apply Here ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100 flex items-start gap-3">
        <span className="text-xl">💡</span>
        <div>
          <h4 className="font-bold text-indigo-900 text-sm">Zynome Scientific Recommendation:</h4>
          <p className="text-sm text-indigo-800 mt-1">
            Opportunities marked with <span className="text-red-600 font-bold">Red Badges</span> are closing very soon. We recommend preparing your documents for <strong>Rank 01</strong> immediately.
          </p>
        </div>
      </div>
    </div>
  );
};