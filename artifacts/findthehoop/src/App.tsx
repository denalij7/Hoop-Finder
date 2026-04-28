import { useState, useMemo, useEffect, useRef } from 'react';
import { Search, MapPin, Calendar, Users, Trophy, ChevronRight, Filter, X, DollarSign, Phone, Mail, Upload, Bell, MessageCircle, LogOut, Menu, Play, Edit2, Camera, Star, Send, User, Briefcase, Check, Heart, Trash2, Bookmark, Plus, HelpCircle, Target, Eye, Sparkles, ChevronDown } from 'lucide-react';
import { Logo, LogoDark } from './Logo';
import { US_STATES, POSITIONS, BBALL_IMAGES, HERO_IMAGE, FALLBACK_IMAGE, OPPORTUNITIES as SEED_OPPS, SEED_REVIEWS, SEED_MESSAGES, MOCK_USERS, FAQ, AUTO_REPLIES } from './data';
import type { Opportunity, Review, Message, MockUser } from './data';

type AssistantCoach = { id: string; name: string; email: string; phone: string };
type GameEntry = { id: string; date: string; opponent: string; location: string };
type PracticeEntry = { id: string; day: string; time: string; location: string };
type RosterPlayer = { id: string; name: string; jersey: string; position: string; contact: string };

type PlayerForm = {
  name: string; email: string; phone: string; state: string; city: string;
  position: string; height: string; weight: string; age: string; school: string;
};
type CoachForm = {
  name: string; email: string; phone: string; state: string; city: string;
  team: string; experience: string; bio: string;
};
type DirectorForm = {
  name: string; email: string; phone: string; state: string; city: string;
  organization: string; experience: string; bio: string;
};
type PlayerStats = {
  pointsPerGame: string; assistsPerGame: string; reboundsPerGame: string;
  stealsPerGame: string; blocksPerGame: string; fieldGoalPercent: string;
  threePointPercent: string; freeThrowPercent: string; topg: string;
};

type Tab = 'home' | 'find' | 'vision' | 'support' | 'register' | 'dashboard' | 'messages' | 'add-program';

const EMPTY_STATS: PlayerStats = {
  pointsPerGame: '', assistsPerGame: '', reboundsPerGame: '',
  stealsPerGame: '', blocksPerGame: '', fieldGoalPercent: '',
  threePointPercent: '', freeThrowPercent: '', topg: '',
};

const STAT_LABELS: Record<keyof PlayerStats, string> = {
  pointsPerGame: 'PTS / G', assistsPerGame: 'AST / G', reboundsPerGame: 'REB / G',
  stealsPerGame: 'STL / G', blocksPerGame: 'BLK / G', fieldGoalPercent: 'FG %',
  threePointPercent: '3PT %', freeThrowPercent: 'FT %', topg: 'TO / G',
};

export default function App() {
  const [activeTab, setActiveTabRaw] = useState<Tab>('home');
  const [previousTab, setPreviousTab] = useState<Tab>('home');
  const setActiveTab = (t: Tab) => {
    setActiveTabRaw((prev) => { if (prev !== t) setPreviousTab(prev); return t; });
  };
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedDate, setSelectedDate] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [selectedAge, setSelectedAge] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState<'camps' | 'tournament' | 'team'>('camps');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCamp, setSelectedCamp] = useState<Opportunity | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [registerRole, setRegisterRole] = useState<'player' | 'coach' | 'director'>('player');
  const [playerForm, setPlayerForm] = useState<PlayerForm>({ name: '', email: '', phone: '', state: '', city: '', position: '', height: '', weight: '', age: '', school: '' });
  const [coachForm, setCoachForm] = useState<CoachForm>({ name: '', email: '', phone: '', state: '', city: '', team: '', experience: '', bio: '' });
  const [directorForm, setDirectorForm] = useState<DirectorForm>({ name: '', email: '', phone: '', state: '', city: '', organization: '', experience: '', bio: '' });

  const [playerProfile, setPlayerProfile] = useState<PlayerForm | null>(null);
  const [coachProfile, setCoachProfile] = useState<CoachForm | null>(null);
  const [directorProfile, setDirectorProfile] = useState<DirectorForm | null>(null);
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingStats, setEditingStats] = useState(false);
  const [profileDraft, setProfileDraft] = useState<PlayerForm | null>(null);
  const [coachDraft, setCoachDraft] = useState<CoachForm | null>(null);
  const [directorDraft, setDirectorDraft] = useState<DirectorForm | null>(null);

  const [playerFilm, setPlayerFilm] = useState<string[]>([]);
  const [playerStats, setPlayerStats] = useState<PlayerStats>(EMPTY_STATS);
  const [statsDraft, setStatsDraft] = useState<PlayerStats>(EMPTY_STATS);

  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [userPrograms, setUserPrograms] = useState<Opportunity[]>([]);
  const [reviews, setReviews] = useState<Review[]>(SEED_REVIEWS);
  const [messages, setMessages] = useState<Message[]>(SEED_MESSAGES);

  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 'n1', title: 'Welcome to FindTheHoop', body: 'Your profile is ready. Start exploring camps and tournaments.', date: 'Just now', read: false },
    { id: 'n2', title: 'New camp matches your profile', body: 'King James Elite Skills Academy is open for registration.', date: '2h ago', read: false },
    { id: 'n3', title: 'Tournament alert', body: 'National Summer Showcase registration closes soon.', date: '1d ago', read: true },
  ]);

  const [openThreadId, setOpenThreadId] = useState<string | null>(null);
  const [composing, setComposing] = useState(false);
  const [composeRecipient, setComposeRecipient] = useState<MockUser | null>(null);
  const [composeQuery, setComposeQuery] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');
  const [replyText, setReplyText] = useState('');

  // Coach team state
  const [assistantCoaches, setAssistantCoaches] = useState<AssistantCoach[]>([
    { id: 'a1', name: 'Coach Travis Reed', email: 'travis@team.com', phone: '555-100-2001' },
  ]);
  const [teamLocation, setTeamLocation] = useState('Memorial Recreation Center, 1200 Court St');
  const [upcomingGames, setUpcomingGames] = useState<GameEntry[]>([
    { id: 'g1', date: 'May 18, 7:00 PM', opponent: 'Carolina Catalysts 16U', location: 'Home — Memorial Rec Center' },
    { id: 'g2', date: 'May 25, 6:30 PM', opponent: 'Lone Star Selects', location: 'Away — Riverside Gym' },
  ]);
  const [practiceSchedule, setPracticeSchedule] = useState<PracticeEntry[]>([
    { id: 'pr1', day: 'Tuesday', time: '6:30–8:30 PM', location: 'Memorial Rec Center, Court 2' },
    { id: 'pr2', day: 'Thursday', time: '6:30–8:30 PM', location: 'Memorial Rec Center, Court 2' },
    { id: 'pr3', day: 'Saturday', time: '9:00–11:00 AM', location: 'Memorial Rec Center, Court 1' },
  ]);
  const [roster, setRoster] = useState<RosterPlayer[]>([
    { id: 'rp1', name: 'Tyrese Walker', jersey: '3', position: 'PG', contact: '555-100-3001' },
    { id: 'rp2', name: 'Marcus Bell', jersey: '11', position: 'SG', contact: 'marcus@team.com' },
    { id: 'rp3', name: 'Jalen Brooks', jersey: '21', position: 'SF', contact: '555-100-3003' },
    { id: 'rp4', name: 'Devin Carter', jersey: '32', position: 'PF', contact: 'devin@team.com' },
    { id: 'rp5', name: 'Anthony Reed', jersey: '44', position: 'C', contact: '555-100-3005' },
  ]);

  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRole, setNewReviewRole] = useState<'Player' | 'Parent' | 'Coach'>('Player');

  const [supportName, setSupportName] = useState('');
  const [supportEmail, setSupportEmail] = useState('');
  const [supportMsg, setSupportMsg] = useState('');
  const [supportSent, setSupportSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [newProgram, setNewProgram] = useState<Partial<Opportunity>>({ category: 'camps', level: 'Intermediate', ageRanges: [] });
  const [newProgramImage, setNewProgramImage] = useState<string | null>(null);
  const [programAdded, setProgramAdded] = useState(false);

  const allPrograms = useMemo(() => [...userPrograms, ...SEED_OPPS], [userPrograms]);

  const programReviews = (id: number) => reviews.filter(r => r.programId === id);

  const filteredOpportunities = useMemo(() => {
    return allPrograms.filter(opp => {
      const matchesSearch = opp.name.toLowerCase().includes(searchQuery.toLowerCase()) || opp.organization.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesState = selectedState === 'all' || opp.state === selectedState;
      const matchesCity = selectedCity === 'all' || opp.city === selectedCity;
      const matchesAge = selectedAge === 'all' || opp.ageRanges.includes(selectedAge);
      const matchesCategory = opp.category === selectedCategory;
      let matchesDate = true;
      if (selectedDate === 'june') matchesDate = opp.startDate.includes('June');
      if (selectedDate === 'july') matchesDate = opp.startDate.includes('July');
      if (selectedDate === 'august') matchesDate = opp.startDate.includes('August');
      let matchesPrice = true;
      const price = parseInt(opp.price.replace(/[^0-9]/g, ''));
      if (selectedPrice === '0-200') matchesPrice = price < 200;
      if (selectedPrice === '200-500') matchesPrice = price >= 200 && price < 500;
      if (selectedPrice === '500+') matchesPrice = price >= 500;
      return matchesSearch && matchesState && matchesCity && matchesAge && matchesDate && matchesPrice && matchesCategory;
    }).sort((a, b) => b.rating - a.rating);
  }, [allPrograms, searchQuery, selectedState, selectedCity, selectedAge, selectedDate, selectedPrice, selectedCategory]);

  const isLoggedIn = !!playerProfile || !!coachProfile || !!directorProfile;
  const currentRole: 'player' | 'coach' | 'director' | null = playerProfile ? 'player' : coachProfile ? 'coach' : directorProfile ? 'director' : null;
  const currentName = playerProfile?.name || coachProfile?.name || directorProfile?.name || '';
  const unreadNotifications = notifications.filter(n => !n.read).length;
  const unreadMessages = messages.filter(m => !m.read).length;

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (registerRole === 'player') { setPlayerProfile(playerForm); setCoachProfile(null); setDirectorProfile(null); }
    else if (registerRole === 'coach') { setCoachProfile(coachForm); setPlayerProfile(null); setDirectorProfile(null); }
    else { setDirectorProfile(directorForm); setPlayerProfile(null); setCoachProfile(null); }
    setActiveTab('dashboard');
  };

  const handleProfilePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => { if (ev.target?.result) setProfilePicture(ev.target.result as string); };
      reader.readAsDataURL(file);
    }
  };

  const startEditProfile = () => {
    if (playerProfile) setProfileDraft({ ...playerProfile });
    if (coachProfile) setCoachDraft({ ...coachProfile });
    if (directorProfile) setDirectorDraft({ ...directorProfile });
    setEditingProfile(true);
  };
  const saveProfile = () => {
    if (playerProfile && profileDraft) setPlayerProfile(profileDraft);
    if (coachProfile && coachDraft) setCoachProfile(coachDraft);
    if (directorProfile && directorDraft) setDirectorProfile(directorDraft);
    setEditingProfile(false);
  };
  const startEditStats = () => { setStatsDraft({ ...playerStats }); setEditingStats(true); };
  const saveStats = () => { setPlayerStats(statsDraft); setEditingStats(false); };

  const toggleSaved = (id: number) => setSavedIds(savedIds.includes(id) ? savedIds.filter(x => x !== id) : [...savedIds, id]);

  const submitReview = () => {
    if (!selectedCamp || !newReviewText.trim()) return;
    const author = currentName || 'Anonymous';
    const review: Review = {
      id: `r${Date.now()}`, programId: selectedCamp.id, author,
      authorRole: newReviewRole, rating: newReviewRating,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      text: newReviewText.trim(),
    };
    setReviews([review, ...reviews]);
    setNewReviewText(''); setNewReviewRating(5);
  };

  // Auto-reply scheduler — picks a random stock reply from the other party
  const scheduleAutoReply = (threadId: string, otherUserId: string, otherName: string) => {
    setTimeout(() => {
      const body = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      const reply: Message = {
        id: `m${Date.now()}-r`,
        threadId,
        fromUserId: otherUserId, fromName: otherName,
        toUserId: 'me', toName: 'You',
        subject: '', body,
        date: 'Just now', read: true, liked: false,
      };
      setMessages((prev) => [...prev, reply]);
    }, 1400 + Math.random() * 800);
  };

  const sendReply = () => {
    if (!openThreadId || !replyText.trim()) return;
    const thread = messages.filter(m => m.threadId === openThreadId);
    if (thread.length === 0) return;
    // Determine the other party from existing thread messages
    const lastFromOther = [...thread].reverse().find(m => m.fromUserId !== 'me');
    const lastToOther = [...thread].reverse().find(m => m.toUserId !== 'me');
    const otherUserId = lastFromOther?.fromUserId || lastToOther?.toUserId || 'unknown';
    const otherName = lastFromOther?.fromName || lastToOther?.toName || 'User';
    const subject = thread[0].subject || '';
    const myMsg: Message = {
      id: `m${Date.now()}`,
      threadId: openThreadId,
      fromUserId: 'me', fromName: currentName || 'You',
      toUserId: otherUserId, toName: otherName,
      subject, body: replyText.trim(),
      date: 'Just now', read: true, liked: false,
    };
    setMessages([...messages, myMsg]);
    setReplyText('');
    scheduleAutoReply(openThreadId, otherUserId, otherName);
  };
  const deleteThread = (threadId: string) => {
    setMessages(messages.filter(m => m.threadId !== threadId));
    if (openThreadId === threadId) setOpenThreadId(null);
  };
  const toggleLikeMessage = (id: string) => setMessages(messages.map(m => m.id === id ? { ...m, liked: !m.liked } : m));
  const markThreadRead = (threadId: string) => setMessages(messages.map(m => m.threadId === threadId ? { ...m, read: true } : m));

  const sendNewMessage = () => {
    if (!composeRecipient || !composeBody.trim() || !composeSubject.trim()) return;
    const threadId = `t${Date.now()}`;
    const msg: Message = {
      id: `m${Date.now()}`,
      threadId,
      fromUserId: 'me', fromName: currentName || 'You',
      toUserId: composeRecipient.id, toName: composeRecipient.name,
      subject: composeSubject.trim(), body: composeBody.trim(),
      date: 'Just now', read: true, liked: false,
    };
    setMessages([...messages, msg]);
    const otherId = composeRecipient.id;
    const otherName = composeRecipient.name;
    setComposing(false); setComposeRecipient(null); setComposeQuery(''); setComposeSubject(''); setComposeBody('');
    setOpenThreadId(threadId);
    scheduleAutoReply(threadId, otherId, otherName);
  };

  const submitProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directorProfile) return;
    const id = Date.now();
    const opp: Opportunity = {
      id,
      name: newProgram.name || 'Untitled Program',
      organization: directorProfile.organization,
      instructor: directorProfile.name,
      contactNumber: directorProfile.phone,
      contactEmail: directorProfile.email,
      campDetails: newProgram.description || '',
      state: newProgram.state || '',
      city: newProgram.city || '',
      startDate: newProgram.startDate || '',
      endDate: newProgram.endDate || '',
      duration: newProgram.duration || '1 week',
      price: newProgram.price || '$0',
      level: (newProgram.level as Opportunity['level']) || 'Intermediate',
      ageRanges: newProgram.ageRanges || [],
      description: newProgram.description || '',
      rating: 0, reviews: 0,
      category: (newProgram.category as Opportunity['category']) || 'camps',
      image: newProgramImage || BBALL_IMAGES[id % BBALL_IMAGES.length],
    };
    setUserPrograms([opp, ...userPrograms]);
    setNewProgram({ category: 'camps', level: 'Intermediate', ageRanges: [] });
    setNewProgramImage(null);
    setProgramAdded(true);
    setTimeout(() => setProgramAdded(false), 3000);
  };

  const submitSupport = (e: React.FormEvent) => {
    e.preventDefault();
    setSupportSent(true);
    setSupportName(''); setSupportEmail(''); setSupportMsg('');
    setTimeout(() => setSupportSent(false), 4000);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCamp(null); setShowNotifications(false); setOpenThreadId(null);
        setComposing(false); setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen bg-[#fafaf7] font-sans text-[#2a0a14]">
      {/* NAV */}
      <nav className="bg-[#2a0a14] border-b border-black/20 sticky top-0 z-40 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <button onClick={() => { setActiveTab('home'); setSelectedCamp(null); }} className="flex items-center" aria-label="Home">
                <Logo size={32} />
              </button>

              <div className="hidden lg:flex items-center gap-1">
                <NavLink active={activeTab === 'home'} onClick={() => setActiveTab('home')}>Home</NavLink>
                <NavLink active={activeTab === 'find'} onClick={() => setActiveTab('find')}>Find</NavLink>
                <NavLink active={activeTab === 'vision'} onClick={() => setActiveTab('vision')}>Our Vision</NavLink>
                <NavLink active={activeTab === 'support'} onClick={() => setActiveTab('support')}>Support</NavLink>
                {isLoggedIn && <NavLink active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')}>Dashboard</NavLink>}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isLoggedIn ? (
                <>
                  <div className="relative">
                    <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 hover:bg-white/10 rounded-lg transition" aria-label="Notifications">
                      <Bell className="w-5 h-5" />
                      {unreadNotifications > 0 && <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 bg-orange-500 text-[10px] font-bold rounded-full flex items-center justify-center">{unreadNotifications}</span>}
                    </button>
                    {showNotifications && (
                      <div className="absolute right-0 top-full mt-2 w-[360px] max-w-[calc(100vw-2rem)] bg-white text-gray-900 shadow-2xl rounded-xl border border-gray-200 z-50 overflow-hidden">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
                          <h3 className="font-bold text-base">Notifications</h3>
                          <div className="flex items-center gap-2">
                            {unreadNotifications > 0 && <button onClick={() => setNotifications(notifications.map(n => ({ ...n, read: true })))} className="text-xs text-orange-600 font-semibold hover:underline">Mark all read</button>}
                            <button onClick={() => setShowNotifications(false)} className="p-1 hover:bg-gray-200 rounded"><X className="w-4 h-4" /></button>
                          </div>
                        </div>
                        <div className="max-h-96 overflow-y-auto">
                          {notifications.length === 0 ? (
                            <div className="p-8 text-center"><Bell className="w-10 h-10 text-gray-300 mx-auto mb-3" /><p className="text-gray-500 text-sm">No notifications yet</p></div>
                          ) : notifications.map(n => (
                            <div key={n.id} className={`p-4 border-b border-gray-100 hover:bg-gray-50 ${!n.read ? 'bg-orange-50/40' : ''}`}>
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <h4 className="text-sm font-bold">{n.title}</h4>
                                {!n.read && <span className="w-2 h-2 bg-orange-500 rounded-full mt-1 flex-shrink-0"></span>}
                              </div>
                              <p className="text-sm text-gray-600 mb-1">{n.body}</p>
                              <p className="text-xs text-gray-400">{n.date}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <button onClick={() => { setActiveTab('messages'); setShowNotifications(false); }} className="relative p-2 hover:bg-white/10 rounded-lg transition" aria-label="Messages">
                    <MessageCircle className="w-5 h-5" />
                    {unreadMessages > 0 && <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 bg-orange-500 text-[10px] font-bold rounded-full flex items-center justify-center">{unreadMessages}</span>}
                  </button>

                  <button onClick={() => setActiveTab('dashboard')} className="hidden sm:flex items-center gap-2 ml-2 pl-3 border-l border-white/10 hover:bg-white/5 -mx-2 px-3 py-1.5 rounded-lg transition" aria-label="Open dashboard">
                    {profilePicture ? <img src={profilePicture} alt="me" className="w-8 h-8 rounded-full object-cover ring-2 ring-orange-500/40" /> : <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-xs font-bold ring-2 ring-orange-500/40">{currentName.charAt(0).toUpperCase() || '?'}</div>}
                    <div className="hidden md:flex flex-col leading-tight">
                      <span className="text-sm font-bold">{currentName.split(' ')[0]}</span>
                      <span className="text-[10px] uppercase tracking-wide text-orange-300">{currentRole}</span>
                    </div>
                  </button>
                </>
              ) : (
                <button onClick={() => setActiveTab('register')} className="hidden sm:inline-flex items-center px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold uppercase tracking-wide rounded-lg transition shadow-lg shadow-orange-500/30">Sign Up</button>
              )}

              <button className="lg:hidden p-2 hover:bg-white/10 rounded-lg" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 space-y-1 border-t border-white/10 pt-2">
              {(['home', 'find', 'vision', 'support'] as Tab[]).map(t => (
                <button key={t} onClick={() => { setActiveTab(t); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm font-bold uppercase text-gray-200 hover:bg-white/10 rounded">{t === 'vision' ? 'Our Vision' : t}</button>
              ))}
              {!isLoggedIn && <button onClick={() => { setActiveTab('register'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm font-bold uppercase text-orange-300 hover:bg-white/10 rounded">Sign Up</button>}
              {isLoggedIn && <button onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm font-bold uppercase text-gray-200 hover:bg-white/10 rounded">Dashboard</button>}
            </div>
          )}
        </div>
      </nav>

      {/* HOME */}
      {activeTab === 'home' && (
        <Home setActiveTab={setActiveTab} searchQuery={searchQuery} setSearchQuery={setSearchQuery} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} programs={allPrograms} onSelect={(p) => setSelectedCamp(p)} savedIds={savedIds} toggleSaved={toggleSaved} selectedState={selectedState} setSelectedState={setSelectedState} selectedAge={selectedAge} setSelectedAge={setSelectedAge} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
      )}

      {/* FIND */}
      {activeTab === 'find' && (
        <FindPage
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          selectedState={selectedState} setSelectedState={setSelectedState}
          selectedCity={selectedCity} setSelectedCity={setSelectedCity}
          selectedDate={selectedDate} setSelectedDate={setSelectedDate}
          selectedPrice={selectedPrice} setSelectedPrice={setSelectedPrice}
          selectedAge={selectedAge} setSelectedAge={setSelectedAge}
          selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
          showFilters={showFilters} setShowFilters={setShowFilters}
          filteredOpportunities={filteredOpportunities}
          onSelect={(p: Opportunity) => setSelectedCamp(p)}
          savedIds={savedIds} toggleSaved={toggleSaved}
        />
      )}

      {/* VISION */}
      {activeTab === 'vision' && <VisionPage setActiveTab={setActiveTab} />}

      {/* SUPPORT */}
      {activeTab === 'support' && (
        <SupportPage openFaq={openFaq} setOpenFaq={setOpenFaq} supportName={supportName} setSupportName={setSupportName} supportEmail={supportEmail} setSupportEmail={setSupportEmail} supportMsg={supportMsg} setSupportMsg={setSupportMsg} supportSent={supportSent} submitSupport={submitSupport} />
      )}

      {/* REGISTER */}
      {activeTab === 'register' && !isLoggedIn && (
        <RegisterPage registerRole={registerRole} setRegisterRole={setRegisterRole} playerForm={playerForm} setPlayerForm={setPlayerForm} coachForm={coachForm} setCoachForm={setCoachForm} directorForm={directorForm} setDirectorForm={setDirectorForm} handleRegister={handleRegister} />
      )}

      {/* DASHBOARD */}
      {activeTab === 'dashboard' && isLoggedIn && (
        <DashboardPage
          currentRole={currentRole!} currentName={currentName} profilePicture={profilePicture}
          handleProfilePictureUpload={handleProfilePictureUpload} resetProfilePicture={() => setProfilePicture(null)}
          playerProfile={playerProfile} coachProfile={coachProfile} directorProfile={directorProfile}
          editingProfile={editingProfile} startEditProfile={startEditProfile} saveProfile={saveProfile} cancelEditProfile={() => { setEditingProfile(false); setProfileDraft(null); setCoachDraft(null); setDirectorDraft(null); }}
          profileDraft={profileDraft} setProfileDraft={setProfileDraft}
          coachDraft={coachDraft} setCoachDraft={setCoachDraft}
          directorDraft={directorDraft} setDirectorDraft={setDirectorDraft}
          playerStats={playerStats} editingStats={editingStats} startEditStats={startEditStats} saveStats={saveStats} cancelEditStats={() => { setEditingStats(false); setStatsDraft(playerStats); }} statsDraft={statsDraft} setStatsDraft={setStatsDraft}
          playerFilm={playerFilm} setPlayerFilm={setPlayerFilm}
          savedIds={savedIds} toggleSaved={toggleSaved} allPrograms={allPrograms}
          userPrograms={userPrograms} onAddProgram={() => setActiveTab('add-program')}
          onSelectProgram={(p: Opportunity) => setSelectedCamp(p)}
          onMessages={() => setActiveTab('messages')}
          unreadMessages={unreadMessages}
          onLogout={() => { setPlayerProfile(null); setCoachProfile(null); setDirectorProfile(null); setProfilePicture(null); setActiveTab('home'); }}
          onMessagePlayer={(p: MockUser) => { setComposeRecipient(p); setComposing(true); setActiveTab('messages'); }}
          assistantCoaches={assistantCoaches} setAssistantCoaches={setAssistantCoaches}
          teamLocation={teamLocation} setTeamLocation={setTeamLocation}
          upcomingGames={upcomingGames} setUpcomingGames={setUpcomingGames}
          practiceSchedule={practiceSchedule} setPracticeSchedule={setPracticeSchedule}
          roster={roster} setRoster={setRoster}
        />
      )}

      {/* MESSAGES */}
      {activeTab === 'messages' && isLoggedIn && (
        <MessageCenter
          messages={messages}
          openThreadId={openThreadId}
          setOpenThreadId={(tid: string | null) => { setOpenThreadId(tid); if (tid) markThreadRead(tid); }}
          onLike={toggleLikeMessage} onDelete={deleteThread}
          replyText={replyText} setReplyText={setReplyText} sendReply={sendReply}
          composing={composing} setComposing={setComposing}
          composeRecipient={composeRecipient} setComposeRecipient={setComposeRecipient}
          composeQuery={composeQuery} setComposeQuery={setComposeQuery}
          composeSubject={composeSubject} setComposeSubject={setComposeSubject}
          composeBody={composeBody} setComposeBody={setComposeBody}
          sendNewMessage={sendNewMessage}
          onBack={() => setActiveTab(previousTab && previousTab !== 'messages' ? previousTab : 'dashboard')}
          previousTab={previousTab}
        />
      )}

      {/* ADD PROGRAM (director) */}
      {activeTab === 'add-program' && directorProfile && (
        <AddProgramPage
          newProgram={newProgram} setNewProgram={setNewProgram}
          newProgramImage={newProgramImage} setNewProgramImage={setNewProgramImage}
          submitProgram={submitProgram} programAdded={programAdded}
          onBack={() => setActiveTab('dashboard')}
        />
      )}

      {/* MODAL */}
      {selectedCamp && (
        <ProgramModal
          program={selectedCamp} onClose={() => setSelectedCamp(null)}
          reviews={programReviews(selectedCamp.id)}
          newReviewRating={newReviewRating} setNewReviewRating={setNewReviewRating}
          newReviewText={newReviewText} setNewReviewText={setNewReviewText}
          newReviewRole={newReviewRole} setNewReviewRole={setNewReviewRole}
          submitReview={submitReview}
          isSaved={savedIds.includes(selectedCamp.id)} toggleSaved={() => toggleSaved(selectedCamp.id)}
          onRegister={() => { setSelectedCamp(null); if (!isLoggedIn) setActiveTab('register'); }}
        />
      )}

      {/* FOOTER */}
      <footer className="bg-[#1a0610] text-white py-12 mt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 mb-8">
            <div className="sm:col-span-2">
              <Logo size={36} />
              <p className="text-gray-300 text-sm leading-relaxed mt-4 max-w-md">Where players, coaches, and directors connect — finding camps, tournaments, and teams across all 50 states.</p>
              <p className="text-orange-400 font-bold uppercase tracking-widest text-xs mt-3">Attack The Summer</p>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4 uppercase tracking-wider text-white">Explore</h4>
              <ul className="space-y-2.5 text-sm">
                <li><button onClick={() => setActiveTab('home')} className="text-gray-300 hover:text-orange-400 transition">Home</button></li>
                <li><button onClick={() => setActiveTab('find')} className="text-gray-300 hover:text-orange-400 transition">Find Programs</button></li>
                <li><button onClick={() => setActiveTab('vision')} className="text-gray-300 hover:text-orange-400 transition">Our Vision</button></li>
                <li><button onClick={() => setActiveTab('support')} className="text-gray-300 hover:text-orange-400 transition">Support</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4 uppercase tracking-wider text-white">Contact</h4>
              <div className="space-y-3 text-sm">
                <a href="tel:1-800-HOOPS-88" className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition"><Phone className="w-4 h-4" /> 1-800-HOOPS-88</a>
                <a href="mailto:support@findthehoop.com" className="flex items-center gap-2 text-gray-300 hover:text-orange-400 transition"><Mail className="w-4 h-4" /> support@findthehoop.com</a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 text-center text-gray-400 text-sm">
            <p>© 2026 FindTheHoop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============================== HOME ============================== */
function Home({ setActiveTab, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, programs, onSelect, savedIds, toggleSaved, selectedState, setSelectedState, selectedAge, setSelectedAge, selectedDate, setSelectedDate }: { setActiveTab: (t: Tab) => void; searchQuery: string; setSearchQuery: (s: string) => void; selectedCategory: 'camps' | 'tournament' | 'team'; setSelectedCategory: (c: 'camps' | 'tournament' | 'team') => void; programs: Opportunity[]; onSelect: (p: Opportunity) => void; savedIds: number[]; toggleSaved: (id: number) => void; selectedState: string; setSelectedState: (v: string) => void; selectedAge: string; setSelectedAge: (v: string) => void; selectedDate: string; setSelectedDate: (v: string) => void }) {
  const ageOptions = ['all', '6-8', '8-10', '10-12', '12-14', '14-16', '16-18'];
  const dateOptions = [{ id: 'all', label: 'Any Month' }, { id: 'june', label: 'June' }, { id: 'july', label: 'July' }, { id: 'august', label: 'August' }];
  const stateOptions = [{ id: 'all', label: 'Any State' }, ...US_STATES.map(s => ({ id: s.code, label: s.name }))];

  return (
    <>
      <div className="relative bg-[#2a0a14] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ImgWithFallback src={HERO_IMAGE} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2a0a14]/80 via-[#2a0a14]/70 to-[#2a0a14]"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#2a0a14] via-transparent to-[#2a0a14]/60"></div>
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-12 sm:pb-16">
          {/* Logo + eyebrow */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="mb-6">
              <Logo size={72} />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-orange-500/20 text-orange-300 text-xs font-bold uppercase tracking-widest rounded-full border border-orange-500/30 mb-5"><Sparkles className="w-3.5 h-3.5" /> The #1 Basketball Program Finder</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] mb-4 tracking-tight">Find Your Next<br/><span className="text-orange-500">Basketball Program.</span></h1>
            <p className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed">Vetted camps, tournaments &amp; teams across all 50 states — for players, coaches, and directors.</p>
          </div>

          {/* ── DOMINANT SEARCH BLOCK ── */}
          <div className="bg-white rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
            {/* Keyword row */}
            <div className="flex items-center gap-0 border-b border-gray-100">
              <div className="flex-1 flex items-center gap-3 px-5 py-4">
                <Search className="w-5 h-5 text-orange-500 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search by camp name, city, or keyword…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') setActiveTab('find'); }}
                  className="flex-1 text-gray-900 placeholder-gray-400 text-base bg-transparent focus:outline-none"
                />
                {searchQuery && <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600"><X className="w-4 h-4" /></button>}
              </div>
              <button
                onClick={() => setActiveTab('find')}
                className="hidden sm:flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-black uppercase tracking-wide text-sm transition m-1.5 rounded-xl shadow-lg shadow-orange-500/30 whitespace-nowrap"
              >
                <Search className="w-4 h-4" /> Search
              </button>
            </div>
            {/* Filter row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-y sm:divide-y-0 divide-gray-100">
              {/* Type */}
              <div className="px-4 py-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Type</p>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as 'camps' | 'tournament' | 'team')}
                  className="w-full text-sm font-bold text-gray-800 bg-transparent focus:outline-none cursor-pointer appearance-none"
                >
                  <option value="camps">Camps</option>
                  <option value="tournament">Tournaments</option>
                  <option value="team">Teams</option>
                </select>
              </div>
              {/* State */}
              <div className="px-4 py-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Location</p>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full text-sm font-bold text-gray-800 bg-transparent focus:outline-none cursor-pointer appearance-none"
                >
                  {stateOptions.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </div>
              {/* Age */}
              <div className="px-4 py-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Age Group</p>
                <select
                  value={selectedAge}
                  onChange={(e) => setSelectedAge(e.target.value)}
                  className="w-full text-sm font-bold text-gray-800 bg-transparent focus:outline-none cursor-pointer appearance-none"
                >
                  {ageOptions.map(a => <option key={a} value={a}>{a === 'all' ? 'All Ages' : `${a} yrs`}</option>)}
                </select>
              </div>
              {/* Date */}
              <div className="px-4 py-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">When</p>
                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full text-sm font-bold text-gray-800 bg-transparent focus:outline-none cursor-pointer appearance-none"
                >
                  {dateOptions.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </div>
            </div>
            {/* Mobile search button */}
            <div className="sm:hidden border-t border-gray-100 p-3">
              <button onClick={() => setActiveTab('find')} className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-black uppercase tracking-wide text-sm rounded-xl transition">Search Programs</button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-10 max-w-md mx-auto">
            <Stat value="3,200+" label="Programs" />
            <Stat value="50" label="States" />
            <Stat value="20K+" label="Athletes" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black mb-2 tracking-tight">Featured Programs</h2>
            <p className="text-gray-600">Top-rated camps, tournaments, and teams across the country</p>
          </div>
          <button onClick={() => setActiveTab('find')} className="text-sm font-bold text-orange-600 hover:text-orange-700 uppercase tracking-wide flex items-center gap-1">View all <ChevronRight className="w-4 h-4" /></button>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {(['camps', 'tournament', 'team'] as const).map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wide whitespace-nowrap transition ${selectedCategory === cat ? 'bg-[#2a0a14] text-white shadow-lg' : 'bg-white text-gray-700 border border-gray-200 hover:border-orange-400'}`}>
              {cat === 'tournament' ? 'Tournaments' : cat === 'team' ? 'Teams' : 'Camps'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.filter(p => p.category === selectedCategory).slice(0, 6).map(p => (
            <ProgramCard key={p.id} program={p} onClick={() => onSelect(p)} isSaved={savedIds.includes(p.id)} onToggleSave={() => toggleSaved(p.id)} />
          ))}
        </div>
      </div>

      <div className="bg-white py-16 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black mb-3 tracking-tight">Why Coaches &amp; Families Choose FindTheHoop</h2>
            <p className="text-gray-500 max-w-xl mx-auto">We're not just a list of links. Here's what sets us apart.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon={<Trophy className="w-7 h-7 text-white" />}
              title="Vetted by Former College Coaches"
              body="Every listed program is reviewed by coaches who've recruited at the D1, D2, and D3 level — not scraped from the internet. If it's on FindTheHoop, it's legit."
            />
            <FeatureCard
              icon={<Bell className="w-7 h-7 text-white" />}
              title="Live Roster Availability"
              body="See open spots updated weekly. No more calling six camps to find out who still has space — availability is shown right on the listing."
            />
            <FeatureCard
              icon={<MessageCircle className="w-7 h-7 text-white" />}
              title="Message Directors Directly"
              body="Skip the generic contact form. Send a message, get a real reply from the person actually running the camp — before you commit a dollar."
            />
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { stat: '94%', detail: 'of listed programs respond to inquiries within 48 hours' },
              { stat: '4.7★', detail: 'average program rating across 20,000+ verified parent reviews' },
              { stat: 'Free', detail: 'to search, save, and contact programs — always' },
            ].map(({ stat, detail }) => (
              <div key={stat} className="flex items-start gap-4 p-5 bg-orange-50 border border-orange-100 rounded-2xl">
                <span className="text-2xl font-black text-orange-500 flex-shrink-0">{stat}</span>
                <p className="text-sm text-gray-700 leading-snug">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── EMAIL CAPTURE / LIST YOUR PROGRAM ── */}
      <div className="bg-gradient-to-br from-[#2a0a14] via-[#4a1825] to-[#2a0a14] py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,107,26,0.12),transparent_50%)]"></div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Email capture */}
            <div>
              <p className="text-orange-400 font-bold uppercase tracking-[0.2em] text-xs mb-3 flex items-center gap-2"><Bell className="w-3.5 h-3.5" /> Camp Alerts</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-3 tracking-tight">Get notified when spots open.</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">Tell us your state and age group once — we'll email you when new programs register or a waitlist opens up. No spam, unsubscribe any time.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input type="email" placeholder="your@email.com" className="flex-1 px-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition" />
                <button className="px-6 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-black uppercase tracking-wide rounded-xl transition shadow-lg shadow-orange-500/30 whitespace-nowrap">Get Alerts</button>
              </div>
              <p className="text-gray-500 text-xs mt-3">Joined by 12,000+ parents and players already.</p>
            </div>
            {/* List your program */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-orange-500/30"><Briefcase className="w-6 h-6 text-white" /></div>
              <h3 className="text-2xl font-black text-white mb-2 tracking-tight">Run a Program?</h3>
              <p className="text-gray-300 text-sm mb-5 leading-relaxed">List your camp, tournament, or team for free. Reach thousands of families actively searching right now — and manage inquiries in one place.</p>
              <button onClick={() => setActiveTab('register')} className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#2a0a14] font-black uppercase tracking-wide rounded-xl hover:bg-orange-50 transition text-sm">List Your Program <ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ============================== FIND ============================== */
function FindPage(props: any) {
  const { searchQuery, setSearchQuery, selectedState, setSelectedState, selectedCity, setSelectedCity, selectedDate, setSelectedDate, selectedPrice, setSelectedPrice, selectedAge, setSelectedAge, selectedCategory, setSelectedCategory, showFilters, setShowFilters, filteredOpportunities, onSelect, savedIds, toggleSaved } = props;
  const stateOptions = [{ id: 'all', label: 'All States' }, ...US_STATES.map(s => ({ id: s.code, label: s.name }))];
  const stateObj = US_STATES.find(s => s.code === selectedState);
  const cityOptions = [{ id: 'all', label: 'All Cities' }, ...(stateObj ? stateObj.cities.map(c => ({ id: c, label: c })) : [])];
  const ageOptions = [{ id: 'all', label: 'All Ages' }, { id: '6-8', label: '6-8 yrs' }, { id: '8-10', label: '8-10 yrs' }, { id: '10-12', label: '10-12 yrs' }, { id: '12-14', label: '12-14 yrs' }, { id: '14-16', label: '14-16 yrs' }, { id: '16-18', label: '16-18 yrs' }];
  const dateOptions = [{ id: 'all', label: 'All Months' }, { id: 'june', label: 'June' }, { id: 'july', label: 'July' }, { id: 'august', label: 'August' }];
  const priceOptions = [{ id: 'all', label: 'All Prices' }, { id: '0-200', label: 'Under $200' }, { id: '200-500', label: '$200-$500' }, { id: '500+', label: '$500+' }];
  return (
    <>
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex gap-3 mb-5 flex-col sm:flex-row">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Search programs..." value={searchQuery} onChange={(e: any) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition" />
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className="px-5 py-3 bg-[#2a0a14] text-white text-sm font-bold uppercase tracking-wide rounded-xl hover:bg-[#4a1825] transition flex items-center gap-2 whitespace-nowrap"><Filter className="w-4 h-4" /> Filters</button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {(['camps', 'tournament', 'team'] as const).map(cat => (
              <button key={cat} onClick={() => { setSelectedCategory(cat); setSelectedCity('all'); }} className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide whitespace-nowrap transition ${selectedCategory === cat ? 'bg-orange-500 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                {cat === 'tournament' ? 'Tournaments' : cat === 'team' ? 'Teams' : 'Camps'}
              </button>
            ))}
          </div>
        </div>
        {showFilters && (
          <div className="border-t border-gray-200 bg-gray-50 px-4 sm:px-6 lg:px-8 py-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <FilterSelect label="State" value={selectedState} onChange={(v: string) => { setSelectedState(v); setSelectedCity('all'); }} options={stateOptions} />
              <FilterSelect label="City" value={selectedCity} onChange={setSelectedCity} options={cityOptions} />
              <FilterSelect label="Age" value={selectedAge} onChange={setSelectedAge} options={ageOptions} />
              <FilterSelect label="Month" value={selectedDate} onChange={setSelectedDate} options={dateOptions} />
              <FilterSelect label="Price" value={selectedPrice} onChange={setSelectedPrice} options={priceOptions} />
            </div>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-2xl font-black mb-1 tracking-tight">{filteredOpportunities.length} Programs</h2>
        <p className="text-gray-600 mb-8">{searchQuery ? `Results for "${searchQuery}"` : `Showing ${selectedCategory} in all locations`}</p>
        {filteredOpportunities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOpportunities.map((p: Opportunity) => <ProgramCard key={p.id} program={p} onClick={() => onSelect(p)} isSaved={savedIds.includes(p.id)} onToggleSave={() => toggleSaved(p.id)} />)}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No Programs Found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </>
  );
}

/* ============================== VISION ============================== */
function VisionPage({ setActiveTab }: { setActiveTab: (t: Tab) => void }) {
  return (
    <div className="bg-white">
      <div className="bg-gradient-to-br from-[#2a0a14] via-[#4a1825] to-[#2a0a14] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,107,26,0.2),transparent_55%)]"></div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-orange-500/15 text-orange-300 text-xs font-bold uppercase tracking-widest rounded-full border border-orange-500/30 mb-6"><Eye className="w-3.5 h-3.5" /> Our Vision</div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-6">Attack The Summer.</h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">FindTheHoop is built on a simple belief: every player, coach, and director deserves a chance to chase the game they love — and the experiences, exposure, and memories that come with it.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <VisionCard icon={<Trophy className="w-7 h-7 text-white" />} title="For Players" subtitle="Get the reps. Get the looks. Get the memories." points={['Find camps that match your level and goals', 'Build a profile coaches can actually find', 'Upload film, track stats, build your story', 'Make friends and rivals from across the country']} />
          <VisionCard icon={<Briefcase className="w-7 h-7 text-white" />} title="For Coaches" subtitle="Build the roster. Build the program." points={['Discover players who fit your system', 'Recruit through direct messaging', 'Showcase your team to families nationwide', 'Connect with elite events and tournaments']} />
          <VisionCard icon={<Users className="w-7 h-7 text-white" />} title="For Directors" subtitle="Fill the gym. Grow the brand." points={['List your camp, tournament, or league', 'Reach families in every state', 'Manage registrations through one inbox', 'Get reviews that build long-term credibility']} />
        </div>

        <div className="mt-16 bg-[#2a0a14] rounded-2xl p-8 sm:p-12 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,107,26,0.25),transparent_50%)]"></div>
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-black mb-4 tracking-tight">One Platform. One Summer. One Goal.</h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">Whether you are chasing a college look, building a championship roster, or running the next great tournament — FindTheHoop is where it starts.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={() => setActiveTab('register')} className="px-7 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wide rounded-xl shadow-lg shadow-orange-500/30 transition">Sign Up</button>
              <button onClick={() => setActiveTab('find')} className="px-7 py-3 bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-wide rounded-xl border border-white/20 transition">Browse Programs</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VisionCard({ icon, title, subtitle, points }: { icon: React.ReactNode; title: string; subtitle: string; points: string[] }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all">
      <div className="w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center mb-5 shadow-lg shadow-orange-500/30">{icon}</div>
      <h3 className="text-xl font-black mb-1 tracking-tight">{title}</h3>
      <p className="text-sm text-orange-600 font-bold mb-5 uppercase tracking-wide">{subtitle}</p>
      <ul className="space-y-2.5">
        {points.map((p, i) => <li key={i} className="flex items-start gap-2 text-gray-700 text-sm"><Check className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" /> {p}</li>)}
      </ul>
    </div>
  );
}

/* ============================== SUPPORT ============================== */
function SupportPage(props: any) {
  const { openFaq, setOpenFaq, supportName, setSupportName, supportEmail, setSupportEmail, supportMsg, setSupportMsg, supportSent, submitSupport } = props;
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-widest rounded-full mb-4"><HelpCircle className="w-3.5 h-3.5" /> Support Center</div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-3">How can we help?</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Browse common questions or send us a message — our team usually responds within 24 hours.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-3">
          <h2 className="text-xl font-black mb-4 tracking-tight">Frequently Asked</h2>
          {FAQ.map((item, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === idx ? null : idx)} className="w-full flex items-center justify-between text-left p-4 hover:bg-gray-50 transition">
                <span className="font-bold text-sm">{item.q}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && <div className="px-4 pb-4 text-gray-700 text-sm leading-relaxed border-t border-gray-100 pt-3">{item.a}</div>}
            </div>
          ))}
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sticky top-20">
            <h2 className="text-xl font-black mb-4 tracking-tight">Send a Message</h2>
            {supportSent ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3"><Check className="w-6 h-6 text-green-600" /></div>
                <p className="font-bold mb-1">Message Sent</p>
                <p className="text-sm text-gray-600">We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={submitSupport} className="space-y-4">
                <Input label="Your Name" required value={supportName} onChange={setSupportName} placeholder="Jane Smith" />
                <Input label="Email" type="email" required value={supportEmail} onChange={setSupportEmail} placeholder="you@example.com" />
                <div>
                  <label className="block text-sm font-bold mb-2">Message</label>
                  <textarea required value={supportMsg} onChange={(e) => setSupportMsg(e.target.value)} rows={5} className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition" placeholder="How can we help?" />
                </div>
                <button type="submit" className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wide rounded-xl transition shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"><Send className="w-4 h-4" /> Send Message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== REGISTER ============================== */
function RegisterPage(props: any) {
  const { registerRole, setRegisterRole, playerForm, setPlayerForm, coachForm, setCoachForm, directorForm, setDirectorForm, handleRegister } = props;
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <h2 className="text-3xl font-black mb-2 tracking-tight">Create Your Account</h2>
        <p className="text-gray-600 mb-6">Join FindTheHoop and Attack The Summer.</p>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-8">
          <RoleTile active={registerRole === 'player'} onClick={() => setRegisterRole('player')} icon={<User className="w-5 h-5" />} title="Player" desc="Find programs" />
          <RoleTile active={registerRole === 'coach'} onClick={() => setRegisterRole('coach')} icon={<Briefcase className="w-5 h-5" />} title="Coach" desc="Recruit players" />
          <RoleTile active={registerRole === 'director'} onClick={() => setRegisterRole('director')} icon={<Trophy className="w-5 h-5" />} title="Director" desc="List your events" />
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          {registerRole === 'player' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Full Name *" required value={playerForm.name} onChange={(v) => setPlayerForm({ ...playerForm, name: v })} placeholder="John Smith" />
              <Input label="Email *" type="email" required value={playerForm.email} onChange={(v) => setPlayerForm({ ...playerForm, email: v })} placeholder="john@example.com" />
              <Input label="Phone *" type="tel" required value={playerForm.phone} onChange={(v) => setPlayerForm({ ...playerForm, phone: v })} placeholder="555-123-4567" />
              <StateCityPicker state={playerForm.state} city={playerForm.city} onState={(s) => setPlayerForm({ ...playerForm, state: s, city: '' })} onCity={(c) => setPlayerForm({ ...playerForm, city: c })} />
              <Select label="Position *" required value={playerForm.position} onChange={(v) => setPlayerForm({ ...playerForm, position: v })} options={[{ id: '', label: 'Select Position' }, ...POSITIONS.map(p => ({ id: p, label: p }))]} />
              <Input label="Age *" type="number" required value={playerForm.age} onChange={(v) => setPlayerForm({ ...playerForm, age: v })} placeholder="14" />
              <Input label="Height (in) *" type="number" required value={playerForm.height} onChange={(v) => setPlayerForm({ ...playerForm, height: v })} placeholder="70" />
              <Input label="Weight (lbs) *" type="number" required value={playerForm.weight} onChange={(v) => setPlayerForm({ ...playerForm, weight: v })} placeholder="180" />
              <div className="sm:col-span-2"><Input label="School" value={playerForm.school} onChange={(v) => setPlayerForm({ ...playerForm, school: v })} placeholder="High School Name" /></div>
            </div>
          )}
          {registerRole === 'coach' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Full Name *" required value={coachForm.name} onChange={(v) => setCoachForm({ ...coachForm, name: v })} placeholder="Coach John Smith" />
              <Input label="Email *" type="email" required value={coachForm.email} onChange={(v) => setCoachForm({ ...coachForm, email: v })} placeholder="coach@team.com" />
              <Input label="Phone *" type="tel" required value={coachForm.phone} onChange={(v) => setCoachForm({ ...coachForm, phone: v })} placeholder="555-123-4567" />
              <StateCityPicker state={coachForm.state} city={coachForm.city} onState={(s) => setCoachForm({ ...coachForm, state: s, city: '' })} onCity={(c) => setCoachForm({ ...coachForm, city: c })} />
              <Input label="Team / Organization *" required value={coachForm.team} onChange={(v) => setCoachForm({ ...coachForm, team: v })} placeholder="Carolina Catalysts" />
              <Input label="Years Coaching *" type="number" required value={coachForm.experience} onChange={(v) => setCoachForm({ ...coachForm, experience: v })} placeholder="10" />
              <div className="sm:col-span-2">
                <label className="block text-sm font-bold mb-2">Coaching Bio</label>
                <textarea value={coachForm.bio} onChange={(e) => setCoachForm({ ...coachForm, bio: e.target.value })} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition" placeholder="Tell us about your background, philosophy, and accomplishments." />
              </div>
            </div>
          )}
          {registerRole === 'director' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Full Name *" required value={directorForm.name} onChange={(v) => setDirectorForm({ ...directorForm, name: v })} placeholder="Director Name" />
              <Input label="Email *" type="email" required value={directorForm.email} onChange={(v) => setDirectorForm({ ...directorForm, email: v })} placeholder="director@org.com" />
              <Input label="Phone *" type="tel" required value={directorForm.phone} onChange={(v) => setDirectorForm({ ...directorForm, phone: v })} placeholder="555-123-4567" />
              <StateCityPicker state={directorForm.state} city={directorForm.city} onState={(s) => setDirectorForm({ ...directorForm, state: s, city: '' })} onCity={(c) => setDirectorForm({ ...directorForm, city: c })} />
              <Input label="Organization *" required value={directorForm.organization} onChange={(v) => setDirectorForm({ ...directorForm, organization: v })} placeholder="Hoops Tournaments LLC" />
              <Input label="Years Running Events *" type="number" required value={directorForm.experience} onChange={(v) => setDirectorForm({ ...directorForm, experience: v })} placeholder="5" />
              <div className="sm:col-span-2">
                <label className="block text-sm font-bold mb-2">About Your Programs</label>
                <textarea value={directorForm.bio} onChange={(e) => setDirectorForm({ ...directorForm, bio: e.target.value })} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition" placeholder="What kinds of camps or tournaments do you run?" />
              </div>
            </div>
          )}
          <button type="submit" className="w-full py-4 px-6 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wide rounded-xl transition shadow-lg shadow-orange-500/30">Create Account</button>
        </form>
      </div>
    </div>
  );
}

/* ============================== DASHBOARD ============================== */
function DashboardPage(props: any) {
  const {
    currentRole, currentName, profilePicture, handleProfilePictureUpload, resetProfilePicture,
    playerProfile, coachProfile, directorProfile,
    editingProfile, startEditProfile, saveProfile, cancelEditProfile,
    profileDraft, setProfileDraft, coachDraft, setCoachDraft, directorDraft, setDirectorDraft,
    playerStats, editingStats, startEditStats, saveStats, cancelEditStats, statsDraft, setStatsDraft,
    playerFilm, setPlayerFilm,
    savedIds, toggleSaved, allPrograms, userPrograms, onAddProgram,
    onSelectProgram, onMessages, unreadMessages, onLogout, onMessagePlayer,
    assistantCoaches, setAssistantCoaches,
    teamLocation, setTeamLocation,
    upcomingGames, setUpcomingGames,
    practiceSchedule, setPracticeSchedule,
    roster, setRoster,
  } = props;
  const [section, setSection] = useState<'overview' | 'saved' | 'find-players' | 'my-programs' | 'team'>('overview');
  const subtitle = currentRole === 'player' ? `${playerProfile.position} • ${playerProfile.age} yrs` : currentRole === 'coach' ? `${coachProfile.team}` : `${directorProfile.organization}`;
  const savedPrograms = allPrograms.filter((p: Opportunity) => savedIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 sticky top-20">
            <div className="relative w-24 h-24 mx-auto mb-4">
              {profilePicture ? <img src={profilePicture} alt="profile" className="w-24 h-24 rounded-full object-cover ring-4 ring-orange-500/20" /> : <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-3xl font-black text-white ring-4 ring-orange-500/20">{currentName.charAt(0).toUpperCase()}</div>}
              <label className="absolute bottom-0 right-0 w-8 h-8 bg-[#2a0a14] hover:bg-[#4a1825] rounded-full flex items-center justify-center cursor-pointer border-2 border-white shadow"><Camera className="w-4 h-4 text-white" /><input type="file" accept="image/*" onChange={handleProfilePictureUpload} className="hidden" /></label>
            </div>
            <h3 className="text-lg font-black text-center mb-1 tracking-tight">{currentName}</h3>
            <p className="text-xs text-gray-600 text-center mb-1 uppercase tracking-wide font-bold text-orange-600">{currentRole}</p>
            <p className="text-sm text-gray-600 text-center mb-3">{subtitle}</p>
            {profilePicture && <button onClick={resetProfilePicture} className="block mx-auto text-xs text-gray-500 hover:text-orange-600 underline mb-4">Reset to default</button>}

            <div className="space-y-1 border-t border-gray-200 pt-4">
              <DashLink active={section === 'overview'} onClick={() => setSection('overview')} icon={<User className="w-4 h-4" />} label="Profile" />
              <DashLink active={section === 'saved'} onClick={() => setSection('saved')} icon={<Bookmark className="w-4 h-4" />} label="Saved" badge={savedIds.length} />
              {currentRole === 'coach' && <DashLink active={section === 'team'} onClick={() => setSection('team')} icon={<Users className="w-4 h-4" />} label="My Team" />}
              {currentRole === 'coach' && <DashLink active={section === 'find-players'} onClick={() => setSection('find-players')} icon={<Search className="w-4 h-4" />} label="Find Players" />}
              {currentRole === 'director' && <DashLink active={section === 'my-programs'} onClick={() => setSection('my-programs')} icon={<Trophy className="w-4 h-4" />} label="My Programs" badge={userPrograms.length} />}
              <button onClick={onMessages} className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition">
                <span className="flex items-center gap-2"><MessageCircle className="w-4 h-4" /> Messages</span>
                {unreadMessages > 0 && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">{unreadMessages}</span>}
              </button>
            </div>

            <div className="border-t border-gray-200 pt-3 mt-3">
              <button onClick={onLogout} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition"><LogOut className="w-4 h-4" /> Logout</button>
            </div>
          </div>
        </div>

        <div className="md:col-span-3 space-y-6">
          {section === 'overview' && (
            <>
              {/* PROFILE CARD */}
              <Card title={currentRole === 'player' ? 'Player Profile' : currentRole === 'coach' ? 'Coach Profile' : 'Director Profile'} action={!editingProfile ? <button onClick={startEditProfile} className="flex items-center gap-1 px-3 py-1.5 text-sm font-bold text-orange-600 hover:bg-orange-50 rounded-lg transition"><Edit2 className="w-4 h-4" /> Edit</button> : <div className="flex gap-2"><button onClick={cancelEditProfile} className="px-3 py-1.5 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button><button onClick={saveProfile} className="flex items-center gap-1 px-3 py-1.5 text-sm font-bold bg-orange-500 hover:bg-orange-600 text-white rounded-lg"><Check className="w-4 h-4" /> Save</button></div>}>
                {currentRole === 'player' && playerProfile && !editingProfile && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <ProfileField label="Position" value={playerProfile.position} />
                    <ProfileField label="Height" value={`${playerProfile.height}"`} />
                    <ProfileField label="Weight" value={`${playerProfile.weight} lbs`} />
                    <ProfileField label="Age" value={playerProfile.age} />
                    <ProfileField label="Email" value={playerProfile.email} />
                    <ProfileField label="Phone" value={playerProfile.phone} />
                    <ProfileField label="Location" value={`${playerProfile.city}, ${playerProfile.state}`} />
                    <ProfileField label="School" value={playerProfile.school || '—'} />
                  </div>
                )}
                {currentRole === 'player' && editingProfile && profileDraft && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Name" value={profileDraft.name} onChange={(v) => setProfileDraft({ ...profileDraft, name: v })} />
                    <Input label="Email" value={profileDraft.email} onChange={(v) => setProfileDraft({ ...profileDraft, email: v })} />
                    <Input label="Phone" value={profileDraft.phone} onChange={(v) => setProfileDraft({ ...profileDraft, phone: v })} />
                    <StateCityPicker state={profileDraft.state} city={profileDraft.city} onState={(s) => setProfileDraft({ ...profileDraft, state: s, city: '' })} onCity={(c) => setProfileDraft({ ...profileDraft, city: c })} />
                    <Select label="Position" value={profileDraft.position} onChange={(v) => setProfileDraft({ ...profileDraft, position: v })} options={POSITIONS.map(p => ({ id: p, label: p }))} />
                    <Input label="Age" type="number" value={profileDraft.age} onChange={(v) => setProfileDraft({ ...profileDraft, age: v })} />
                    <Input label="Height (in)" type="number" value={profileDraft.height} onChange={(v) => setProfileDraft({ ...profileDraft, height: v })} />
                    <Input label="Weight (lbs)" type="number" value={profileDraft.weight} onChange={(v) => setProfileDraft({ ...profileDraft, weight: v })} />
                    <div className="sm:col-span-2"><Input label="School" value={profileDraft.school} onChange={(v) => setProfileDraft({ ...profileDraft, school: v })} /></div>
                  </div>
                )}
                {currentRole === 'coach' && coachProfile && !editingProfile && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <ProfileField label="Team" value={coachProfile.team} />
                    <ProfileField label="Experience" value={`${coachProfile.experience} yrs`} />
                    <ProfileField label="Location" value={`${coachProfile.city}, ${coachProfile.state}`} />
                    <ProfileField label="Email" value={coachProfile.email} />
                    <ProfileField label="Phone" value={coachProfile.phone} />
                    <div className="col-span-2 sm:col-span-3"><ProfileField label="Bio" value={coachProfile.bio || '—'} /></div>
                  </div>
                )}
                {currentRole === 'coach' && editingProfile && coachDraft && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Name" value={coachDraft.name} onChange={(v) => setCoachDraft({ ...coachDraft, name: v })} />
                    <Input label="Email" value={coachDraft.email} onChange={(v) => setCoachDraft({ ...coachDraft, email: v })} />
                    <Input label="Phone" value={coachDraft.phone} onChange={(v) => setCoachDraft({ ...coachDraft, phone: v })} />
                    <StateCityPicker state={coachDraft.state} city={coachDraft.city} onState={(s) => setCoachDraft({ ...coachDraft, state: s, city: '' })} onCity={(c) => setCoachDraft({ ...coachDraft, city: c })} />
                    <Input label="Team" value={coachDraft.team} onChange={(v) => setCoachDraft({ ...coachDraft, team: v })} />
                    <Input label="Years" type="number" value={coachDraft.experience} onChange={(v) => setCoachDraft({ ...coachDraft, experience: v })} />
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-bold mb-2">Bio</label>
                      <textarea value={coachDraft.bio} onChange={(e) => setCoachDraft({ ...coachDraft, bio: e.target.value })} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500" />
                    </div>
                  </div>
                )}
                {currentRole === 'director' && directorProfile && !editingProfile && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <ProfileField label="Organization" value={directorProfile.organization} />
                    <ProfileField label="Experience" value={`${directorProfile.experience} yrs`} />
                    <ProfileField label="Location" value={`${directorProfile.city}, ${directorProfile.state}`} />
                    <ProfileField label="Email" value={directorProfile.email} />
                    <ProfileField label="Phone" value={directorProfile.phone} />
                    <div className="col-span-2 sm:col-span-3"><ProfileField label="About" value={directorProfile.bio || '—'} /></div>
                  </div>
                )}
                {currentRole === 'director' && editingProfile && directorDraft && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Name" value={directorDraft.name} onChange={(v) => setDirectorDraft({ ...directorDraft, name: v })} />
                    <Input label="Email" value={directorDraft.email} onChange={(v) => setDirectorDraft({ ...directorDraft, email: v })} />
                    <Input label="Phone" value={directorDraft.phone} onChange={(v) => setDirectorDraft({ ...directorDraft, phone: v })} />
                    <StateCityPicker state={directorDraft.state} city={directorDraft.city} onState={(s) => setDirectorDraft({ ...directorDraft, state: s, city: '' })} onCity={(c) => setDirectorDraft({ ...directorDraft, city: c })} />
                    <Input label="Organization" value={directorDraft.organization} onChange={(v) => setDirectorDraft({ ...directorDraft, organization: v })} />
                    <Input label="Years" type="number" value={directorDraft.experience} onChange={(v) => setDirectorDraft({ ...directorDraft, experience: v })} />
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-bold mb-2">About</label>
                      <textarea value={directorDraft.bio} onChange={(e) => setDirectorDraft({ ...directorDraft, bio: e.target.value })} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500" />
                    </div>
                  </div>
                )}
              </Card>

              {/* STATS - players only */}
              {currentRole === 'player' && (
                <Card title="Player Stats" action={!editingStats ? <button onClick={startEditStats} className="flex items-center gap-1 px-3 py-1.5 text-sm font-bold text-orange-600 hover:bg-orange-50 rounded-lg"><Edit2 className="w-4 h-4" /> Edit</button> : <div className="flex gap-2"><button onClick={cancelEditStats} className="px-3 py-1.5 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button><button onClick={saveStats} className="flex items-center gap-1 px-3 py-1.5 text-sm font-bold bg-orange-500 hover:bg-orange-600 text-white rounded-lg"><Check className="w-4 h-4" /> Save</button></div>}>
                  <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-3 gap-3">
                    {(Object.keys(STAT_LABELS) as (keyof PlayerStats)[]).map((k) => editingStats ? (
                      <div key={k}>
                        <label className="block text-[10px] font-bold text-gray-600 mb-1.5 uppercase tracking-wide">{STAT_LABELS[k]}</label>
                        <input type="number" value={statsDraft[k]} onChange={(e) => setStatsDraft({ ...statsDraft, [k]: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-orange-500" placeholder="0" />
                      </div>
                    ) : (
                      <div key={k} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-wide mb-1">{STAT_LABELS[k]}</p>
                        <p className="text-xl font-black">{playerStats[k] || '—'}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* DIRECTOR ACTIONS */}
              {currentRole === 'director' && (
                <Card title="Quick Actions" action={null}>
                  <button onClick={onAddProgram} className="w-full flex items-center justify-center gap-2 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wide rounded-xl transition shadow-lg shadow-orange-500/20"><Plus className="w-5 h-5" /> Add New Program</button>
                </Card>
              )}

              {/* FILM - players only */}
              {currentRole === 'player' && (
                <Card title="Film & Highlights" action={null}>
                  <label className="block border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition cursor-pointer">
                    <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                    <p className="font-bold mb-1">Upload Game Footage</p>
                    <p className="text-sm text-gray-600 mb-4">Click to add highlight reels and game film</p>
                    <input type="file" onChange={(e) => { if (e.target.files?.[0]) setPlayerFilm([...playerFilm, e.target.files[0].name]); }} className="hidden" />
                    <span className="inline-block px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold uppercase tracking-wide rounded-lg transition">Choose Files</span>
                  </label>
                  {playerFilm.length > 0 && (
                    <div className="mt-5 space-y-2">
                      {playerFilm.map((f: string, i: number) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <Play className="w-5 h-5 text-orange-600" />
                          <span className="text-sm flex-1 truncate">{f}</span>
                          <button onClick={() => setPlayerFilm(playerFilm.filter((_: string, x: number) => x !== i))} className="text-gray-400 hover:text-red-600 p-1"><X className="w-4 h-4" /></button>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              )}
            </>
          )}

          {section === 'saved' && (
            <Card title={`Saved Programs (${savedPrograms.length})`} action={null}>
              {savedPrograms.length === 0 ? (
                <div className="text-center py-12">
                  <Bookmark className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="font-bold mb-1">Nothing saved yet</p>
                  <p className="text-sm text-gray-600">Click the bookmark on any program to save it here.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {savedPrograms.map((p: Opportunity) => <ProgramCard key={p.id} program={p} onClick={() => onSelectProgram(p)} isSaved={true} onToggleSave={() => toggleSaved(p.id)} compact />)}
                </div>
              )}
            </Card>
          )}

          {section === 'find-players' && currentRole === 'coach' && (
            <FindPlayersSection onMessage={onMessagePlayer} />
          )}

          {section === 'my-programs' && currentRole === 'director' && (
            <Card title={`My Programs (${userPrograms.length})`} action={<button onClick={onAddProgram} className="flex items-center gap-1 px-3 py-1.5 text-sm font-bold bg-orange-500 hover:bg-orange-600 text-white rounded-lg"><Plus className="w-4 h-4" /> Add</button>}>
              {userPrograms.length === 0 ? (
                <div className="text-center py-12">
                  <Trophy className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="font-bold mb-1">No programs yet</p>
                  <p className="text-sm text-gray-600 mb-4">Add your first camp, tournament, or team to start filling rosters.</p>
                  <button onClick={onAddProgram} className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold uppercase tracking-wide rounded-lg">Add Program</button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userPrograms.map((p: Opportunity) => <ProgramCard key={p.id} program={p} onClick={() => onSelectProgram(p)} isSaved={savedIds.includes(p.id)} onToggleSave={() => toggleSaved(p.id)} compact />)}
                </div>
              )}
            </Card>
          )}

          {section === 'team' && currentRole === 'coach' && (
            <CoachTeamSection
              teamName={coachProfile?.team || 'My Team'}
              assistantCoaches={assistantCoaches} setAssistantCoaches={setAssistantCoaches}
              teamLocation={teamLocation} setTeamLocation={setTeamLocation}
              upcomingGames={upcomingGames} setUpcomingGames={setUpcomingGames}
              practiceSchedule={practiceSchedule} setPracticeSchedule={setPracticeSchedule}
              roster={roster} setRoster={setRoster}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function FindPlayersSection({ onMessage }: { onMessage: (p: MockUser) => void }) {
  const [q, setQ] = useState('');
  const [pos, setPos] = useState('all');
  const [stateFilter, setStateFilter] = useState('all');
  const players = MOCK_USERS.filter(u => u.role === 'Player');
  const filtered = players.filter(p =>
    (q === '' || p.name.toLowerCase().includes(q.toLowerCase()) || p.city.toLowerCase().includes(q.toLowerCase())) &&
    (pos === 'all' || p.position === pos) &&
    (stateFilter === 'all' || p.state === stateFilter)
  );
  return (
    <Card title="Find Players" action={null}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        <div className="sm:col-span-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or city..." className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-orange-500" />
          </div>
        </div>
        <FilterSelect label="Position" value={pos} onChange={setPos} options={[{ id: 'all', label: 'All' }, ...POSITIONS.map(p => ({ id: p, label: p }))]} />
        <div className="sm:col-span-2">
          <FilterSelect label="State" value={stateFilter} onChange={setStateFilter} options={[{ id: 'all', label: 'All States' }, ...US_STATES.map(s => ({ id: s.code, label: s.name }))]} />
        </div>
      </div>
      <div className="space-y-3">
        {filtered.length === 0 ? <p className="text-center text-gray-500 py-8 text-sm">No players match your search.</p> : filtered.map(p => (
          <div key={p.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:border-orange-400 hover:shadow-sm transition">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">{p.name.charAt(0)}</div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold truncate">{p.name}</h4>
              <p className="text-sm text-gray-600">{p.detail} • {p.city}, {p.state}</p>
            </div>
            <button onClick={() => onMessage(p)} className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wide rounded-lg flex items-center gap-1.5"><Send className="w-3.5 h-3.5" /> Message</button>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ============================== MESSAGE CENTER (iMessage-style) ============================== */
function MessageCenter(props: any) {
  const { messages, openThreadId, setOpenThreadId, onLike, onDelete, replyText, setReplyText, sendReply, composing, setComposing, composeRecipient, setComposeRecipient, composeQuery, setComposeQuery, composeSubject, setComposeSubject, composeBody, setComposeBody, sendNewMessage, onBack } = props;
  const matches = composeQuery.trim() === '' ? [] : MOCK_USERS.filter(u => u.name.toLowerCase().includes(composeQuery.toLowerCase()) || u.city.toLowerCase().includes(composeQuery.toLowerCase())).slice(0, 8);

  // Group messages into threads keyed by threadId
  const threads = useMemo(() => {
    const map = new Map<string, Message[]>();
    (messages as Message[]).forEach((m) => {
      const arr = map.get(m.threadId) || [];
      arr.push(m);
      map.set(m.threadId, arr);
    });
    const list = Array.from(map.entries()).map(([tid, msgs]) => {
      const last = msgs[msgs.length - 1];
      const first = msgs[0];
      const otherName = last.fromUserId === 'me' ? last.toName : last.fromName;
      const unread = msgs.some(m => !m.read && m.fromUserId !== 'me');
      return { threadId: tid, msgs, last, first, otherName, unread };
    });
    return list;
  }, [messages]);

  const activeThread = threads.find(t => t.threadId === openThreadId);

  // Auto-scroll the chat pane when new messages arrive
  const chatRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [activeThread?.msgs.length, openThreadId]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="px-3 py-2 bg-white border border-gray-300 hover:bg-gray-100 text-sm font-bold uppercase tracking-wide rounded-lg flex items-center gap-1.5"><ChevronRight className="w-4 h-4 rotate-180" /> Back</button>
            <h1 className="text-2xl font-black tracking-tight">Message Center</h1>
          </div>
          <button onClick={() => { setComposing(true); setComposeRecipient(null); setOpenThreadId(null); }} className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold uppercase tracking-wide rounded-lg flex items-center gap-2 shadow-md shadow-orange-500/20"><Plus className="w-4 h-4" /> New Message</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 min-h-[560px]">
          {/* THREAD LIST */}
          <div className="md:col-span-1 border-r border-gray-200 max-h-[640px] overflow-y-auto">
            {threads.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <MessageCircle className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="text-sm">No messages yet</p>
              </div>
            ) : threads.map((t) => (
              <button key={t.threadId} onClick={() => { setOpenThreadId(t.threadId); setComposing(false); }} className={`w-full text-left p-4 border-b border-gray-100 hover:bg-gray-50 transition ${openThreadId === t.threadId ? 'bg-orange-50' : ''} ${t.unread ? 'border-l-4 border-l-orange-500' : ''}`}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">{t.otherName.charAt(0)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-0.5">
                      <h4 className="text-sm font-bold truncate">{t.otherName}</h4>
                      <span className="text-xs text-gray-400 flex-shrink-0">{t.last.date}</span>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{t.last.fromUserId === 'me' ? 'You: ' : ''}{t.last.body}</p>
                    {t.unread && <span className="text-[10px] font-bold text-orange-600 uppercase">New</span>}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* DETAIL / COMPOSE */}
          <div className="md:col-span-2 flex flex-col">
            {composing ? (
              <div className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-black tracking-tight">New Message</h2>
                  <button onClick={() => setComposing(false)} className="p-1.5 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
                </div>
                {!composeRecipient ? (
                  <div>
                    <label className="block text-sm font-bold mb-2">To</label>
                    <div className="relative mb-3">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input value={composeQuery} onChange={(e) => setComposeQuery(e.target.value)} placeholder="Search players, coaches, directors..." className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-orange-500" autoFocus />
                    </div>
                    {matches.length > 0 && (
                      <div className="space-y-1 border border-gray-200 rounded-xl overflow-hidden">
                        {matches.map(u => (
                          <button key={u.id} onClick={() => setComposeRecipient(u)} className="w-full flex items-center gap-3 p-3 hover:bg-orange-50 transition text-left border-b border-gray-100 last:border-b-0">
                            <div className="w-9 h-9 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">{u.name.charAt(0)}</div>
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-sm truncate">{u.name}</p>
                              <p className="text-xs text-gray-600 truncate">{u.role} • {u.detail} • {u.city}, {u.state}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                    {composeQuery && matches.length === 0 && <p className="text-sm text-gray-500 text-center py-4">No users found.</p>}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-xl border border-orange-200">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">{composeRecipient.name.charAt(0)}</div>
                        <div>
                          <p className="font-bold text-sm">{composeRecipient.name}</p>
                          <p className="text-xs text-gray-600">{composeRecipient.role} • {composeRecipient.city}, {composeRecipient.state}</p>
                        </div>
                      </div>
                      <button onClick={() => setComposeRecipient(null)} className="text-xs text-orange-600 font-bold hover:underline">Change</button>
                    </div>
                    <Input label="Subject" value={composeSubject} onChange={setComposeSubject} placeholder="Message subject" />
                    <div>
                      <label className="block text-sm font-bold mb-2">Message</label>
                      <textarea value={composeBody} onChange={(e) => setComposeBody(e.target.value)} rows={6} placeholder="Write your message..." className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500" />
                    </div>
                    <button onClick={sendNewMessage} disabled={!composeSubject.trim() || !composeBody.trim()} className="w-full py-3 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold uppercase tracking-wide rounded-xl flex items-center justify-center gap-2"><Send className="w-4 h-4" /> Send Message</button>
                  </div>
                )}
              </div>
            ) : activeThread ? (
              <>
                {/* Conversation header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">{activeThread.otherName.charAt(0)}</div>
                    <div>
                      <h3 className="text-base font-black tracking-tight">{activeThread.otherName}</h3>
                      {activeThread.first.subject && <p className="text-xs text-gray-500">{activeThread.first.subject}</p>}
                    </div>
                  </div>
                  <button onClick={() => onDelete(activeThread.threadId)} className="p-2 hover:bg-red-50 rounded-lg" title="Delete conversation"><Trash2 className="w-4 h-4 text-gray-400 hover:text-red-600" /></button>
                </div>

                {/* iMessage-style bubbles */}
                <div ref={chatRef} className="flex-1 overflow-y-auto p-5 space-y-2 bg-gradient-to-b from-gray-50 to-white max-h-[460px]">
                  {activeThread.msgs.map((m: Message) => {
                    const mine = m.fromUserId === 'me';
                    return (
                      <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] group`}>
                          <div className={`relative px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${mine ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-br-md' : 'bg-gray-200 text-gray-900 rounded-bl-md'}`}>
                            {m.body}
                            <button onClick={() => onLike(m.id)} className={`absolute -top-2 ${mine ? '-left-2' : '-right-2'} opacity-0 group-hover:opacity-100 transition bg-white border border-gray-200 rounded-full p-1 shadow-sm`} title="Like">
                              <Heart className={`w-3 h-3 ${m.liked ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                            </button>
                          </div>
                          <p className={`text-[10px] text-gray-400 mt-1 ${mine ? 'text-right' : 'text-left'}`}>{m.date}{m.liked ? ' • ♥' : ''}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Composer */}
                <div className="border-t border-gray-200 p-3 bg-white">
                  <div className="flex items-end gap-2">
                    <textarea value={replyText} onChange={(e) => setReplyText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendReply(); } }} rows={1} placeholder="iMessage" className="flex-1 px-4 py-2.5 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-orange-500 resize-none" />
                    <button onClick={sendReply} disabled={!replyText.trim()} className="w-10 h-10 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white rounded-full flex items-center justify-center flex-shrink-0"><Send className="w-4 h-4" /></button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-12 px-6">
                <MessageCircle className="w-16 h-16 text-gray-300 mb-4" />
                <p className="font-bold text-gray-700 mb-1">Select a conversation</p>
                <p className="text-sm text-gray-500">Or tap "New Message" to start one.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== ADD PROGRAM ============================== */
function AddProgramPage(props: any) {
  const { newProgram, setNewProgram, newProgramImage, setNewProgramImage, submitProgram, programAdded, onBack } = props;
  const stateObj = US_STATES.find(s => s.code === newProgram.state);
  const cityOptions = stateObj ? stateObj.cities : [];
  const ageOpts = ['6-8', '8-10', '10-12', '12-14', '14-16', '16-18'];
  const onImg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      const r = new FileReader();
      r.onload = (ev) => { if (ev.target?.result) setNewProgramImage(ev.target.result as string); };
      r.readAsDataURL(f);
    }
  };
  const toggleAge = (age: string) => {
    const cur = newProgram.ageRanges || [];
    setNewProgram({ ...newProgram, ageRanges: cur.includes(age) ? cur.filter((a: string) => a !== age) : [...cur, age] });
  };
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={onBack} className="text-sm text-gray-600 hover:text-orange-600 font-semibold mb-4 flex items-center gap-1">← Back to Dashboard</button>
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <h1 className="text-3xl font-black tracking-tight mb-2">Add a Program</h1>
        <p className="text-gray-600 mb-6">Fill out the details and your program goes live in the Find feed.</p>
        {programAdded && <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3"><Check className="w-5 h-5 text-green-600" /><p className="text-sm font-semibold text-green-800">Program added successfully and is now live.</p></div>}
        <form onSubmit={submitProgram} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Program Name *" required value={newProgram.name || ''} onChange={(v) => setNewProgram({ ...newProgram, name: v })} placeholder="Summer Hoops Camp" />
            <Select label="Type *" required value={newProgram.category || 'camps'} onChange={(v) => setNewProgram({ ...newProgram, category: v })} options={[{ id: 'camps', label: 'Camp' }, { id: 'tournament', label: 'Tournament' }, { id: 'team', label: 'Team' }]} />
            <Select label="State *" required value={newProgram.state || ''} onChange={(v) => setNewProgram({ ...newProgram, state: v, city: '' })} options={[{ id: '', label: 'Select State' }, ...US_STATES.map(s => ({ id: s.code, label: s.name }))]} />
            <Select label="City *" required value={newProgram.city || ''} onChange={(v) => setNewProgram({ ...newProgram, city: v })} options={[{ id: '', label: 'Select City' }, ...cityOptions.map(c => ({ id: c, label: c }))]} />
            <Input label="Start Date *" required value={newProgram.startDate || ''} onChange={(v) => setNewProgram({ ...newProgram, startDate: v })} placeholder="June 15" />
            <Input label="End Date *" required value={newProgram.endDate || ''} onChange={(v) => setNewProgram({ ...newProgram, endDate: v })} placeholder="June 22" />
            <Input label="Price *" required value={newProgram.price || ''} onChange={(v) => setNewProgram({ ...newProgram, price: v })} placeholder="$299 or $500/team" />
            <Select label="Level *" required value={newProgram.level || 'Intermediate'} onChange={(v) => setNewProgram({ ...newProgram, level: v })} options={['Beginner', 'Intermediate', 'Advanced', 'Elite'].map(l => ({ id: l, label: l }))} />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">Age Groups *</label>
            <div className="flex flex-wrap gap-2">
              {ageOpts.map(age => (
                <button type="button" key={age} onClick={() => toggleAge(age)} className={`px-3 py-1.5 rounded-full text-sm font-bold transition ${(newProgram.ageRanges || []).includes(age) ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{age} yrs</button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">Description *</label>
            <textarea required value={newProgram.description || ''} onChange={(e) => setNewProgram({ ...newProgram, description: e.target.value })} rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-500" placeholder="What makes your program special?" />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2">Program Photo</label>
            <label className="block border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition cursor-pointer">
              {newProgramImage ? (
                <div>
                  <img src={newProgramImage} alt="preview" className="max-h-40 mx-auto rounded-lg mb-3 object-cover" />
                  <p className="text-xs text-gray-600">Click to replace</p>
                </div>
              ) : (
                <>
                  <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">Click to upload a program photo</p>
                  <span className="inline-block px-4 py-1.5 bg-orange-500 text-white text-xs font-bold uppercase rounded-lg">Choose Image</span>
                </>
              )}
              <input type="file" accept="image/*" onChange={onImg} className="hidden" />
            </label>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
            <h3 className="text-xs font-bold uppercase tracking-wide text-gray-600 mb-2">Director Contact (auto-filled)</h3>
            <p className="text-sm text-gray-700">Your name, email, and phone from your director profile will be shared with families who view this program.</p>
          </div>

          <button type="submit" className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wide rounded-xl transition shadow-lg shadow-orange-500/30">Publish Program</button>
        </form>
      </div>
    </div>
  );
}

/* ============================== PROGRAM MODAL ============================== */
function ProgramModal(props: any) {
  const { program, onClose, reviews, newReviewRating, setNewReviewRating, newReviewText, setNewReviewText, newReviewRole, setNewReviewRole, submitReview, isSaved, toggleSaved, onRegister } = props;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-3xl w-full my-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative h-72 overflow-hidden rounded-t-2xl">
          <ImgWithFallback src={program.image || BBALL_IMAGES[program.id % BBALL_IMAGES.length]} alt={program.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/95 hover:bg-white rounded-full text-gray-900 shadow-lg" aria-label="Close"><X className="w-5 h-5" /></button>
          <button onClick={toggleSaved} className="absolute top-4 right-16 p-2 bg-white/95 hover:bg-white rounded-full shadow-lg" aria-label={isSaved ? 'Unsave' : 'Save'}><Bookmark className={`w-5 h-5 ${isSaved ? 'fill-orange-500 text-orange-500' : 'text-gray-700'}`} /></button>
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block px-2 py-1 bg-orange-500 text-white text-xs font-bold uppercase tracking-wide rounded mb-2">{program.category}</span>
            <h2 className="text-3xl font-black text-white tracking-tight">{program.name}</h2>
            <p className="text-orange-300 font-semibold">{program.organization}</p>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <Stat2 label="Location" value={`${program.city}, ${program.state}`} />
            <Stat2 label="Dates" value={`${program.startDate}–${program.endDate}`} />
            <Stat2 label="Price" value={program.price} highlight />
            <Stat2 label="Level" value={program.level} />
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 mb-6">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-3">Contact</h3>
            <div className="space-y-2">
              <a href={`tel:${program.contactNumber}`} className="flex items-center gap-3 p-2 hover:bg-orange-100 rounded-lg transition"><Phone className="w-4 h-4 text-orange-600" /><span className="text-sm font-semibold">{program.contactNumber}</span></a>
              <a href={`mailto:${program.contactEmail}`} className="flex items-center gap-3 p-2 hover:bg-orange-100 rounded-lg transition"><Mail className="w-4 h-4 text-orange-600" /><span className="text-sm font-semibold">{program.contactEmail}</span></a>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wide mb-2">Program Overview</h3>
            <p className="text-gray-700 leading-relaxed text-sm">{program.campDetails}</p>
          </div>

          <div className="border-t border-gray-200 pt-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wide">Reviews ({reviews.length})</h3>
              {reviews.length > 0 && <div className="flex items-center gap-1">{[1, 2, 3, 4, 5].map(s => <Star key={s} className={`w-4 h-4 ${s <= Math.round(program.rating) ? 'fill-orange-500 text-orange-500' : 'text-gray-300'}`} />)}<span className="ml-2 text-sm font-bold">{program.rating.toFixed(1)}</span></div>}
            </div>

            <div className="space-y-3 mb-5 max-h-72 overflow-y-auto pr-2">
              {reviews.length === 0 ? <p className="text-sm text-gray-500 text-center py-4">No reviews yet. Be the first to share.</p> : reviews.map((r: Review) => (
                <div key={r.id} className="border border-gray-200 rounded-xl p-4 bg-gray-50/50">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-bold text-sm">{r.author}</p>
                      <p className="text-xs text-gray-500">{r.authorRole} • {r.date}</p>
                    </div>
                    <div className="flex items-center gap-0.5">{[1, 2, 3, 4, 5].map(s => <Star key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? 'fill-orange-500 text-orange-500' : 'text-gray-300'}`} />)}</div>
                  </div>
                  <p className="text-sm text-gray-700">{r.text}</p>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <h4 className="font-bold text-sm mb-3">Write a Review</h4>
              <div className="flex flex-wrap gap-3 mb-3">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase">Rating</label>
                  <div className="flex items-center gap-1">{[1, 2, 3, 4, 5].map(s => <button key={s} type="button" onClick={() => setNewReviewRating(s)}><Star className={`w-6 h-6 ${s <= newReviewRating ? 'fill-orange-500 text-orange-500' : 'text-gray-300'}`} /></button>)}</div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase">I am a</label>
                  <select value={newReviewRole} onChange={(e) => setNewReviewRole(e.target.value as any)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-orange-500">
                    <option value="Player">Player</option><option value="Parent">Parent</option><option value="Coach">Coach</option>
                  </select>
                </div>
              </div>
              <textarea value={newReviewText} onChange={(e) => setNewReviewText(e.target.value)} rows={3} placeholder="Share your experience with this program..." className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-orange-500 mb-3" />
              <button onClick={submitReview} disabled={!newReviewText.trim()} className="px-5 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-bold uppercase tracking-wide rounded-lg">Submit Review</button>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 py-3 px-6 bg-gray-100 hover:bg-gray-200 font-bold uppercase tracking-wide rounded-xl">Close</button>
            <button onClick={onRegister} className="flex-1 py-3 px-6 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wide rounded-xl shadow-lg shadow-orange-500/20">Register Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== SHARED ============================== */
function NavLink({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button onClick={onClick} className={`px-3 py-2 text-sm font-bold uppercase tracking-wide transition rounded-lg ${active ? 'text-orange-400' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>{children}</button>;
}
function Stat({ value, label }: { value: string; label: string }) {
  return <div className="text-center"><p className="text-3xl sm:text-4xl font-black text-orange-500">{value}</p><p className="text-xs sm:text-sm text-gray-300 mt-1 uppercase tracking-wide font-bold">{label}</p></div>;
}
function FeatureCard({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="p-6 bg-gray-50 border border-gray-100 rounded-2xl hover:border-orange-200 hover:bg-orange-50/40 transition-colors">
      <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-orange-500/30">{icon}</div>
      <h3 className="text-lg font-black mb-2 tracking-tight text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{body}</p>
    </div>
  );
}
function Card({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return <div className="bg-white border border-gray-200 rounded-2xl p-6"><div className="flex items-center justify-between mb-5"><h2 className="text-xl font-black tracking-tight">{title}</h2>{action}</div>{children}</div>;
}
function ProfileField({ label, value }: { label: string; value: string }) {
  return <div><p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{label}</p><p className="text-sm font-bold break-words">{value}</p></div>;
}
function Input({ label, value, onChange, type = 'text', required, placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; placeholder?: string }) {
  return <div><label className="block text-sm font-bold mb-2">{label}</label><input type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition" /></div>;
}
function Select({ label, value, onChange, options, required }: { label: string; value: string; onChange: (v: string) => void; options: { id: string; label: string }[]; required?: boolean }) {
  return <div><label className="block text-sm font-bold mb-2">{label}</label><select required={required} value={value} onChange={(e) => onChange(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition bg-white">{options.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}</select></div>;
}
function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { id: string; label: string }[] }) {
  return <div><label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">{label}</label><select value={value} onChange={(e) => onChange(e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-orange-500 bg-white">{options.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}</select></div>;
}
function StateCityPicker({ state, city, onState, onCity }: { state: string; city: string; onState: (v: string) => void; onCity: (v: string) => void }) {
  const stateObj = US_STATES.find(s => s.code === state);
  return (
    <>
      <Select label="State *" required value={state} onChange={onState} options={[{ id: '', label: 'Select State' }, ...US_STATES.map(s => ({ id: s.code, label: s.name }))]} />
      <Select label="City *" required value={city} onChange={onCity} options={[{ id: '', label: stateObj ? 'Select City' : 'Select State first' }, ...(stateObj?.cities.map(c => ({ id: c, label: c })) || [])]} />
    </>
  );
}
function RoleTile({ active, onClick, icon, title, desc }: { active: boolean; onClick: () => void; icon: React.ReactNode; title: string; desc: string }) {
  return <button type="button" onClick={onClick} className={`p-4 border-2 rounded-xl text-left transition ${active ? 'border-orange-500 bg-orange-50 shadow-sm' : 'border-gray-200 hover:border-gray-400'}`}><div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 ${active ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600'}`}>{icon}</div><h3 className="font-black text-sm tracking-tight">{title}</h3><p className="text-xs text-gray-600 mt-0.5">{desc}</p></button>;
}
function DashLink({ active, onClick, icon, label, badge }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string; badge?: number }) {
  return <button onClick={onClick} className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg transition ${active ? 'bg-orange-50 text-orange-700 font-bold' : 'text-gray-700 hover:bg-gray-100'}`}><span className="flex items-center gap-2">{icon} {label}</span>{badge !== undefined && badge > 0 && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">{badge}</span>}</button>;
}
function Stat2({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return <div className="bg-gray-50 p-3 rounded-lg"><p className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">{label}</p><p className={`text-sm font-bold ${highlight ? 'text-orange-600' : ''}`}>{value}</p></div>;
}

function ProgramCard({ program, onClick, isSaved, onToggleSave, compact }: { program: Opportunity; onClick: () => void; isSaved: boolean; onToggleSave: () => void; compact?: boolean }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer group flex flex-col" onClick={onClick}>
      {/* ── Image ── */}
      <div className={`relative ${compact ? 'h-36' : 'h-52'} overflow-hidden flex-shrink-0`}>
        <ImgWithFallback src={program.image || BBALL_IMAGES[program.id % BBALL_IMAGES.length]} alt={program.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        {/* Gradient scrim so text over image is legible */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {/* Level badge */}
        <div className="absolute top-3 left-3">
          <span className={`inline-block px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-full ${program.level === 'Elite' ? 'bg-orange-500 text-white' : program.level === 'Advanced' ? 'bg-[#2a0a14] text-white' : 'bg-white/90 text-gray-800'}`}>{program.level}</span>
        </div>
        {/* Save + rating */}
        <div className="absolute top-3 right-3 flex gap-1.5 items-center">
          {program.rating > 0 && (
            <div className="bg-white/95 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 shadow">
              <Star className="w-3 h-3 fill-orange-500 text-orange-500" />
              <span className="text-xs font-black text-gray-800">{program.rating.toFixed(1)}</span>
            </div>
          )}
          <button onClick={(e) => { e.stopPropagation(); onToggleSave(); }} className="p-1.5 bg-white/95 backdrop-blur hover:bg-white rounded-lg shadow" aria-label={isSaved ? 'Unsave' : 'Save'}>
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-orange-500 text-orange-500' : 'text-gray-700'}`} />
          </button>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title — largest, heaviest */}
        <h3 className="text-base font-black leading-snug mb-1 line-clamp-2 text-gray-900">{program.name}</h3>
        {/* Org — smaller, muted */}
        <p className="text-xs text-gray-400 font-semibold mb-3 line-clamp-1 uppercase tracking-wide">{program.organization}</p>

        {/* Location + dates — paired in one line each */}
        <div className="space-y-1 mb-3">
          <div className="flex items-center gap-1.5 text-gray-600 text-sm">
            <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
            <span className="truncate font-medium">{program.city}, {program.state}</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-600 text-sm">
            <Calendar className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
            <span>{program.startDate} – {program.endDate}</span>
          </div>
        </div>

        {/* Price — highlighted, pushed to bottom */}
        <div className="mt-auto">
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <span className="text-lg font-black text-orange-600">{program.price}</span>
            <div className="flex items-center gap-2">
              <div className="flex gap-1 flex-wrap justify-end">{program.ageRanges.slice(0, 2).map(age => <span key={age} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-bold">{age}</span>)}</div>
              {program.reviews > 0 && <span className="text-[10px] text-gray-400 whitespace-nowrap">{program.reviews} reviews</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImgWithFallback({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const fallback = useRef(false);
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        if (!fallback.current) {
          fallback.current = true;
          (e.currentTarget as HTMLImageElement).src = FALLBACK_IMAGE;
        }
      }}
    />
  );
}

/* ============================== COACH TEAM SECTION ============================== */
function CoachTeamSection(props: any) {
  const { teamName, assistantCoaches, setAssistantCoaches, teamLocation, setTeamLocation, upcomingGames, setUpcomingGames, practiceSchedule, setPracticeSchedule, roster, setRoster } = props;

  const [editingLocation, setEditingLocation] = useState(false);
  const [locDraft, setLocDraft] = useState(teamLocation);

  const [newAssistant, setNewAssistant] = useState({ name: '', email: '', phone: '' });
  const addAssistant = () => {
    if (!newAssistant.name.trim()) return;
    setAssistantCoaches([...assistantCoaches, { id: `a${Date.now()}`, ...newAssistant }]);
    setNewAssistant({ name: '', email: '', phone: '' });
  };
  const removeAssistant = (id: string) => setAssistantCoaches(assistantCoaches.filter((a: AssistantCoach) => a.id !== id));

  const [newGame, setNewGame] = useState({ date: '', opponent: '', location: '' });
  const addGame = () => {
    if (!newGame.opponent.trim() || !newGame.date.trim()) return;
    setUpcomingGames([...upcomingGames, { id: `g${Date.now()}`, ...newGame }]);
    setNewGame({ date: '', opponent: '', location: '' });
  };
  const removeGame = (id: string) => setUpcomingGames(upcomingGames.filter((g: GameEntry) => g.id !== id));

  const [newPractice, setNewPractice] = useState({ day: '', time: '', location: '' });
  const addPractice = () => {
    if (!newPractice.day.trim() || !newPractice.time.trim()) return;
    setPracticeSchedule([...practiceSchedule, { id: `pr${Date.now()}`, ...newPractice }]);
    setNewPractice({ day: '', time: '', location: '' });
  };
  const removePractice = (id: string) => setPracticeSchedule(practiceSchedule.filter((p: PracticeEntry) => p.id !== id));

  const [newPlayer, setNewPlayer] = useState({ name: '', jersey: '', position: 'PG', contact: '' });
  const addPlayer = () => {
    if (!newPlayer.name.trim()) return;
    setRoster([...roster, { id: `rp${Date.now()}`, ...newPlayer }]);
    setNewPlayer({ name: '', jersey: '', position: 'PG', contact: '' });
  };
  const removePlayer = (id: string) => setRoster(roster.filter((p: RosterPlayer) => p.id !== id));

  return (
    <>
      <Card title={`${teamName}`}>
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wide font-bold text-gray-500">Home Court / Team Location</p>
          {!editingLocation ? (
            <div className="flex items-start justify-between gap-3">
              <p className="text-base font-semibold text-gray-800 flex items-center gap-2"><MapPin className="w-4 h-4 text-orange-500 flex-shrink-0" /> {teamLocation || '—'}</p>
              <button onClick={() => { setLocDraft(teamLocation); setEditingLocation(true); }} className="flex items-center gap-1 px-3 py-1.5 text-sm font-bold text-orange-600 hover:bg-orange-50 rounded-lg flex-shrink-0"><Edit2 className="w-4 h-4" /> Edit</button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-end">
              <div className="flex-1"><Input label="" value={locDraft} onChange={setLocDraft} placeholder="Gym name and address" /></div>
              <div className="flex gap-2">
                <button onClick={() => setEditingLocation(false)} className="px-3 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
                <button onClick={() => { setTeamLocation(locDraft); setEditingLocation(false); }} className="flex items-center gap-1 px-3 py-2.5 text-sm font-bold bg-orange-500 hover:bg-orange-600 text-white rounded-lg"><Check className="w-4 h-4" /> Save</button>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Card title={`Roster (${roster.length})`}>
        {roster.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">No players on the roster yet.</p>
        ) : (
          <div className="space-y-2 mb-4">
            {roster.map((p: RosterPlayer) => (
              <div key={p.id} className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-[#2a0a14] rounded-full flex items-center justify-center text-white font-black flex-shrink-0 text-sm">#{p.jersey || '–'}</div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm truncate">{p.name} <span className="text-orange-600 font-bold ml-1">{p.position}</span></p>
                    <p className="text-xs text-gray-600 truncate">{p.contact || '—'}</p>
                  </div>
                </div>
                <button onClick={() => removePlayer(p.id)} className="p-2 hover:bg-red-50 rounded-lg flex-shrink-0" title="Remove"><Trash2 className="w-4 h-4 text-gray-400 hover:text-red-600" /></button>
              </div>
            ))}
          </div>
        )}
        <div className="border-t border-gray-200 pt-4">
          <p className="text-xs uppercase tracking-wide font-bold text-gray-500 mb-2">Add Player</p>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-3">
            <Input label="Name" value={newPlayer.name} onChange={(v) => setNewPlayer({ ...newPlayer, name: v })} placeholder="Player name" />
            <Input label="Jersey #" value={newPlayer.jersey} onChange={(v) => setNewPlayer({ ...newPlayer, jersey: v })} placeholder="23" />
            <div>
              <label className="block text-xs uppercase tracking-wide font-bold text-gray-500 mb-1">Position</label>
              <select value={newPlayer.position} onChange={(e) => setNewPlayer({ ...newPlayer, position: e.target.value })} className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white">
                {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <Input label="Contact" value={newPlayer.contact} onChange={(v) => setNewPlayer({ ...newPlayer, contact: v })} placeholder="Phone or email" />
          </div>
          <button onClick={addPlayer} disabled={!newPlayer.name.trim()} className="px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-bold uppercase tracking-wide rounded-lg flex items-center gap-2"><Plus className="w-4 h-4" /> Add Player</button>
        </div>
      </Card>

      <Card title={`Assistant Coaches (${assistantCoaches.length})`}>
        {assistantCoaches.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">No assistants added yet.</p>
        ) : (
          <div className="space-y-2 mb-4">
            {assistantCoaches.map((a: AssistantCoach) => (
              <div key={a.id} className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">{a.name.charAt(0)}</div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm truncate">{a.name}</p>
                    <p className="text-xs text-gray-600 truncate">{a.email}{a.phone ? ` • ${a.phone}` : ''}</p>
                  </div>
                </div>
                <button onClick={() => removeAssistant(a.id)} className="p-2 hover:bg-red-50 rounded-lg flex-shrink-0" title="Remove"><Trash2 className="w-4 h-4 text-gray-400 hover:text-red-600" /></button>
              </div>
            ))}
          </div>
        )}
        <div className="border-t border-gray-200 pt-4">
          <p className="text-xs uppercase tracking-wide font-bold text-gray-500 mb-2">Add Assistant</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
            <Input label="Name" value={newAssistant.name} onChange={(v) => setNewAssistant({ ...newAssistant, name: v })} placeholder="Coach name" />
            <Input label="Email" value={newAssistant.email} onChange={(v) => setNewAssistant({ ...newAssistant, email: v })} placeholder="email@team.com" />
            <Input label="Phone" value={newAssistant.phone} onChange={(v) => setNewAssistant({ ...newAssistant, phone: v })} placeholder="555-555-1234" />
          </div>
          <button onClick={addAssistant} disabled={!newAssistant.name.trim()} className="px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-bold uppercase tracking-wide rounded-lg flex items-center gap-2"><Plus className="w-4 h-4" /> Add Coach</button>
        </div>
      </Card>

      <Card title={`Upcoming Games (${upcomingGames.length})`}>
        {upcomingGames.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">No games scheduled yet.</p>
        ) : (
          <div className="space-y-2 mb-4">
            {upcomingGames.map((g: GameEntry) => (
              <div key={g.id} className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0"><Trophy className="w-5 h-5 text-orange-600" /></div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm truncate">vs {g.opponent}</p>
                    <p className="text-xs text-gray-600 truncate">{g.date}{g.location ? ` • ${g.location}` : ''}</p>
                  </div>
                </div>
                <button onClick={() => removeGame(g.id)} className="p-2 hover:bg-red-50 rounded-lg flex-shrink-0" title="Remove"><Trash2 className="w-4 h-4 text-gray-400 hover:text-red-600" /></button>
              </div>
            ))}
          </div>
        )}
        <div className="border-t border-gray-200 pt-4">
          <p className="text-xs uppercase tracking-wide font-bold text-gray-500 mb-2">Add Game</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
            <Input label="Date / Time" value={newGame.date} onChange={(v) => setNewGame({ ...newGame, date: v })} placeholder="June 5, 7:00 PM" />
            <Input label="Opponent" value={newGame.opponent} onChange={(v) => setNewGame({ ...newGame, opponent: v })} placeholder="Team name" />
            <Input label="Location" value={newGame.location} onChange={(v) => setNewGame({ ...newGame, location: v })} placeholder="Home / Away — venue" />
          </div>
          <button onClick={addGame} disabled={!newGame.opponent.trim() || !newGame.date.trim()} className="px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-bold uppercase tracking-wide rounded-lg flex items-center gap-2"><Plus className="w-4 h-4" /> Add Game</button>
        </div>
      </Card>

      <Card title={`Practice Schedule (${practiceSchedule.length})`}>
        {practiceSchedule.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">No practices scheduled yet.</p>
        ) : (
          <div className="space-y-2 mb-4">
            {practiceSchedule.map((p: PracticeEntry) => (
              <div key={p.id} className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0"><Calendar className="w-5 h-5 text-orange-600" /></div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm truncate">{p.day} • {p.time}</p>
                    <p className="text-xs text-gray-600 truncate">{p.location || '—'}</p>
                  </div>
                </div>
                <button onClick={() => removePractice(p.id)} className="p-2 hover:bg-red-50 rounded-lg flex-shrink-0" title="Remove"><Trash2 className="w-4 h-4 text-gray-400 hover:text-red-600" /></button>
              </div>
            ))}
          </div>
        )}
        <div className="border-t border-gray-200 pt-4">
          <p className="text-xs uppercase tracking-wide font-bold text-gray-500 mb-2">Add Practice</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
            <Input label="Day" value={newPractice.day} onChange={(v) => setNewPractice({ ...newPractice, day: v })} placeholder="Tuesday" />
            <Input label="Time" value={newPractice.time} onChange={(v) => setNewPractice({ ...newPractice, time: v })} placeholder="6:30–8:30 PM" />
            <Input label="Location" value={newPractice.location} onChange={(v) => setNewPractice({ ...newPractice, location: v })} placeholder="Gym / court" />
          </div>
          <button onClick={addPractice} disabled={!newPractice.day.trim() || !newPractice.time.trim()} className="px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-bold uppercase tracking-wide rounded-lg flex items-center gap-2"><Plus className="w-4 h-4" /> Add Practice</button>
        </div>
      </Card>
    </>
  );
}
