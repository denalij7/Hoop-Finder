import { useState, useMemo } from 'react';
import { Search, MapPin, Calendar, Users, Trophy, Zap, ChevronRight, Filter, X, DollarSign, Phone, Mail, Upload, Bell, MessageCircle, LogOut, Menu, Play } from 'lucide-react';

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

  const [playerForm, setPlayerForm] = useState<PlayerForm>({
    name: '', email: '', phone: '', location: '', position: '', height: '', weight: '', age: '', school: '', experience: '',
  });
  const [playerProfile, setPlayerProfile] = useState<PlayerForm | null>(null);
  const [playerFilm, setPlayerFilm] = useState<string[]>([]);
  const [playerStats, setPlayerStats] = useState({
    pointsPerGame: '',
    assistsPerGame: '',
    reboundsPerGame: '',
    fieldGoalPercent: '',
  });

  const getMockImageUrl = (id: number) => {
    const images = [
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop',
      'https://images.unsplash.com/photo-1546519638-68711109f54a?w=500&h=300&fit=crop',
      'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=500&h=300&fit=crop',
      'https://images.unsplash.com/photo-1515594185281-09b6a6ff60ca?w=500&h=300&fit=crop',
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop',
      'https://images.unsplash.com/photo-1546519638-68711109f54a?w=500&h=300&fit=crop',
    ];
    return images[id % images.length];
  };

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

  const handlePlayerRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setPlayerProfile(playerForm);
    setActiveTab('player-dashboard');
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setActiveTab('home'); setSelectedCamp(null); }}>
              <span className="text-3xl">🏀</span>
              <span className="text-2xl font-bold text-gray-900 hidden sm:inline">FindTheHoop</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => setActiveTab('home')} className={`font-semibold transition ${activeTab === 'home' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>Home</button>
              <button onClick={() => setActiveTab('find')} className={`font-semibold transition ${activeTab === 'find' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>Find Programs</button>
              {!playerProfile && <button onClick={() => setActiveTab('player-register')} className={`font-semibold transition ${activeTab === 'player-register' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>Register</button>}
              {playerProfile && <button onClick={() => setActiveTab('player-dashboard')} className={`font-semibold transition ${activeTab === 'player-dashboard' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>Dashboard</button>}
            </div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu className="w-6 h-6 text-gray-900" />
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <button onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Home</button>
              <button onClick={() => { setActiveTab('find'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Find Programs</button>
              {!playerProfile && <button onClick={() => { setActiveTab('player-register'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Register</button>}
              {playerProfile && <button onClick={() => { setActiveTab('player-dashboard'); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Dashboard</button>}
            </div>
          )}
        </div>
      </nav>

      {activeTab === 'home' && (
        <>
          <div className="relative bg-gradient-to-r from-orange-50 to-red-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-6">Find Your Perfect Basketball Program</h1>
                  <p className="text-lg sm:text-xl text-gray-700 mb-8 leading-relaxed">Connect with elite camps, competitive tournaments, and team opportunities. Train with NBA players, college coaches, and passionate local instructors.</p>

                  <div className="flex gap-2 mb-8">
                    <div className="flex-1 relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="text" placeholder="Search camps, tournaments, teams..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" />
                    </div>
                    <button onClick={() => setActiveTab('find')} className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-lg hover:shadow-lg transition">Search</button>
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                    <div><p className="text-3xl sm:text-4xl font-bold text-orange-600">2,847</p><p className="text-sm sm:text-base text-gray-700 mt-2">Active Programs</p></div>
                    <div><p className="text-3xl sm:text-4xl font-bold text-orange-600">48</p><p className="text-sm sm:text-base text-gray-700 mt-2">US States</p></div>
                    <div><p className="text-3xl sm:text-4xl font-bold text-orange-600">15K+</p><p className="text-sm sm:text-base text-gray-700 mt-2">Young Athletes</p></div>
                  </div>
                </div>

                <div className="hidden md:block">
                  <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
                    <img src={getMockImageUrl(1)} alt="Basketball Training" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <Play className="w-24 h-24 text-white opacity-80" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Featured Programs</h2>
              <p className="text-xl text-gray-700">Explore top-rated camps, tournaments, and teams</p>
            </div>

            <div className="flex gap-4 mb-12 overflow-x-auto pb-2">
              {['camps', 'tournament', 'team'].map(cat => (
                <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-6 py-3 rounded-full font-bold whitespace-nowrap transition ${selectedCategory === cat ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                  {cat === 'tournament' ? '🏆 Tournaments' : cat === 'team' ? '👥 Teams' : '🏕️ Camps'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {opportunities.filter(o => o.category === selectedCategory).slice(0, 6).map((program) => (
                <div key={program.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition cursor-pointer" onClick={() => setSelectedCamp(program)}>
                  <div className="relative h-40 overflow-hidden">
                    <img src={getMockImageUrl(program.id)} alt={program.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900 flex-1">{program.name}</h3>
                      <span className="text-sm font-bold text-orange-600">{program.rating}⭐</span>
                    </div>

                    <p className="text-sm text-orange-600 font-semibold mb-4">{program.organization}</p>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-gray-700">
                        <MapPin className="w-4 h-4 text-orange-500" />
                        <span className="text-sm">{program.city}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700">
                        <Calendar className="w-4 h-4 text-orange-500" />
                        <span className="text-sm">{program.startDate} - {program.endDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-700">
                        <DollarSign className="w-4 h-4 text-orange-500" />
                        <span className="text-sm font-semibold text-orange-600">{program.price}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 mb-6">
                      {program.ageRanges.slice(0, 2).map(age => (
                        <span key={age} className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-semibold">{age}</span>
                      ))}
                    </div>

                    <button className="w-full py-3 px-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-lg hover:shadow-lg transition">View Details</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button onClick={() => setActiveTab('find')} className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition">
                View All Programs
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 text-center mb-16">Why Choose FindTheHoop?</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Trophy className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Elite Programs</h3>
                  <p className="text-lg text-gray-700">Train with NBA players, college coaches, and top-rated instructors from across the nation.</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <MapPin className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Local & National</h3>
                  <p className="text-lg text-gray-700">Find affordable programs in your area or explore opportunities across all 50 states.</p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Community Driven</h3>
                  <p className="text-lg text-gray-700">Read real reviews, connect with coaches, and join a vibrant basketball community.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-red-500 py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Ready to Find Your Perfect Basketball Program?</h2>
              <p className="text-xl text-white mb-10 opacity-90">Start your journey today with thousands of programs available nationwide.</p>
              <button onClick={() => setActiveTab('find')} className="inline-flex items-center gap-2 px-10 py-4 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 transition text-lg">
                Explore Programs
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </>
      )}

      {activeTab === 'find' && (
        <>
          <div className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex gap-4 mb-6 flex-col sm:flex-row">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="text" placeholder="Search programs..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" />
                </div>
                <button onClick={() => setShowFilters(!showFilters)} className="px-6 py-3 bg-gray-200 text-gray-900 font-bold rounded-lg hover:bg-gray-300 transition flex items-center gap-2 whitespace-nowrap">
                  <Filter className="w-5 h-5" />
                  Filters
                </button>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2">
                {['camps', 'tournament', 'team'].map(cat => (
                  <button key={cat} onClick={() => { setSelectedCategory(cat); setSelectedCity('all'); }} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap transition ${selectedCategory === cat ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                    {cat === 'tournament' ? '🏆 Tournaments' : cat === 'team' ? '👥 Teams' : '🏕️ Camps'}
                  </button>
                ))}
              </div>
            </div>

            {showFilters && (
              <div className="border-t border-gray-200 bg-gray-50 px-4 sm:px-6 lg:px-8 py-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">State</label>
                    <select value={selectedState} onChange={(e) => { setSelectedState(e.target.value); setSelectedCity('all'); }} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-orange-500">
                      {states.map(state => (
                        <option key={state} value={state}>{stateLabels[state] || state}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">City</label>
                    <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-orange-500">
                      {uniqueCities.map(city => (
                        <option key={city} value={city}>{city === 'all' ? 'All Cities' : city}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Age</label>
                    <select value={selectedAge} onChange={(e) => setSelectedAge(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-orange-500">
                      {ageRangeOptions.map(age => (
                        <option key={age.id} value={age.id}>{age.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Month</label>
                    <select value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-orange-500">
                      {dateRanges.map(date => (
                        <option key={date.id} value={date.id}>{date.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Price</label>
                    <select value={selectedPrice} onChange={(e) => setSelectedPrice(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-orange-500">
                      {priceRanges.map(price => (
                        <option key={price.id} value={price.id}>{price.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{filteredOpportunities.length} Programs Found</h2>
            <p className="text-lg text-gray-700 mb-8">{searchQuery ? `Results for "${searchQuery}"` : `Showing ${selectedCategory} in all locations`}</p>

            {filteredOpportunities.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredOpportunities.map((program) => (
                  <div key={program.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition cursor-pointer" onClick={() => setSelectedCamp(program)}>
                    <div className="relative h-40 overflow-hidden">
                      <img src={getMockImageUrl(program.id)} alt={program.name} className="w-full h-full object-cover" />
                    </div>

                    <div className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-bold text-gray-900 flex-1">{program.name}</h3>
                        <span className="text-sm font-bold text-orange-600">{program.rating}⭐</span>
                      </div>

                      <p className="text-sm font-semibold text-orange-600 mb-4">{program.organization}</p>

                      <div className="space-y-2 mb-6">
                        <div className="flex items-center gap-2 text-gray-700 text-sm">
                          <MapPin className="w-4 h-4 text-orange-500" />
                          {program.city}
                        </div>
                        <div className="flex items-center gap-2 text-gray-700 text-sm">
                          <Calendar className="w-4 h-4 text-orange-500" />
                          {program.startDate} - {program.endDate}
                        </div>
                        <div className="flex items-center gap-2 text-gray-700 text-sm">
                          <DollarSign className="w-4 h-4 text-orange-500" />
                          <span className="font-bold text-orange-600">{program.price}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 mb-6 flex-wrap">
                        {program.ageRanges.slice(0, 2).map(age => (
                          <span key={age} className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-semibold">{age}</span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-orange-600">{program.reviews} reviews</span>
                        <span className="text-sm font-bold text-gray-700">{program.rating}⭐</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Zap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Programs Found</h3>
                <p className="text-lg text-gray-700">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </>
      )}

      {activeTab === 'player-register' && (
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white border border-gray-200 rounded-xl p-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Player Registration</h2>
            <p className="text-lg text-gray-700 mb-8">Create your profile and discover basketball opportunities</p>

            <form onSubmit={handlePlayerRegister} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Full Name *</label>
                  <input type="text" required value={playerForm.name} onChange={(e) => setPlayerForm({...playerForm, name: e.target.value})} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" placeholder="John Smith" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Email *</label>
                  <input type="email" required value={playerForm.email} onChange={(e) => setPlayerForm({...playerForm, email: e.target.value})} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" placeholder="john@example.com" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Phone *</label>
                  <input type="tel" required value={playerForm.phone} onChange={(e) => setPlayerForm({...playerForm, phone: e.target.value})} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" placeholder="555-123-4567" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Location *</label>
                  <input type="text" required value={playerForm.location} onChange={(e) => setPlayerForm({...playerForm, location: e.target.value})} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" placeholder="City, State" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Position *</label>
                  <select required value={playerForm.position} onChange={(e) => setPlayerForm({...playerForm, position: e.target.value})} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-orange-500 transition">
                    <option value="">Select Position</option>
                    {positions.map(pos => (
                      <option key={pos} value={pos}>{pos}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Age *</label>
                  <input type="number" required min="6" max="18" value={playerForm.age} onChange={(e) => setPlayerForm({...playerForm, age: e.target.value})} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" placeholder="14" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Height (inches) *</label>
                  <input type="number" required min="40" max="84" value={playerForm.height} onChange={(e) => setPlayerForm({...playerForm, height: e.target.value})} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" placeholder="70" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Weight (lbs) *</label>
                  <input type="number" required min="50" max="350" value={playerForm.weight} onChange={(e) => setPlayerForm({...playerForm, weight: e.target.value})} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" placeholder="180" />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-gray-900 mb-2">School</label>
                  <input type="text" value={playerForm.school} onChange={(e) => setPlayerForm({...playerForm, school: e.target.value})} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition" placeholder="High School Name" />
                </div>
              </div>

              <button type="submit" className="w-full py-4 px-6 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-lg rounded-lg hover:shadow-lg transition">Create My Profile</button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'player-dashboard' && playerProfile && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="md:col-span-1">
              <div className="bg-white border border-gray-200 rounded-xl p-6 sticky top-20">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-gray-900 text-center mb-2">{playerProfile.name}</h3>
                <p className="text-sm text-gray-700 text-center mb-4">{playerProfile.position} • {playerProfile.age} yrs</p>

                <div className="space-y-2 mb-6 border-t border-gray-200 pt-4">
                  <button className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition">
                    <Bell className="w-5 h-5" /> Notifications
                  </button>
                  <button className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition">
                    <MessageCircle className="w-5 h-5" /> Messages
                  </button>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <button onClick={() => { setPlayerProfile(null); setActiveTab('home'); }} className="w-full flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded transition">
                    <LogOut className="w-5 h-5" /> Logout
                  </button>
                </div>
              </div>
            </div>

            <div className="md:col-span-3 space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Player Profile</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div><p className="text-gray-700 font-semibold">Position</p><p className="text-gray-900 font-bold text-lg">{playerProfile.position}</p></div>
                  <div><p className="text-gray-700 font-semibold">Height</p><p className="text-gray-900 font-bold text-lg">{playerProfile.height}"</p></div>
                  <div><p className="text-gray-700 font-semibold">Weight</p><p className="text-gray-900 font-bold text-lg">{playerProfile.weight} lbs</p></div>
                  <div><p className="text-gray-700 font-semibold">Age</p><p className="text-gray-900 font-bold text-lg">{playerProfile.age}</p></div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Player Stats</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-bold text-gray-700 mb-2 block">Points/Game</label>
                    <input type="number" value={playerStats.pointsPerGame} onChange={(e) => setPlayerStats({...playerStats, pointsPerGame: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-orange-500" placeholder="0" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700 mb-2 block">Assists/Game</label>
                    <input type="number" value={playerStats.assistsPerGame} onChange={(e) => setPlayerStats({...playerStats, assistsPerGame: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-orange-500" placeholder="0" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700 mb-2 block">Rebounds/Game</label>
                    <input type="number" value={playerStats.reboundsPerGame} onChange={(e) => setPlayerStats({...playerStats, reboundsPerGame: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-orange-500" placeholder="0" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700 mb-2 block">FG %</label>
                    <input type="number" value={playerStats.fieldGoalPercent} onChange={(e) => setPlayerStats({...playerStats, fieldGoalPercent: e.target.value})} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:border-orange-500" placeholder="0" />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Film & Highlights</h2>
                <label className="block border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-900 font-bold mb-2">Upload Your Highlights</p>
                  <p className="text-sm text-gray-700 mb-4">Click to select your game footage files</p>
                  <input type="file" onChange={(e) => { if (e.target.files?.[0]) setPlayerFilm([...playerFilm, e.target.files[0].name]); }} className="hidden" />
                  <span className="inline-block px-6 py-2 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition">
                    Choose Files
                  </span>
                </label>

                {playerFilm.length > 0 && (
                  <div className="mt-6 space-y-2">
                    <h3 className="font-bold text-gray-900 mb-3">Uploaded Files:</h3>
                    {playerFilm.map((film, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Play className="w-5 h-5 text-orange-600" />
                        <span className="text-gray-900">{film}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Teams Looking for {playerProfile.position}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {opportunities.filter(o => o.category === 'team').slice(0, 4).map((team) => (
                    <div key={team.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition">
                      <h3 className="font-bold text-gray-900 mb-2">{team.name}</h3>
                      <p className="text-sm text-gray-700 mb-3">{team.organization}</p>
                      <div className="flex gap-2">
                        <button className="flex-1 px-3 py-2 bg-orange-100 text-orange-700 font-bold rounded hover:bg-orange-200 transition text-sm">Follow</button>
                        <button className="flex-1 px-3 py-2 bg-blue-100 text-blue-700 font-bold rounded hover:bg-blue-200 transition text-sm">Message</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedCamp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-xl max-w-2xl w-full my-8">
            <div className="relative h-64 overflow-hidden">
              <img src={getMockImageUrl(selectedCamp.id)} alt={selectedCamp.name} className="w-full h-full object-cover" />
              <button onClick={() => setSelectedCamp(null)} className="absolute top-4 right-4 p-2 bg-white rounded-full text-gray-900 hover:bg-gray-100 transition">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedCamp.name}</h2>
              <p className="text-xl font-semibold text-orange-600 mb-6">{selectedCamp.organization}</p>

              <div className="bg-orange-50 border border-orange-300 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <a href={`tel:${selectedCamp.contactNumber}`} className="w-full text-left flex items-center gap-3 p-3 hover:bg-orange-100 rounded transition">
                    <Phone className="w-5 h-5 text-orange-600" />
                    <span className="text-gray-900 font-semibold">{selectedCamp.contactNumber}</span>
                  </a>
                  <a href={`mailto:${selectedCamp.contactEmail}`} className="w-full text-left flex items-center gap-3 p-3 hover:bg-orange-100 rounded transition">
                    <Mail className="w-5 h-5 text-orange-600" />
                    <span className="text-gray-900 font-semibold">{selectedCamp.contactEmail}</span>
                  </a>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Program Overview</h3>
                <p className="text-gray-700 leading-relaxed">{selectedCamp.campDetails}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 font-semibold">Dates</p>
                  <p className="text-gray-900">{selectedCamp.startDate} - {selectedCamp.endDate}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 font-semibold">Price</p>
                  <p className="text-gray-900 font-bold text-orange-600">{selectedCamp.price}</p>
                </div>
              </div>

              <button onClick={() => { setSelectedCamp(null); setActiveTab('player-register'); }} className="w-full py-4 px-6 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-lg hover:shadow-lg transition">
                Register for This Program
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-lg mb-4">How It Works</h4>
              <p className="text-gray-400 mb-4">FindTheHoop makes it easy: search our database of 2,847+ programs nationwide, filter by age, location, and budget, view detailed information with real photos and contact details, and register directly with camps and teams.</p>
              <p className="text-gray-400">Create a player profile to get matched with teams that need your position and skill level.</p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><button onClick={() => { setActiveTab('home'); setSelectedCamp(null); }} className="hover:text-orange-400 transition">Home</button></li>
                <li><button onClick={() => { setActiveTab('find'); setSelectedCamp(null); }} className="hover:text-orange-400 transition">Find Programs</button></li>
                <li><button onClick={() => { setActiveTab('player-register'); setSelectedCamp(null); }} className="hover:text-orange-400 transition">Register</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Contact Us</h4>
              <div className="space-y-2">
                <a href="tel:1-800-HOOPS-88" className="flex items-center gap-2 hover:text-orange-400 transition">
                  <Phone className="w-5 h-5" /> 1-800-HOOPS-88
                </a>
                <a href="mailto:support@findthehoop.com" className="flex items-center gap-2 hover:text-orange-400 transition">
                  <Mail className="w-5 h-5" /> support@findthehoop.com
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>© 2026 FindTheHoop. Helping young athletes find their perfect program. 🏀</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
