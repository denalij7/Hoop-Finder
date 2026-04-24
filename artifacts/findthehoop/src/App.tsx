import { useState, useMemo, useEffect } from 'react';
import { Search, MapPin, Calendar, Users, Trophy, Zap, ChevronRight, Filter, X, DollarSign, Phone, Mail, Upload, Bell, MessageCircle, LogOut, Menu, Play, Edit2, Camera, Star, Send, User, Briefcase, Check } from 'lucide-react';

type Opportunity = {
  id: number;
  name: string;
  organization: string;
  instructor: string;
  contactNumber: string;
  contactEmail: string;
  campDetails: string;
  state: string;
  city: string;
  startDate: string;
  endDate: string;
  duration: string;
  price: string;
  level: string;
  ageRanges: string[];
  description: string;
  rating: number;
  reviews: number;
  category: string;
};

type PlayerForm = {
  name: string;
  email: string;
  phone: string;
  location: string;
  position: string;
  height: string;
  weight: string;
  age: string;
  school: string;
  experience: string;
};

type CoachForm = {
  name: string;
  email: string;
  phone: string;
  location: string;
  team: string;
  experience: string;
  bio: string;
};

type PlayerStats = {
  pointsPerGame: string;
  assistsPerGame: string;
  reboundsPerGame: string;
  fieldGoalPercent: string;
};

type Review = {
  id: string;
  programId: number;
  author: string;
  authorRole: 'Player' | 'Parent' | 'Coach';
  rating: number;
  date: string;
  text: string;
};

type Notification = {
  id: string;
  title: string;
  body: string;
  date: string;
  read: boolean;
};

type Message = {
  id: string;
  from: string;
  preview: string;
  body: string;
  date: string;
  read: boolean;
};

const BBALL_IMAGES = [
  'https://images.unsplash.com/photo-1546519638-68711109f54a?w=800&h=500&fit=crop', // basketball on court
  'https://images.unsplash.com/photo-1518614368389-d4c40f4cb59c?w=800&h=500&fit=crop', // hoop close-up
  'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=800&h=500&fit=crop', // player dunking
  'https://images.unsplash.com/photo-1577471488278-16eec37ffcc2?w=800&h=500&fit=crop', // youth basketball
  'https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=800&h=500&fit=crop', // arena
  'https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=800&h=500&fit=crop', // basketball net
  'https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?w=800&h=500&fit=crop', // game action
  'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&h=500&fit=crop', // training
];

const HERO_IMAGE = 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=1200&h=800&fit=crop';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedDate, setSelectedDate] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [selectedAge, setSelectedAge] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('camps');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCamp, setSelectedCamp] = useState<Opportunity | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [registerRole, setRegisterRole] = useState<'player' | 'coach'>('player');

  const [playerForm, setPlayerForm] = useState<PlayerForm>({
    name: '', email: '', phone: '', location: '', position: '', height: '', weight: '', age: '', school: '', experience: '',
  });
  const [coachForm, setCoachForm] = useState<CoachForm>({
    name: '', email: '', phone: '', location: '', team: '', experience: '', bio: '',
  });

  const [playerProfile, setPlayerProfile] = useState<PlayerForm | null>(null);
  const [coachProfile, setCoachProfile] = useState<CoachForm | null>(null);
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingStats, setEditingStats] = useState(false);
  const [profileDraft, setProfileDraft] = useState<PlayerForm | null>(null);
  const [coachDraft, setCoachDraft] = useState<CoachForm | null>(null);

  const [playerFilm, setPlayerFilm] = useState<string[]>([]);
  const [playerStats, setPlayerStats] = useState<PlayerStats>({
    pointsPerGame: '', assistsPerGame: '', reboundsPerGame: '', fieldGoalPercent: '',
  });
  const [statsDraft, setStatsDraft] = useState<PlayerStats>(playerStats);

  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);

  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 'n1', title: 'Welcome to FindTheHoop', body: 'Your profile is ready. Start exploring camps and tournaments.', date: 'Just now', read: false },
    { id: 'n2', title: 'New camp matches your profile', body: 'LeBron James Elite Basketball Camp is open for registration.', date: '2h ago', read: false },
    { id: 'n3', title: 'Tournament alert', body: 'National Youth Basketball Championship registration closes soon.', date: '1d ago', read: true },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    { id: 'm1', from: 'Coach Jon Scheyer', preview: 'Saw your highlights, let\'s talk', body: 'Hi! I reviewed your film and would love to chat about our Duke Elite Camp. When are you available this week?', date: '1h ago', read: false },
    { id: 'm2', from: 'Triangle Youth Basketball Academy', preview: 'Tryouts coming up', body: 'Our summer tryouts are next Saturday at 10am. Bring water and your gear. Looking forward to seeing you!', date: '3h ago', read: false },
  ]);
  const [openMessage, setOpenMessage] = useState<Message | null>(null);
  const [replyText, setReplyText] = useState('');

  const [reviews, setReviews] = useState<Review[]>([
    { id: 'r1', programId: 1, author: 'Marcus T.', authorRole: 'Player', rating: 5, date: 'Aug 2025', text: 'Best week of my life. The coaches pushed me hard and I came back a totally different player.' },
    { id: 'r2', programId: 1, author: 'Sandra K.', authorRole: 'Parent', rating: 5, date: 'Jul 2025', text: 'My son loved every minute. Worth every dollar. Highly recommend.' },
    { id: 'r3', programId: 3, author: 'James L.', authorRole: 'Player', rating: 5, date: 'Jul 2025', text: 'Duke staff is unreal. Got film of every drill. College-level intensity.' },
    { id: 'r4', programId: 200, author: 'Coach Mike', authorRole: 'Coach', rating: 4, date: 'Aug 2025', text: 'Great competition for our team. Brackets ran on time. Only knock was court availability between games.' },
  ]);
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRole, setNewReviewRole] = useState<'Player' | 'Parent' | 'Coach'>('Player');

  const opportunities: Opportunity[] = [
    { id: 1, name: 'LeBron James Elite Basketball Camp', organization: 'I PROMISE School', instructor: 'LeBron James', contactNumber: '330-555-0101', contactEmail: 'info@ipromise.com', campDetails: 'NBA-level fundamentals, defensive strategies, mental toughness. Position-specific training, competitive scrimmages. Q&A with LeBron. Meals, gear, certification included.', state: 'OH', city: 'Akron, OH', startDate: 'June 15', endDate: 'June 22', duration: '1 week', price: '$799', level: 'Elite', ageRanges: ['12-14', '14-16', '16-18'], description: 'NBA-level training from LeBron James', rating: 5.0, reviews: 567, category: 'camps' },
    { id: 2, name: 'Stephen Curry 3-Point Academy', organization: 'Curry Brand', instructor: 'Stephen Curry', contactNumber: '415-555-0202', contactEmail: 'camps@curry3.com', campDetails: 'Master 3-point shooting from elite shooter. Mechanics, range extension, game situations. Daily drills on footwork and release. Video analysis.', state: 'CA', city: 'San Francisco, CA', startDate: 'June 24', endDate: 'July 1', duration: '1 week', price: '$749', level: 'Elite', ageRanges: ['10-12', '12-14', '14-16', '16-18'], description: 'Master 3-point shooting', rating: 5.0, reviews: 489, category: 'camps' },
    { id: 100, name: 'Triangle Youth Basketball Academy', organization: 'Local Youth Organization', instructor: 'Coach David Smith', contactNumber: '919-555-1001', contactEmail: 'info@triangleyba.com', campDetails: 'Community basketball for young players. Fundamentals, team-building, recreational games. Small groups, personalized coaching. Perfect for beginners. Lunch daily.', state: 'NC', city: 'Durham, NC', startDate: 'June 17', endDate: 'June 21', duration: '1 week', price: '$149', level: 'Beginner', ageRanges: ['6-8', '8-10', '10-12'], description: 'Local youth basketball camp', rating: 4.5, reviews: 89, category: 'camps' },
    { id: 101, name: 'Chapel Hill Summer Hoop Camp', organization: 'Chapel Hill Parks & Rec', instructor: 'Coach Michael Torres', contactNumber: '919-555-1002', contactEmail: 'camps@chapelhillparks.com', campDetails: 'Fun summer experience combining skill development with recreation. Scrimmages, competitions, basketball games. Great for summer improvement.', state: 'NC', city: 'Chapel Hill, NC', startDate: 'July 1', endDate: 'July 5', duration: '1 week', price: '$99', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Summer basketball fun', rating: 4.6, reviews: 67, category: 'camps' },
    { id: 102, name: 'Raleigh Elite Skills Training', organization: 'Raleigh Youth Sports', instructor: 'Coach Jennifer Lee', contactNumber: '919-555-1003', contactEmail: 'elite@raleighsports.com', campDetails: 'Advanced skills for serious players. Position-specific, defensive drills, conditioning. College-experienced coach. Limited to 30 players.', state: 'NC', city: 'Raleigh, NC', startDate: 'June 10', endDate: 'June 16', duration: '1 week', price: '$249', level: 'Intermediate', ageRanges: ['12-14', '14-16'], description: 'Advanced local skills', rating: 4.7, reviews: 45, category: 'camps' },
    { id: 103, name: 'Bay Area Youth Basketball', organization: 'Bay Area Sports', instructor: 'Coach Anthony Brown', contactNumber: '415-555-1004', contactEmail: 'info@bayareayb.com', campDetails: 'Community camp in Bay Area. Fundamentals, teamwork, confidence building. Professional court, facilities. Snacks and water included.', state: 'CA', city: 'San Francisco, CA', startDate: 'June 12', endDate: 'June 16', duration: '1 week', price: '$129', level: 'Beginner', ageRanges: ['6-8', '8-10', '10-12'], description: 'Local Bay Area youth camp', rating: 4.5, reviews: 72, category: 'camps' },
    { id: 104, name: 'LA Hoopers Summer Camp', organization: 'LA Youth Sports', instructor: 'Coach Marcus Johnson', contactNumber: '213-555-1005', contactEmail: 'camps@lahoopers.com', campDetails: 'Street ball style with fundamentals. Daily games, one-on-one instruction, conditioning. Open gym evenings. Great social atmosphere.', state: 'CA', city: 'Los Angeles, CA', startDate: 'June 18', endDate: 'June 25', duration: '1 week', price: '$189', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Street ball and fundamentals', rating: 4.6, reviews: 98, category: 'camps' },
    { id: 105, name: 'Houston Youth Basketball Clinic', organization: 'Houston Parks', instructor: 'Coach Lisa Chen', contactNumber: '713-555-2001', contactEmail: 'clinic@houstonhoops.com', campDetails: 'Youth clinic focusing on fundamentals and fun. Ball handling, shooting, passing drills. Small group instruction. Snacks provided.', state: 'TX', city: 'Houston, TX', startDate: 'July 2', endDate: 'July 6', duration: '1 week', price: '$119', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Youth fundamentals clinic', rating: 4.4, reviews: 54, category: 'camps' },
    { id: 106, name: 'Austin Basketball Skills Workshop', organization: 'Austin Sports Academy', instructor: 'Coach Brandon White', contactNumber: '512-555-2002', contactEmail: 'skills@austinhoops.com', campDetails: 'Intermediate skills workshop. Position work, defensive fundamentals, scrimmages. Experienced coaching staff. Lunch included.', state: 'TX', city: 'Austin, TX', startDate: 'June 19', endDate: 'June 23', duration: '1 week', price: '$169', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Intermediate skills workshop', rating: 4.7, reviews: 76, category: 'camps' },
    { id: 107, name: 'NYC Neighborhood Hoop Camp', organization: 'NYC Youth Programs', instructor: 'Coach DeShawn Williams', contactNumber: '212-555-2003', contactEmail: 'hoops@nycyouth.com', campDetails: 'Street basketball culture with gym sessions. Ball handling, creativity, one-on-one skills. Daily scrimmages. Urban basketball experience.', state: 'NY', city: 'New York, NY', startDate: 'June 24', endDate: 'July 1', duration: '1 week', price: '$139', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16', '16-18'], description: 'NYC street basketball', rating: 4.6, reviews: 103, category: 'camps' },
    { id: 108, name: 'Columbus Youth Basketball Program', organization: 'Columbus Recreation', instructor: 'Coach Thomas Anderson', contactNumber: '614-555-2004', contactEmail: 'hoops@columbusrec.com', campDetails: 'Community program for all skill levels. Basketball basics, teamwork, confidence. Multiple courts, group and individual training.', state: 'OH', city: 'Columbus, OH', startDate: 'June 10', endDate: 'June 14', duration: '1 week', price: '$89', level: 'Beginner', ageRanges: ['6-8', '8-10', '10-12'], description: 'Community youth program', rating: 4.4, reviews: 58, category: 'camps' },
    { id: 109, name: 'Miami Summer Hoop Camp', organization: 'Miami Youth Sports', instructor: 'Coach Luis Rodriguez', contactNumber: '305-555-2005', contactEmail: 'camps@miamiyouth.com', campDetails: 'Year-round warm weather training. Conditioning, skill development. Professional facilities. Great for training in summer heat. Hydration stations.', state: 'FL', city: 'Miami, FL', startDate: 'June 12', endDate: 'June 19', duration: '1 week', price: '$159', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Summer heat basketball training', rating: 4.6, reviews: 92, category: 'camps' },
    { id: 3, name: 'Duke Elite Basketball Camp', organization: 'Duke University', instructor: 'Coach Jon Scheyer', contactNumber: '919-555-0601', contactEmail: 'camps@duke.edu', campDetails: 'High-level skill development with Duke staff. Strength and conditioning, position training, game strategy. Individual video analysis. Campus accommodation.', state: 'NC', city: 'Durham, NC', startDate: 'June 15', endDate: 'June 22', duration: '1 week', price: '$549', level: 'Advanced', ageRanges: ['10-12', '12-14', '14-16', '16-18'], description: 'Duke university training', rating: 4.9, reviews: 234, category: 'camps' },
    { id: 200, name: 'National Youth Basketball Championship', organization: 'Youth Basketball Association', instructor: 'Tournament Director', contactNumber: '800-555-2001', contactEmail: 'tournament@nyba.com', campDetails: 'Prestigious national tournament with top youth teams. Multiple age divisions. Games on professional courts. Awards and brackets. College coaches scout.', state: 'MA', city: 'Boston, MA', startDate: 'July 20', endDate: 'July 28', duration: '9 days', price: '$500/team', level: 'Elite', ageRanges: ['12-14', '14-16', '16-18'], description: 'National championship', rating: 4.8, reviews: 234, category: 'tournament' },
    { id: 201, name: 'Regional Summer Hoops Tournament', organization: 'Regional Sports League', instructor: 'Tournament Director', contactNumber: '770-555-2002', contactEmail: 'tournaments@regional.com', campDetails: 'Summer tournament for competitive teams. Multiple divisions by age. Three games per day. Food court, spectator seating, brackets updated live.', state: 'GA', city: 'Atlanta, GA', startDate: 'July 1', endDate: 'July 7', duration: '1 week', price: '$250/team', level: 'Advanced', ageRanges: ['10-12', '12-14', '14-16', '16-18'], description: 'Regional tournament', rating: 4.7, reviews: 156, category: 'tournament' },
    { id: 202, name: 'Local Youth Basketball Tournament', organization: 'City Parks Department', instructor: 'Tournament Director', contactNumber: '919-555-2003', contactEmail: 'tournament@cityparks.com', campDetails: 'Local community tournament for youth teams. Multiple age brackets. Single elimination format. Trophies for top finishers. Great experience for developing teams.', state: 'NC', city: 'Raleigh, NC', startDate: 'June 10', endDate: 'June 12', duration: '3 days', price: '$75/team', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Local youth tournament', rating: 4.3, reviews: 38, category: 'tournament' },
    { id: 300, name: 'Elite Youth Basketball League', organization: 'Youth Basketball League', instructor: 'League Commissioner', contactNumber: '888-555-3001', contactEmail: 'league@ybl.com', campDetails: 'Year-round competitive league. Professional organization, multiple divisions. Weekly games, standings, playoffs. Certified professional coaching.', state: 'CA', city: 'Los Angeles, CA', startDate: 'April 1', endDate: 'June 30', duration: '3 months', price: '$1200/team', level: 'Advanced', ageRanges: ['12-14', '14-16', '16-18'], description: 'Year-round league', rating: 4.7, reviews: 156, category: 'team' },
    { id: 301, name: 'Local Youth Rec League', organization: 'City Recreation', instructor: 'League Coordinator', contactNumber: '919-555-3002', contactEmail: 'league@cityrec.com', campDetails: 'Community recreational league for all skill levels. Weekly games, team competition, fun atmosphere. Great for developing players and team chemistry.', state: 'NC', city: 'Chapel Hill, NC', startDate: 'May 1', endDate: 'July 31', duration: '3 months', price: '$400/team', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Local rec league', rating: 4.5, reviews: 76, category: 'team' },
    { id: 302, name: 'Competitive Spring League', organization: 'Regional Basketball Association', instructor: 'League Director', contactNumber: '770-555-3003', contactEmail: 'spring@regionalba.com', campDetails: 'Spring competitive league with solid competition. Teams compete in bracket format. Weekly games leading to playoffs. Experienced referees and coaches.', state: 'TX', city: 'Austin, TX', startDate: 'March 1', endDate: 'May 31', duration: '3 months', price: '$600/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Spring league', rating: 4.6, reviews: 94, category: 'team' },
  ];

  const getMockImageUrl = (id: number) => BBALL_IMAGES[id % BBALL_IMAGES.length];

  const positions = ['PG', 'SG', 'SF', 'PF', 'C'];
  const states = ['all', ...Array.from(new Set(opportunities.map(c => c.state)))];
  const stateLabels: Record<string, string> = {
    'all': 'All States', 'NC': 'North Carolina', 'CA': 'California', 'OH': 'Ohio',
    'TX': 'Texas', 'NY': 'New York', 'GA': 'Georgia', 'MA': 'Massachusetts', 'FL': 'Florida',
  };

  const getCitiesForState = (state: string) => {
    if (state === 'all') return opportunities.filter(o => o.category === selectedCategory).map(c => c.city);
    return opportunities.filter(c => c.state === state && c.category === selectedCategory).map(c => c.city);
  };

  const citiesForState = getCitiesForState(selectedState);
  const uniqueCities = ['all', ...Array.from(new Set(citiesForState))];

  const dateRanges = [{ id: 'all', label: 'All Dates' }, { id: 'june', label: 'June' }, { id: 'july', label: 'July' }];
  const priceRanges = [{ id: 'all', label: 'All Prices' }, { id: '0-200', label: 'Under $200' }, { id: '200-500', label: '$200-$500' }, { id: '500+', label: '$500+' }];
  const ageRangeOptions = [{ id: 'all', label: 'All Ages' }, { id: '6-8', label: '6-8 years' }, { id: '8-10', label: '8-10 years' }, { id: '10-12', label: '10-12 years' }, { id: '12-14', label: '12-14 years' }, { id: '14-16', label: '14-16 years' }, { id: '16-18', label: '16-18 years' }];

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter(opp => {
      const matchesSearch = opp.name.toLowerCase().includes(searchQuery.toLowerCase()) || opp.organization.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesState = selectedState === 'all' || opp.state === selectedState;
      const matchesCity = selectedCity === 'all' || opp.city === selectedCity;
      const matchesAge = selectedAge === 'all' || opp.ageRanges.includes(selectedAge);
      const matchesCategory = opp.category === selectedCategory;

      let matchesDate = true;
      if (selectedDate === 'june') matchesDate = opp.startDate.includes('June');
      if (selectedDate === 'july') matchesDate = opp.startDate.includes('July');

      let matchesPrice = true;
      const price = parseInt(opp.price.replace(/[^0-9]/g, ''));
      if (selectedPrice === '0-200') matchesPrice = price < 200;
      if (selectedPrice === '200-500') matchesPrice = price >= 200 && price < 500;
      if (selectedPrice === '500+') matchesPrice = price >= 500;

      return matchesSearch && matchesState && matchesCity && matchesAge && matchesDate && matchesPrice && matchesCategory;
    }).sort((a, b) => b.rating - a.rating);
  }, [searchQuery, selectedState, selectedCity, selectedAge, selectedDate, selectedPrice, selectedCategory]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (registerRole === 'player') {
      setPlayerProfile(playerForm);
      setCoachProfile(null);
    } else {
      setCoachProfile(coachForm);
      setPlayerProfile(null);
    }
    setActiveTab('player-dashboard');
  };

  const handleProfilePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) setProfilePicture(event.target.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startEditProfile = () => {
    if (playerProfile) setProfileDraft({ ...playerProfile });
    if (coachProfile) setCoachDraft({ ...coachProfile });
    setEditingProfile(true);
  };
  const saveProfile = () => {
    if (playerProfile && profileDraft) setPlayerProfile(profileDraft);
    if (coachProfile && coachDraft) setCoachProfile(coachDraft);
    setEditingProfile(false);
  };
  const cancelEditProfile = () => {
    setEditingProfile(false);
    setProfileDraft(null);
    setCoachDraft(null);
  };

  const startEditStats = () => {
    setStatsDraft({ ...playerStats });
    setEditingStats(true);
  };
  const saveStats = () => {
    setPlayerStats(statsDraft);
    setEditingStats(false);
  };
  const cancelEditStats = () => {
    setStatsDraft(playerStats);
    setEditingStats(false);
  };

  const unreadNotifications = notifications.filter(n => !n.read).length;
  const unreadMessages = messages.filter(m => !m.read).length;

  const markAllNotificationsRead = () => setNotifications(notifications.map(n => ({ ...n, read: true })));
  const markMessageRead = (id: string) => setMessages(messages.map(m => m.id === id ? { ...m, read: true } : m));

  const sendReply = () => {
    if (!openMessage || !replyText.trim()) return;
    setReplyText('');
    setOpenMessage(null);
  };

  const programReviews = (id: number) => reviews.filter(r => r.programId === id);

  const submitReview = () => {
    if (!selectedCamp || !newReviewText.trim()) return;
    const author = playerProfile?.name || coachProfile?.name || 'Anonymous';
    const review: Review = {
      id: `r${Date.now()}`,
      programId: selectedCamp.id,
      author,
      authorRole: newReviewRole,
      rating: newReviewRating,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      text: newReviewText.trim(),
    };
    setReviews([review, ...reviews]);
    setNewReviewText('');
    setNewReviewRating(5);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCamp(null);
        setShowNotifications(false);
        setShowMessages(false);
        setOpenMessage(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isLoggedIn = !!playerProfile || !!coachProfile;
  const currentName = playerProfile?.name || coachProfile?.name || '';

  return (
    <div className="min-h-screen bg-[#f5f6f8] font-sans">
      <nav className="bg-[#0a0e1a] border-b border-[#1a2030] sticky top-0 z-50 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setActiveTab('home'); setSelectedCamp(null); }}>
                <span className="text-2xl">🏀</span>
                <span className="text-xl font-extrabold tracking-tight uppercase">FindTheHoop</span>
              </div>

              <div className="hidden md:flex items-center gap-1">
                <button onClick={() => setActiveTab('home')} className={`px-4 py-2 text-sm font-bold uppercase tracking-wide transition rounded ${activeTab === 'home' ? 'text-orange-400' : 'text-gray-300 hover:text-white'}`}>Home</button>
                <button onClick={() => setActiveTab('find')} className={`px-4 py-2 text-sm font-bold uppercase tracking-wide transition rounded ${activeTab === 'find' ? 'text-orange-400' : 'text-gray-300 hover:text-white'}`}>Find</button>
                {isLoggedIn && <button onClick={() => setActiveTab('player-dashboard')} className={`px-4 py-2 text-sm font-bold uppercase tracking-wide transition rounded ${activeTab === 'player-dashboard' ? 'text-orange-400' : 'text-gray-300 hover:text-white'}`}>Dashboard</button>}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isLoggedIn ? (
                <>
                  <button onClick={() => { setShowNotifications(!showNotifications); setShowMessages(false); }} className="relative p-2 hover:bg-[#1a2030] rounded transition" aria-label="Notifications">
                    <Bell className="w-5 h-5" />
                    {unreadNotifications > 0 && <span className="absolute top-1 right-1 w-4 h-4 bg-orange-500 text-[10px] font-bold rounded-full flex items-center justify-center">{unreadNotifications}</span>}
                  </button>
                  <button onClick={() => { setShowMessages(!showMessages); setShowNotifications(false); }} className="relative p-2 hover:bg-[#1a2030] rounded transition" aria-label="Messages">
                    <MessageCircle className="w-5 h-5" />
                    {unreadMessages > 0 && <span className="absolute top-1 right-1 w-4 h-4 bg-orange-500 text-[10px] font-bold rounded-full flex items-center justify-center">{unreadMessages}</span>}
                  </button>
                  <div className="hidden sm:flex items-center gap-2 ml-2 pl-3 border-l border-[#1a2030]">
                    {profilePicture ? (
                      <img src={profilePicture} alt="me" className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-xs font-bold">{currentName.charAt(0).toUpperCase() || '?'}</div>
                    )}
                    <span className="text-sm font-semibold">{currentName}</span>
                  </div>
                </>
              ) : (
                <button onClick={() => setActiveTab('player-register')} className="hidden sm:inline-flex items-center px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold uppercase tracking-wide rounded transition">Sign Up</button>
              )}

              <button className="md:hidden p-2 hover:bg-[#1a2030] rounded" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-1 border-t border-[#1a2030] pt-2">
              <button onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm font-bold uppercase text-gray-200 hover:bg-[#1a2030] rounded">Home</button>
              <button onClick={() => { setActiveTab('find'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm font-bold uppercase text-gray-200 hover:bg-[#1a2030] rounded">Find</button>
              {!isLoggedIn && <button onClick={() => { setActiveTab('player-register'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm font-bold uppercase text-gray-200 hover:bg-[#1a2030] rounded">Sign Up</button>}
              {isLoggedIn && <button onClick={() => { setActiveTab('player-dashboard'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm font-bold uppercase text-gray-200 hover:bg-[#1a2030] rounded">Dashboard</button>}
            </div>
          )}
        </div>

        {showNotifications && (
          <div className="absolute right-4 sm:right-8 top-16 w-[360px] max-w-[calc(100vw-2rem)] bg-white text-gray-900 shadow-2xl rounded-lg border border-gray-200 z-50">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
              <h3 className="font-bold text-base">Notifications</h3>
              <div className="flex items-center gap-2">
                {unreadNotifications > 0 && <button onClick={markAllNotificationsRead} className="text-xs text-orange-600 font-semibold hover:underline">Mark all read</button>}
                <button onClick={() => setShowNotifications(false)} className="p-1 hover:bg-gray-100 rounded"><X className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center">
                  <Bell className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">No notifications yet</p>
                </div>
              ) : (
                notifications.map(n => (
                  <div key={n.id} className={`p-4 border-b border-gray-100 hover:bg-gray-50 ${!n.read ? 'bg-orange-50/40' : ''}`}>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="text-sm font-bold">{n.title}</h4>
                      {!n.read && <span className="w-2 h-2 bg-orange-500 rounded-full mt-1 flex-shrink-0"></span>}
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{n.body}</p>
                    <p className="text-xs text-gray-400">{n.date}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {showMessages && (
          <div className="absolute right-4 sm:right-8 top-16 w-[360px] max-w-[calc(100vw-2rem)] bg-white text-gray-900 shadow-2xl rounded-lg border border-gray-200 z-50">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
              <h3 className="font-bold text-base">Messages</h3>
              <button onClick={() => setShowMessages(false)} className="p-1 hover:bg-gray-100 rounded"><X className="w-4 h-4" /></button>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {messages.length === 0 ? (
                <div className="p-8 text-center">
                  <MessageCircle className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">No messages yet</p>
                </div>
              ) : (
                messages.map(m => (
                  <button key={m.id} onClick={() => { setOpenMessage(m); markMessageRead(m.id); setShowMessages(false); }} className={`w-full text-left p-4 border-b border-gray-100 hover:bg-gray-50 ${!m.read ? 'bg-orange-50/40' : ''}`}>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="text-sm font-bold">{m.from}</h4>
                      {!m.read && <span className="w-2 h-2 bg-orange-500 rounded-full mt-1 flex-shrink-0"></span>}
                    </div>
                    <p className="text-sm text-gray-600 truncate">{m.preview}</p>
                    <p className="text-xs text-gray-400 mt-1">{m.date}</p>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </nav>

      {activeTab === 'home' && (
        <>
          <div className="relative bg-[#0a0e1a] text-white overflow-hidden">
            <div className="absolute inset-0 opacity-30">
              <img src={HERO_IMAGE} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a] via-[#0a0e1a]/80 to-transparent"></div>
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
              <div className="max-w-3xl">
                <div className="inline-block px-3 py-1 bg-orange-500/20 text-orange-300 text-xs font-bold uppercase tracking-widest rounded mb-6">Built for Hoopers</div>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-6 uppercase tracking-tight">Find Your Game.<br/><span className="text-orange-500">Find The Hoop.</span></h1>
                <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">The all-in-one platform connecting players, parents, and coaches with elite camps, tournaments, and teams across the country.</p>

                <div className="flex gap-2 mb-10 max-w-xl">
                  <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="text" placeholder="Search camps, tournaments, teams..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-white text-gray-900 placeholder-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
                  </div>
                  <button onClick={() => setActiveTab('find')} className="px-6 sm:px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wide rounded transition">Search</button>
                </div>

                <div className="grid grid-cols-3 gap-6 max-w-xl">
                  <div><p className="text-3xl sm:text-4xl font-black text-orange-500">2,847</p><p className="text-xs sm:text-sm text-gray-400 mt-1 uppercase tracking-wide">Programs</p></div>
                  <div><p className="text-3xl sm:text-4xl font-black text-orange-500">48</p><p className="text-xs sm:text-sm text-gray-400 mt-1 uppercase tracking-wide">States</p></div>
                  <div><p className="text-3xl sm:text-4xl font-black text-orange-500">15K+</p><p className="text-xs sm:text-sm text-gray-400 mt-1 uppercase tracking-wide">Athletes</p></div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2 uppercase tracking-tight">Featured Programs</h2>
                <p className="text-gray-600">Top-rated camps, tournaments, and teams</p>
              </div>
              <button onClick={() => setActiveTab('find')} className="text-sm font-bold text-orange-600 hover:text-orange-700 uppercase tracking-wide flex items-center gap-1">View all <ChevronRight className="w-4 h-4" /></button>
            </div>

            <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
              {['camps', 'tournament', 'team'].map(cat => (
                <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-5 py-2.5 rounded text-sm font-bold uppercase tracking-wide whitespace-nowrap transition ${selectedCategory === cat ? 'bg-[#0a0e1a] text-white' : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-400'}`}>
                  {cat === 'tournament' ? 'Tournaments' : cat === 'team' ? 'Teams' : 'Camps'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {opportunities.filter(o => o.category === selectedCategory).slice(0, 6).map((program) => (
                <ProgramCard key={program.id} program={program} onClick={() => setSelectedCamp(program)} getMockImageUrl={getMockImageUrl} />
              ))}
            </div>
          </div>

          <div className="bg-white py-16 border-y border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 text-center mb-12 uppercase tracking-tight">Why FindTheHoop</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center p-6">
                  <div className="w-14 h-14 bg-orange-500 rounded flex items-center justify-center mx-auto mb-5">
                    <Trophy className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">Elite Programs</h3>
                  <p className="text-gray-600">Train with NBA players, college coaches, and top-rated instructors from across the nation.</p>
                </div>

                <div className="text-center p-6">
                  <div className="w-14 h-14 bg-orange-500 rounded flex items-center justify-center mx-auto mb-5">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">Local & National</h3>
                  <p className="text-gray-600">Affordable programs in your area or elite opportunities across all 50 states.</p>
                </div>

                <div className="text-center p-6">
                  <div className="w-14 h-14 bg-orange-500 rounded flex items-center justify-center mx-auto mb-5">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide">Community Driven</h3>
                  <p className="text-gray-600">Real reviews from players and parents. Connect with coaches. Find your team.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0a0e1a] py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 uppercase tracking-tight">Ready to Hoop?</h2>
              <p className="text-lg text-gray-400 mb-8">Join thousands of players, parents, and coaches finding their perfect program.</p>
              <button onClick={() => setActiveTab('find')} className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wide rounded transition">
                Explore Programs <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </>
      )}

      {activeTab === 'find' && (
        <>
          <div className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex gap-3 mb-5 flex-col sm:flex-row">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="text" placeholder="Search programs..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition" />
                </div>
                <button onClick={() => setShowFilters(!showFilters)} className="px-5 py-3 bg-[#0a0e1a] text-white text-sm font-bold uppercase tracking-wide rounded hover:bg-[#1a2030] transition flex items-center gap-2 whitespace-nowrap">
                  <Filter className="w-4 h-4" />
                  Filters
                </button>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {['camps', 'tournament', 'team'].map(cat => (
                  <button key={cat} onClick={() => { setSelectedCategory(cat); setSelectedCity('all'); }} className={`px-4 py-2 rounded text-sm font-bold uppercase tracking-wide whitespace-nowrap transition ${selectedCategory === cat ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                    {cat === 'tournament' ? 'Tournaments' : cat === 'team' ? 'Teams' : 'Camps'}
                  </button>
                ))}
              </div>
            </div>

            {showFilters && (
              <div className="border-t border-gray-200 bg-gray-50 px-4 sm:px-6 lg:px-8 py-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  <FilterSelect label="State" value={selectedState} onChange={(v) => { setSelectedState(v); setSelectedCity('all'); }} options={states.map(s => ({ id: s, label: stateLabels[s] || s }))} />
                  <FilterSelect label="City" value={selectedCity} onChange={setSelectedCity} options={uniqueCities.map(c => ({ id: c, label: c === 'all' ? 'All Cities' : c }))} />
                  <FilterSelect label="Age" value={selectedAge} onChange={setSelectedAge} options={ageRangeOptions.map(a => ({ id: a.id, label: a.label }))} />
                  <FilterSelect label="Month" value={selectedDate} onChange={setSelectedDate} options={dateRanges.map(d => ({ id: d.id, label: d.label }))} />
                  <FilterSelect label="Price" value={selectedPrice} onChange={setSelectedPrice} options={priceRanges.map(p => ({ id: p.id, label: p.label }))} />
                </div>
              </div>
            )}
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h2 className="text-2xl font-black text-gray-900 mb-1 uppercase tracking-tight">{filteredOpportunities.length} Programs</h2>
            <p className="text-gray-600 mb-8">{searchQuery ? `Results for "${searchQuery}"` : `Showing ${selectedCategory} in all locations`}</p>

            {filteredOpportunities.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredOpportunities.map((program) => (
                  <ProgramCard key={program.id} program={program} onClick={() => setSelectedCamp(program)} getMockImageUrl={getMockImageUrl} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
                <Zap className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">No Programs Found</h3>
                <p className="text-gray-600">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </>
      )}

      {activeTab === 'player-register' && (
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
            <h2 className="text-3xl font-black text-gray-900 mb-2 uppercase tracking-tight">Create Your Account</h2>
            <p className="text-gray-600 mb-6">Join FindTheHoop and connect to opportunities</p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              <button onClick={() => setRegisterRole('player')} className={`p-5 border-2 rounded-lg text-left transition ${registerRole === 'player' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-gray-400'}`}>
                <User className={`w-6 h-6 mb-2 ${registerRole === 'player' ? 'text-orange-600' : 'text-gray-500'}`} />
                <h3 className="font-bold text-gray-900 mb-1">Player</h3>
                <p className="text-sm text-gray-600">Find camps, tournaments, and teams</p>
              </button>
              <button onClick={() => setRegisterRole('coach')} className={`p-5 border-2 rounded-lg text-left transition ${registerRole === 'coach' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-gray-400'}`}>
                <Briefcase className={`w-6 h-6 mb-2 ${registerRole === 'coach' ? 'text-orange-600' : 'text-gray-500'}`} />
                <h3 className="font-bold text-gray-900 mb-1">Coach</h3>
                <p className="text-sm text-gray-600">Recruit players and manage your team</p>
              </button>
            </div>

            <form onSubmit={handleRegister} className="space-y-5">
              {registerRole === 'player' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input label="Full Name *" required value={playerForm.name} onChange={(v) => setPlayerForm({ ...playerForm, name: v })} placeholder="John Smith" />
                  <Input label="Email *" type="email" required value={playerForm.email} onChange={(v) => setPlayerForm({ ...playerForm, email: v })} placeholder="john@example.com" />
                  <Input label="Phone *" type="tel" required value={playerForm.phone} onChange={(v) => setPlayerForm({ ...playerForm, phone: v })} placeholder="555-123-4567" />
                  <Input label="Location *" required value={playerForm.location} onChange={(v) => setPlayerForm({ ...playerForm, location: v })} placeholder="City, State" />
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Position *</label>
                    <select required value={playerForm.position} onChange={(e) => setPlayerForm({ ...playerForm, position: e.target.value })} className="w-full px-4 py-3 border border-gray-300 rounded text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition">
                      <option value="">Select Position</option>
                      {positions.map(pos => <option key={pos} value={pos}>{pos}</option>)}
                    </select>
                  </div>
                  <Input label="Age *" type="number" required value={playerForm.age} onChange={(v) => setPlayerForm({ ...playerForm, age: v })} placeholder="14" />
                  <Input label="Height (inches) *" type="number" required value={playerForm.height} onChange={(v) => setPlayerForm({ ...playerForm, height: v })} placeholder="70" />
                  <Input label="Weight (lbs) *" type="number" required value={playerForm.weight} onChange={(v) => setPlayerForm({ ...playerForm, weight: v })} placeholder="180" />
                  <div className="sm:col-span-2">
                    <Input label="School" value={playerForm.school} onChange={(v) => setPlayerForm({ ...playerForm, school: v })} placeholder="High School Name" />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input label="Full Name *" required value={coachForm.name} onChange={(v) => setCoachForm({ ...coachForm, name: v })} placeholder="Coach John Smith" />
                  <Input label="Email *" type="email" required value={coachForm.email} onChange={(v) => setCoachForm({ ...coachForm, email: v })} placeholder="coach@team.com" />
                  <Input label="Phone *" type="tel" required value={coachForm.phone} onChange={(v) => setCoachForm({ ...coachForm, phone: v })} placeholder="555-123-4567" />
                  <Input label="Location *" required value={coachForm.location} onChange={(v) => setCoachForm({ ...coachForm, location: v })} placeholder="City, State" />
                  <Input label="Team / Organization *" required value={coachForm.team} onChange={(v) => setCoachForm({ ...coachForm, team: v })} placeholder="Carolina Hoops Elite" />
                  <Input label="Years of Experience *" type="number" required value={coachForm.experience} onChange={(v) => setCoachForm({ ...coachForm, experience: v })} placeholder="10" />
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-bold text-gray-900 mb-2">Coaching Bio</label>
                    <textarea value={coachForm.bio} onChange={(e) => setCoachForm({ ...coachForm, bio: e.target.value })} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition" placeholder="Tell us about your coaching background, philosophy, and notable achievements." />
                  </div>
                </div>
              )}

              <button type="submit" className="w-full py-4 px-6 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wide rounded transition">Create Account</button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'player-dashboard' && isLoggedIn && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1">
              <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-20">
                <div className="relative w-24 h-24 mx-auto mb-4 group">
                  {profilePicture ? (
                    <img src={profilePicture} alt="profile" className="w-24 h-24 rounded-full object-cover" />
                  ) : (
                    <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-3xl font-black text-white">
                      {currentName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <label className="absolute bottom-0 right-0 w-8 h-8 bg-[#0a0e1a] hover:bg-[#1a2030] rounded-full flex items-center justify-center cursor-pointer border-2 border-white">
                    <Camera className="w-4 h-4 text-white" />
                    <input type="file" accept="image/*" onChange={handleProfilePictureUpload} className="hidden" />
                  </label>
                </div>
                <h3 className="text-lg font-bold text-gray-900 text-center mb-1">{currentName}</h3>
                <p className="text-sm text-gray-600 text-center mb-4">
                  {playerProfile ? `${playerProfile.position} • ${playerProfile.age} yrs` : coachProfile ? `Coach • ${coachProfile.experience} yrs exp` : ''}
                </p>

                <div className="space-y-1 border-t border-gray-200 pt-4">
                  <button onClick={() => { setShowNotifications(true); setShowMessages(false); }} className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition">
                    <span className="flex items-center gap-2"><Bell className="w-4 h-4" /> Notifications</span>
                    {unreadNotifications > 0 && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">{unreadNotifications}</span>}
                  </button>
                  <button onClick={() => { setShowMessages(true); setShowNotifications(false); }} className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition">
                    <span className="flex items-center gap-2"><MessageCircle className="w-4 h-4" /> Messages</span>
                    {unreadMessages > 0 && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">{unreadMessages}</span>}
                  </button>
                </div>

                <div className="border-t border-gray-200 pt-3 mt-3">
                  <button onClick={() => { setPlayerProfile(null); setCoachProfile(null); setProfilePicture(null); setActiveTab('home'); }} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded transition">
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 space-y-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">{playerProfile ? 'Player Profile' : 'Coach Profile'}</h2>
                  {!editingProfile ? (
                    <button onClick={startEditProfile} className="flex items-center gap-1 px-3 py-1.5 text-sm font-bold text-orange-600 hover:bg-orange-50 rounded transition">
                      <Edit2 className="w-4 h-4" /> Edit
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={cancelEditProfile} className="px-3 py-1.5 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded transition">Cancel</button>
                      <button onClick={saveProfile} className="flex items-center gap-1 px-3 py-1.5 text-sm font-bold bg-orange-500 hover:bg-orange-600 text-white rounded transition">
                        <Check className="w-4 h-4" /> Save
                      </button>
                    </div>
                  )}
                </div>

                {playerProfile && !editingProfile && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <ProfileField label="Position" value={playerProfile.position} />
                    <ProfileField label="Height" value={`${playerProfile.height}"`} />
                    <ProfileField label="Weight" value={`${playerProfile.weight} lbs`} />
                    <ProfileField label="Age" value={playerProfile.age} />
                    <ProfileField label="Email" value={playerProfile.email} />
                    <ProfileField label="Phone" value={playerProfile.phone} />
                    <ProfileField label="Location" value={playerProfile.location} />
                    <ProfileField label="School" value={playerProfile.school || '—'} />
                  </div>
                )}
                {playerProfile && editingProfile && profileDraft && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Name" value={profileDraft.name} onChange={(v) => setProfileDraft({ ...profileDraft, name: v })} />
                    <Input label="Email" value={profileDraft.email} onChange={(v) => setProfileDraft({ ...profileDraft, email: v })} />
                    <Input label="Phone" value={profileDraft.phone} onChange={(v) => setProfileDraft({ ...profileDraft, phone: v })} />
                    <Input label="Location" value={profileDraft.location} onChange={(v) => setProfileDraft({ ...profileDraft, location: v })} />
                    <div>
                      <label className="block text-sm font-bold text-gray-900 mb-2">Position</label>
                      <select value={profileDraft.position} onChange={(e) => setProfileDraft({ ...profileDraft, position: e.target.value })} className="w-full px-4 py-3 border border-gray-300 rounded text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition">
                        {positions.map(pos => <option key={pos} value={pos}>{pos}</option>)}
                      </select>
                    </div>
                    <Input label="Age" type="number" value={profileDraft.age} onChange={(v) => setProfileDraft({ ...profileDraft, age: v })} />
                    <Input label="Height (in)" type="number" value={profileDraft.height} onChange={(v) => setProfileDraft({ ...profileDraft, height: v })} />
                    <Input label="Weight (lbs)" type="number" value={profileDraft.weight} onChange={(v) => setProfileDraft({ ...profileDraft, weight: v })} />
                    <div className="sm:col-span-2">
                      <Input label="School" value={profileDraft.school} onChange={(v) => setProfileDraft({ ...profileDraft, school: v })} />
                    </div>
                  </div>
                )}

                {coachProfile && !editingProfile && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <ProfileField label="Team" value={coachProfile.team} />
                    <ProfileField label="Experience" value={`${coachProfile.experience} yrs`} />
                    <ProfileField label="Location" value={coachProfile.location} />
                    <ProfileField label="Email" value={coachProfile.email} />
                    <ProfileField label="Phone" value={coachProfile.phone} />
                    <div className="col-span-2 sm:col-span-3">
                      <ProfileField label="Bio" value={coachProfile.bio || '—'} />
                    </div>
                  </div>
                )}
                {coachProfile && editingProfile && coachDraft && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Name" value={coachDraft.name} onChange={(v) => setCoachDraft({ ...coachDraft, name: v })} />
                    <Input label="Email" value={coachDraft.email} onChange={(v) => setCoachDraft({ ...coachDraft, email: v })} />
                    <Input label="Phone" value={coachDraft.phone} onChange={(v) => setCoachDraft({ ...coachDraft, phone: v })} />
                    <Input label="Location" value={coachDraft.location} onChange={(v) => setCoachDraft({ ...coachDraft, location: v })} />
                    <Input label="Team" value={coachDraft.team} onChange={(v) => setCoachDraft({ ...coachDraft, team: v })} />
                    <Input label="Experience (yrs)" type="number" value={coachDraft.experience} onChange={(v) => setCoachDraft({ ...coachDraft, experience: v })} />
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-bold text-gray-900 mb-2">Bio</label>
                      <textarea value={coachDraft.bio} onChange={(e) => setCoachDraft({ ...coachDraft, bio: e.target.value })} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition" />
                    </div>
                  </div>
                )}
              </div>

              {playerProfile && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">Player Stats</h2>
                    {!editingStats ? (
                      <button onClick={startEditStats} className="flex items-center gap-1 px-3 py-1.5 text-sm font-bold text-orange-600 hover:bg-orange-50 rounded transition">
                        <Edit2 className="w-4 h-4" /> Edit
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <button onClick={cancelEditStats} className="px-3 py-1.5 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded transition">Cancel</button>
                        <button onClick={saveStats} className="flex items-center gap-1 px-3 py-1.5 text-sm font-bold bg-orange-500 hover:bg-orange-600 text-white rounded transition">
                          <Check className="w-4 h-4" /> Save
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {(['pointsPerGame', 'assistsPerGame', 'reboundsPerGame', 'fieldGoalPercent'] as const).map((key) => {
                      const labels: Record<string, string> = {
                        pointsPerGame: 'PTS/G', assistsPerGame: 'AST/G', reboundsPerGame: 'REB/G', fieldGoalPercent: 'FG %',
                      };
                      return editingStats ? (
                        <div key={key}>
                          <label className="block text-xs font-bold text-gray-600 mb-2 uppercase">{labels[key]}</label>
                          <input type="number" value={statsDraft[key]} onChange={(e) => setStatsDraft({ ...statsDraft, [key]: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded text-gray-900 focus:outline-none focus:border-orange-500" placeholder="0" />
                        </div>
                      ) : (
                        <div key={key} className="bg-gray-50 rounded p-4">
                          <p className="text-xs font-bold text-gray-600 uppercase mb-1">{labels[key]}</p>
                          <p className="text-2xl font-black text-gray-900">{playerStats[key] || '—'}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h2 className="text-xl font-black text-gray-900 mb-5 uppercase tracking-tight">Film & Highlights</h2>
                <label className="block border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition cursor-pointer">
                  <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-900 font-bold mb-1">Upload Game Footage</p>
                  <p className="text-sm text-gray-600 mb-4">Click to add highlight reels and game film</p>
                  <input type="file" onChange={(e) => { if (e.target.files?.[0]) setPlayerFilm([...playerFilm, e.target.files[0].name]); }} className="hidden" />
                  <span className="inline-block px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold uppercase tracking-wide rounded transition">
                    Choose Files
                  </span>
                </label>

                {playerFilm.length > 0 && (
                  <div className="mt-5 space-y-2">
                    {playerFilm.map((film, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded">
                        <Play className="w-5 h-5 text-orange-600" />
                        <span className="text-gray-900 text-sm flex-1 truncate">{film}</span>
                        <button onClick={() => setPlayerFilm(playerFilm.filter((_, i) => i !== idx))} className="text-gray-400 hover:text-red-600 p-1"><X className="w-4 h-4" /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {playerProfile && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h2 className="text-xl font-black text-gray-900 mb-5 uppercase tracking-tight">Teams Looking for {playerProfile.position}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {opportunities.filter(o => o.category === 'team').slice(0, 4).map((team) => (
                      <div key={team.id} className="border border-gray-200 rounded-lg p-4 hover:border-orange-500 transition">
                        <h3 className="font-bold text-gray-900 mb-1">{team.name}</h3>
                        <p className="text-sm text-gray-600 mb-3">{team.organization}</p>
                        <div className="flex gap-2">
                          <button className="flex-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-bold uppercase rounded transition">Follow</button>
                          <button className="flex-1 px-3 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold uppercase rounded transition">Message</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {selectedCamp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto" onClick={() => setSelectedCamp(null)}>
          <div className="bg-white rounded-lg max-w-3xl w-full my-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-72 overflow-hidden rounded-t-lg">
              <img src={getMockImageUrl(selectedCamp.id)} alt={selectedCamp.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <button onClick={() => setSelectedCamp(null)} className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded-full text-gray-900 shadow transition" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="inline-block px-2 py-1 bg-orange-500 text-white text-xs font-bold uppercase tracking-wide rounded mb-2">{selectedCamp.category}</span>
                <h2 className="text-3xl font-black text-white uppercase tracking-tight">{selectedCamp.name}</h2>
                <p className="text-orange-300 font-semibold">{selectedCamp.organization}</p>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Location</p>
                  <p className="text-sm font-bold text-gray-900">{selectedCamp.city}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Dates</p>
                  <p className="text-sm font-bold text-gray-900">{selectedCamp.startDate}–{selectedCamp.endDate}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Price</p>
                  <p className="text-sm font-bold text-orange-600">{selectedCamp.price}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Level</p>
                  <p className="text-sm font-bold text-gray-900">{selectedCamp.level}</p>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-lg p-5 mb-6">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3">Contact</h3>
                <div className="space-y-2">
                  <a href={`tel:${selectedCamp.contactNumber}`} className="flex items-center gap-3 p-2 hover:bg-orange-100 rounded transition">
                    <Phone className="w-4 h-4 text-orange-600" />
                    <span className="text-sm text-gray-900 font-semibold">{selectedCamp.contactNumber}</span>
                  </a>
                  <a href={`mailto:${selectedCamp.contactEmail}`} className="flex items-center gap-3 p-2 hover:bg-orange-100 rounded transition">
                    <Mail className="w-4 h-4 text-orange-600" />
                    <span className="text-sm text-gray-900 font-semibold">{selectedCamp.contactEmail}</span>
                  </a>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-2">Program Overview</h3>
                <p className="text-gray-700 leading-relaxed text-sm">{selectedCamp.campDetails}</p>
              </div>

              <div className="border-t border-gray-200 pt-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Reviews ({programReviews(selectedCamp.id).length})</h3>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= Math.round(selectedCamp.rating) ? 'fill-orange-500 text-orange-500' : 'text-gray-300'}`} />)}
                    <span className="ml-2 text-sm font-bold text-gray-900">{selectedCamp.rating.toFixed(1)}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-5 max-h-64 overflow-y-auto">
                  {programReviews(selectedCamp.id).length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-4">No reviews yet. Be the first to share your experience.</p>
                  ) : (
                    programReviews(selectedCamp.id).map(r => (
                      <div key={r.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-bold text-gray-900 text-sm">{r.author}</p>
                            <p className="text-xs text-gray-500">{r.authorRole} • {r.date}</p>
                          </div>
                          <div className="flex items-center gap-0.5">
                            {[1,2,3,4,5].map(s => <Star key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? 'fill-orange-500 text-orange-500' : 'text-gray-300'}`} />)}
                          </div>
                        </div>
                        <p className="text-sm text-gray-700">{r.text}</p>
                      </div>
                    ))
                  )}
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 text-sm mb-3">Write a Review</h4>
                  <div className="flex flex-wrap gap-3 mb-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1 uppercase">Rating</label>
                      <div className="flex items-center gap-1">
                        {[1,2,3,4,5].map(s => (
                          <button key={s} type="button" onClick={() => setNewReviewRating(s)}>
                            <Star className={`w-6 h-6 ${s <= newReviewRating ? 'fill-orange-500 text-orange-500' : 'text-gray-300'}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1 uppercase">I am a</label>
                      <select value={newReviewRole} onChange={(e) => setNewReviewRole(e.target.value as 'Player' | 'Parent' | 'Coach')} className="px-3 py-2 border border-gray-300 rounded text-sm text-gray-900 focus:outline-none focus:border-orange-500">
                        <option value="Player">Player</option>
                        <option value="Parent">Parent</option>
                        <option value="Coach">Coach</option>
                      </select>
                    </div>
                  </div>
                  <textarea value={newReviewText} onChange={(e) => setNewReviewText(e.target.value)} rows={3} placeholder="Share your experience with this program..." className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-gray-900 focus:outline-none focus:border-orange-500 mb-3" />
                  <button onClick={submitReview} disabled={!newReviewText.trim()} className="px-5 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-bold uppercase tracking-wide rounded transition">Submit Review</button>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setSelectedCamp(null)} className="flex-1 py-3 px-6 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold uppercase tracking-wide rounded transition">Close</button>
                <button onClick={() => { setSelectedCamp(null); if (!isLoggedIn) setActiveTab('player-register'); }} className="flex-1 py-3 px-6 bg-orange-500 hover:bg-orange-600 text-white font-bold uppercase tracking-wide rounded transition">Register Now</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {openMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setOpenMessage(null)}>
          <div className="bg-white rounded-lg max-w-lg w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-200">
              <div>
                <h3 className="font-bold text-gray-900">{openMessage.from}</h3>
                <p className="text-xs text-gray-500">{openMessage.date}</p>
              </div>
              <button onClick={() => setOpenMessage(null)} className="p-1 hover:bg-gray-100 rounded"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5">
              <p className="text-gray-700 mb-5 leading-relaxed">{openMessage.body}</p>
              <textarea value={replyText} onChange={(e) => setReplyText(e.target.value)} rows={3} placeholder="Type your reply..." className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-gray-900 focus:outline-none focus:border-orange-500 mb-3" />
              <div className="flex gap-2">
                <button onClick={() => setOpenMessage(null)} className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 text-sm font-bold uppercase rounded">Close</button>
                <button onClick={sendReply} disabled={!replyText.trim()} className="flex-1 px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-bold uppercase rounded flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-[#0a0e1a] text-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🏀</span>
                <span className="text-lg font-extrabold uppercase tracking-tight">FindTheHoop</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">The all-in-one platform for finding basketball camps, tournaments, and teams nationwide.</p>
            </div>

            <div>
              <h4 className="font-bold text-sm mb-3 uppercase tracking-wide">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => { setActiveTab('home'); setSelectedCamp(null); }} className="text-gray-400 hover:text-orange-400 transition">Home</button></li>
                <li><button onClick={() => { setActiveTab('find'); setSelectedCamp(null); }} className="text-gray-400 hover:text-orange-400 transition">Find Programs</button></li>
                <li><button onClick={() => { setActiveTab('player-register'); setSelectedCamp(null); }} className="text-gray-400 hover:text-orange-400 transition">Sign Up</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-sm mb-3 uppercase tracking-wide">Contact</h4>
              <div className="space-y-2 text-sm">
                <a href="tel:1-800-HOOPS-88" className="flex items-center gap-2 text-gray-400 hover:text-orange-400 transition">
                  <Phone className="w-4 h-4" /> 1-800-HOOPS-88
                </a>
                <a href="mailto:support@findthehoop.com" className="flex items-center gap-2 text-gray-400 hover:text-orange-400 transition">
                  <Mail className="w-4 h-4" /> support@findthehoop.com
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-[#1a2030] pt-6 text-center text-gray-500 text-sm">
            <p>© 2026 FindTheHoop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProgramCard({ program, onClick, getMockImageUrl }: { program: Opportunity; onClick: () => void; getMockImageUrl: (id: number) => string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer group" onClick={onClick}>
      <div className="relative h-44 overflow-hidden">
        <img src={getMockImageUrl(program.id)} alt={program.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        <div className="absolute top-3 left-3">
          <span className="inline-block px-2 py-1 bg-orange-500 text-white text-[10px] font-bold uppercase tracking-wide rounded">{program.level}</span>
        </div>
        <div className="absolute top-3 right-3 bg-white/95 px-2 py-1 rounded flex items-center gap-1">
          <Star className="w-3 h-3 fill-orange-500 text-orange-500" />
          <span className="text-xs font-bold text-gray-900">{program.rating}</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-base font-bold text-gray-900 mb-1 line-clamp-1">{program.name}</h3>
        <p className="text-sm text-orange-600 font-semibold mb-3 line-clamp-1">{program.organization}</p>

        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <MapPin className="w-3.5 h-3.5 text-gray-400" />
            <span className="truncate">{program.city}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>{program.startDate} – {program.endDate}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="w-3.5 h-3.5 text-gray-400" />
            <span className="font-bold text-gray-900">{program.price}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex gap-1 flex-wrap">
            {program.ageRanges.slice(0, 2).map(age => (
              <span key={age} className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-semibold">{age}</span>
            ))}
          </div>
          <span className="text-xs text-gray-500">{program.reviews} reviews</span>
        </div>
      </div>
    </div>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{label}</p>
      <p className="text-sm font-bold text-gray-900 break-words">{value}</p>
    </div>
  );
}

function Input({ label, value, onChange, type = 'text', required, placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-900 mb-2">{label}</label>
      <input type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full px-4 py-3 border border-gray-300 rounded text-gray-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition" />
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { id: string; label: string }[] }) {
  return (
    <div>
      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm text-gray-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 bg-white">
        {options.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    </div>
  );
}
