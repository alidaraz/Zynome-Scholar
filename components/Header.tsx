import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="mb-10 text-center lg:text-left animate-fade-in-up">
      <div className="inline-block">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 to-purple-600 tracking-tight mb-2">
          Zynome Scholar
        </h1>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest border-t border-slate-200 pt-2 mt-1">
          powered by Zynome Scientific X Life Sciences Enterprises
        </p>
      </div>
      <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
        The world's most advanced <strong>Scholarship & Internship Search Engine</strong>. 
        Precision matching for scientific funding, grants, and global academic opportunities.
      </p>
    </header>
  );
};