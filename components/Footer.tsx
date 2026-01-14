import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                {/* Left Column: Zynome Scientific */}
                <div className="flex flex-col items-center md:items-start gap-4">
                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-bold text-indigo-700">Zynome Scientific</h3>
                        <p className="text-xs text-slate-500">Precision Academic Intelligence.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <a href="https://wa.me/message/ID5GXUUKX36CM1" target="_blank" rel="noopener noreferrer" className="group transition-transform hover:-translate-y-1">
                            <svg className="w-5 h-5 text-slate-400 group-hover:text-green-500 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm2.233-2.233L4.254 11.83c1.324-1.466 3.257-2.43 5.468-2.43 4.121 0 7.467 3.346 7.467 7.467 0 2.211-.964 4.144-2.43 5.468L9.4 17.75l-7.11 3.984zM12 2.18c-5.41 0-9.818 4.408-9.818 9.818 0 2.128.69 4.11 1.866 5.722L2.65 21.35l3.766-1.322a9.774 9.774 0 0 0 5.584 1.752h.001c5.41 0 9.818-4.408 9.818-9.818 0-2.623-1.023-5.087-2.877-6.941C17.087 3.203 14.623 2.18 12 2.18z"/></svg>
                        </a>
                        <a href="https://www.linkedin.com/company/zynome-scientific" target="_blank" rel="noopener noreferrer" className="group transition-transform hover:-translate-y-1">
                            <svg className="w-5 h-5 text-slate-400 group-hover:text-blue-700 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                        </a>
                        <a href="https://youtube.com/@alidarazz?si=ykixg1yBtUu0nIEw" target="_blank" rel="noopener noreferrer" className="group transition-transform hover:-translate-y-1">
                            <svg className="w-6 h-6 text-slate-400 group-hover:text-red-600 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer" className="group transition-transform hover:-translate-y-1">
                            <svg className="w-5 h-5 text-slate-400 group-hover:text-slate-900 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer" className="group transition-transform hover:-translate-y-1">
                            <svg className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                        </a>
                    </div>
                </div>

                {/* Right Column: Life Sciences Enterprizes */}
                <div className="flex flex-col items-center md:items-end gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-12">
                    <div className="text-center md:text-right">
                        <h3 className="text-lg font-bold text-green-700">Life Sciences Enterprizes</h3>
                        <p className="text-xs text-slate-500">Innovation in Biotechnology.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <a href="#" target="_blank" rel="noopener noreferrer" className="group transition-transform hover:-translate-y-1">
                            <svg className="w-5 h-5 text-slate-400 group-hover:text-green-500 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm2.233-2.233L4.254 11.83c1.324-1.466 3.257-2.43 5.468-2.43 4.121 0 7.467 3.346 7.467 7.467 0 2.211-.964 4.144-2.43 5.468L9.4 17.75l-7.11 3.984zM12 2.18c-5.41 0-9.818 4.408-9.818 9.818 0 2.128.69 4.11 1.866 5.722L2.65 21.35l3.766-1.322a9.774 9.774 0 0 0 5.584 1.752h.001c5.41 0 9.818-4.408 9.818-9.818 0-2.623-1.023-5.087-2.877-6.941C17.087 3.203 14.623 2.18 12 2.18z"/></svg>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer" className="group transition-transform hover:-translate-y-1">
                            <svg className="w-5 h-5 text-slate-400 group-hover:text-blue-700 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer" className="group transition-transform hover:-translate-y-1">
                            <svg className="w-6 h-6 text-slate-400 group-hover:text-red-600 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer" className="group transition-transform hover:-translate-y-1">
                            <svg className="w-5 h-5 text-slate-400 group-hover:text-slate-900 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer" className="group transition-transform hover:-translate-y-1">
                            <svg className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                        </a>
                    </div>
                </div>

            </div>
        </div>
    </footer>
  );
};