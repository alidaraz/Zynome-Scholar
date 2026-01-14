import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { IntakeForm } from './components/IntakeForm';
import { ScholarshipTable } from './components/ScholarshipTable';
import { Footer } from './components/Footer';
import { UserProfile, Scholarship } from './types';
import { searchScholarships } from './services/geminiService';

// 📅 EVENT CONFIGURATION
interface EventItem {
  title: string;
  subtitle: string;
  date: string; // YYYY-MM-DD
  displayDate: string;
  time: string;
  link?: string;
}

const EVENTS_DATABASE: EventItem[] = [
    {
        title: "AI for Bio-Research",
        subtitle: "Live Workshop with Founder Zynome Scientific",
        date: "2026-01-16",
        displayDate: "Jan 16",
        time: "9:00 PM PST",
        link: "https://forms.gle/TaPUs57wGFpUVSR38"
    },
    {
        title: "Writing a Winning Statement of Purpose",
        subtitle: "Workshop by Zynome Experts",
        date: "2026-01-24",
        displayDate: "Jan 24",
        time: "10:00 AM EST",
        link: "https://zynome.com/webinar-signup"
    },
    {
        title: "Global Science Grant Fair 2026",
        subtitle: "Virtual Booths Open",
        date: "2026-02-01",
        displayDate: "Feb 01",
        time: "All Day",
        link: "https://education-fair.org"
    },
    {
        title: "Medical Research Internships Q&A",
        subtitle: "Guest Speaker from CERN",
        date: "2026-03-10",
        displayDate: "Mar 10",
        time: "5:00 PM GMT",
        link: "https://google.com"
    },
    {
        title: "PhD Proposal Writing Bootcamp",
        subtitle: "Exclusive for Premium Members",
        date: "2026-04-05",
        displayDate: "Apr 05",
        time: "3:00 PM GMT",
        link: "#"
    },
    {
        title: "Erasmus Mundus Application Tips",
        subtitle: "Alumni Panel Discussion",
        date: "2026-05-20",
        displayDate: "May 20",
        time: "11:00 AM EST",
        link: "#"
    }
];

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [scholarships, setScholarships] = useState<Scholarship[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCookieModal, setShowCookieModal] = useState(true);
  const [showEventsModal, setShowEventsModal] = useState(false);
  const [upcomingEvents, setUpcomingEvents] = useState<EventItem[]>([]);

  // ⚙️ AUTOMATION LOGIC: Filter and sort events on load
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const futureEvents = EVENTS_DATABASE
      .filter(event => event.date >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    setUpcomingEvents(futureEvents);
  }, []);

  const handleSearch = async (userProfile: UserProfile) => {
    setIsLoading(true);
    setError(null);
    setProfile(userProfile);
    setScholarships(null);

    try {
      const results = await searchScholarships(userProfile);
      setScholarships(results);
    } catch (err) {
      setError("System Error: Could not retrieve academic data. Please recalibrate and retry.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen font-inter text-slate-800 flex flex-col">
      
      {/* Cookie Modal */}
      {showCookieModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity">
            <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4 relative animate-fade-in-up">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome to Zynome Scholar! 🎓</h2>
                <p className="text-slate-600 mb-6">Join our community to get the latest scholarship alerts and accept our cookie policy for a better experience.</p>
                
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowCookieModal(false); }}>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                        <input type="email" placeholder="student@example.com" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-900" />
                    </div>
                    <div className="flex items-center gap-2">
                        <input type="checkbox" id="cookies" defaultChecked className="text-indigo-600 rounded focus:ring-indigo-500" />
                        <label htmlFor="cookies" className="text-sm text-slate-600">I accept cookies & terms.</label>
                    </div>
                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                        Sign Up & Continue
                    </button>
                </form>
                <button onClick={() => setShowCookieModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
        </div>
      )}

      {/* Events Modal */}
      {showEventsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity animate-fade-in">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 relative overflow-hidden flex flex-col max-h-[80vh]">
                
                <div className="bg-indigo-600 p-6 flex justify-between items-center shrink-0">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        📅 Full Event Calendar
                    </h2>
                    <button onClick={() => setShowEventsModal(false)} className="text-indigo-100 hover:text-white transition-colors">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>

                <div className="p-6 overflow-y-auto custom-scrollbar space-y-4">
                    {upcomingEvents.length === 0 ? (
                         <div className="text-sm text-slate-500 italic text-center">No upcoming events scheduled.</div>
                    ) : (
                        upcomingEvents.map((event, index) => (
                            <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-indigo-300 transition-colors">
                                <div>
                                    <div className="text-xs font-bold text-indigo-600 uppercase mb-1">
                                        {event.displayDate} • {event.time}
                                    </div>
                                    <h4 className="text-slate-900 font-bold text-lg group-hover:text-indigo-600 transition-colors">
                                        {event.title}
                                    </h4>
                                    <p className="text-sm text-slate-500 mt-1">{event.subtitle}</p>
                                </div>
                                <a 
                                    href={event.link || "#"}
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="bg-white border border-indigo-200 text-indigo-700 text-xs font-bold px-4 py-2 rounded-lg hover:bg-indigo-50 shadow-sm shrink-0 whitespace-nowrap decoration-0 text-center"
                                >
                                    Register Now
                                </a>
                            </div>
                        ))
                    )}
                </div>

                <div className="bg-slate-50 p-4 border-t border-slate-200 text-center shrink-0">
                    <button onClick={() => setShowEventsModal(false)} className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-2 px-6 rounded-lg transition-colors">
                        Close Calendar
                    </button>
                </div>
            </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8 flex-grow w-full">
        
        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
            <Header />

            <IntakeForm onSubmit={handleSearch} isLoading={isLoading} />

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-6 py-4 mb-8 flex items-start gap-3 rounded-r-lg">
                 <span className="font-bold">ERROR:</span> {error}
              </div>
            )}

            {!isLoading && scholarships && profile && (
              <ScholarshipTable scholarships={scholarships} profile={profile} />
            )}
        </main>

        {/* Sidebar */}
        <aside className="w-full lg:w-80 flex-shrink-0 space-y-6">
            
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="bg-indigo-100 text-indigo-600 p-1 rounded-md">📅</span>
                    Upcoming Events
                </h3>
                
                <div className="space-y-4">
                    {upcomingEvents.length === 0 ? (
                        <div className="text-sm text-slate-500 italic text-center py-2">No upcoming events. Check back soon!</div>
                    ) : (
                        upcomingEvents.slice(0, 3).map((event, index) => (
                            <React.Fragment key={index}>
                                <div 
                                    className="group cursor-pointer hover:bg-slate-50 p-2 rounded-lg transition-colors -mx-2"
                                    onClick={() => event.link && window.open(event.link, '_blank')}
                                >
                                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">{event.displayDate} • {event.time}</div>
                                    <h4 className="text-slate-800 font-semibold group-hover:text-indigo-600 transition-colors">{event.title}</h4>
                                    <p className="text-xs text-slate-500 mt-1">{event.subtitle}</p>
                                </div>
                                {index !== upcomingEvents.slice(0, 3).length - 1 && (
                                    <div className="border-t border-slate-100 my-2"></div>
                                )}
                            </React.Fragment>
                        ))
                    )}
                </div>

                <button 
                    onClick={() => setShowEventsModal(true)}
                    className="w-full mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 py-3 rounded-lg border border-transparent hover:border-indigo-100 transition-all"
                >
                    View All Events →
                </button>
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl shadow-lg p-6 text-white text-center">
                <h4 className="font-bold text-lg mb-2">Need Essay Help?</h4>
                <p className="text-indigo-200 text-sm mb-4">Get your Motivation Letter reviewed by Zynome experts.</p>
                <a 
                  href="https://wa.me/message/ID5GXUUKX36CM1" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-block bg-white text-indigo-900 font-bold py-2 px-4 rounded-lg text-sm hover:bg-indigo-50 transition-colors shadow-sm"
                >
                  Get Started
                </a>
            </div>

        </aside>

      </div>
      
      <Footer />
    </div>
  );
};

export default App;