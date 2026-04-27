export type Opportunity = {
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
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Elite';
  ageRanges: string[];
  description: string;
  rating: number;
  reviews: number;
  category: 'camps' | 'tournament' | 'team';
  image?: string;
};

export type Review = {
  id: string;
  programId: number;
  author: string;
  authorRole: 'Player' | 'Parent' | 'Coach';
  rating: number;
  date: string;
  text: string;
};

export type MockUser = {
  id: string;
  name: string;
  role: 'Player' | 'Coach' | 'Director';
  detail: string;
  city: string;
  state: string;
  position?: string;
  team?: string;
};

export type Message = {
  id: string;
  threadId: string;
  fromUserId: string;
  fromName: string;
  toUserId: string;
  toName: string;
  subject: string;
  body: string;
  date: string;
  read: boolean;
  liked: boolean;
};

export const US_STATES: { code: string; name: string; cities: string[] }[] = [
  { code: 'AL', name: 'Alabama', cities: ['Birmingham', 'Montgomery', 'Mobile', 'Huntsville', 'Tuscaloosa'] },
  { code: 'AK', name: 'Alaska', cities: ['Anchorage', 'Fairbanks', 'Juneau'] },
  { code: 'AZ', name: 'Arizona', cities: ['Phoenix', 'Tucson', 'Mesa', 'Scottsdale', 'Chandler'] },
  { code: 'AR', name: 'Arkansas', cities: ['Little Rock', 'Fayetteville', 'Fort Smith', 'Bentonville'] },
  { code: 'CA', name: 'California', cities: ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento', 'Oakland', 'San Jose', 'Long Beach', 'Compton', 'Inglewood'] },
  { code: 'CO', name: 'Colorado', cities: ['Denver', 'Colorado Springs', 'Boulder', 'Aurora', 'Fort Collins'] },
  { code: 'CT', name: 'Connecticut', cities: ['Hartford', 'New Haven', 'Stamford', 'Bridgeport'] },
  { code: 'DE', name: 'Delaware', cities: ['Wilmington', 'Dover', 'Newark'] },
  { code: 'FL', name: 'Florida', cities: ['Miami', 'Orlando', 'Tampa', 'Jacksonville', 'Fort Lauderdale', 'St. Petersburg'] },
  { code: 'GA', name: 'Georgia', cities: ['Atlanta', 'Augusta', 'Savannah', 'Columbus', 'Athens'] },
  { code: 'HI', name: 'Hawaii', cities: ['Honolulu', 'Hilo', 'Kailua'] },
  { code: 'ID', name: 'Idaho', cities: ['Boise', 'Idaho Falls', 'Meridian', 'Nampa'] },
  { code: 'IL', name: 'Illinois', cities: ['Chicago', 'Springfield', 'Peoria', 'Naperville', 'Aurora'] },
  { code: 'IN', name: 'Indiana', cities: ['Indianapolis', 'Fort Wayne', 'Evansville', 'South Bend', 'Bloomington'] },
  { code: 'IA', name: 'Iowa', cities: ['Des Moines', 'Cedar Rapids', 'Davenport', 'Iowa City'] },
  { code: 'KS', name: 'Kansas', cities: ['Wichita', 'Kansas City', 'Topeka', 'Overland Park'] },
  { code: 'KY', name: 'Kentucky', cities: ['Louisville', 'Lexington', 'Bowling Green', 'Owensboro'] },
  { code: 'LA', name: 'Louisiana', cities: ['New Orleans', 'Baton Rouge', 'Shreveport', 'Lafayette'] },
  { code: 'ME', name: 'Maine', cities: ['Portland', 'Augusta', 'Bangor'] },
  { code: 'MD', name: 'Maryland', cities: ['Baltimore', 'Annapolis', 'Silver Spring', 'Frederick', 'Rockville'] },
  { code: 'MA', name: 'Massachusetts', cities: ['Boston', 'Worcester', 'Springfield', 'Cambridge', 'Lowell'] },
  { code: 'MI', name: 'Michigan', cities: ['Detroit', 'Grand Rapids', 'Ann Arbor', 'Lansing', 'Flint'] },
  { code: 'MN', name: 'Minnesota', cities: ['Minneapolis', 'Saint Paul', 'Rochester', 'Duluth'] },
  { code: 'MS', name: 'Mississippi', cities: ['Jackson', 'Gulfport', 'Hattiesburg', 'Biloxi'] },
  { code: 'MO', name: 'Missouri', cities: ['St. Louis', 'Kansas City', 'Springfield', 'Columbia'] },
  { code: 'MT', name: 'Montana', cities: ['Billings', 'Missoula', 'Bozeman', 'Helena'] },
  { code: 'NE', name: 'Nebraska', cities: ['Omaha', 'Lincoln', 'Bellevue'] },
  { code: 'NV', name: 'Nevada', cities: ['Las Vegas', 'Reno', 'Henderson', 'Sparks'] },
  { code: 'NH', name: 'New Hampshire', cities: ['Manchester', 'Concord', 'Nashua'] },
  { code: 'NJ', name: 'New Jersey', cities: ['Newark', 'Jersey City', 'Trenton', 'Paterson', 'Atlantic City'] },
  { code: 'NM', name: 'New Mexico', cities: ['Albuquerque', 'Santa Fe', 'Las Cruces'] },
  { code: 'NY', name: 'New York', cities: ['New York', 'Brooklyn', 'Buffalo', 'Rochester', 'Albany', 'Syracuse'] },
  { code: 'NC', name: 'North Carolina', cities: ['Charlotte', 'Raleigh', 'Durham', 'Greensboro', 'Chapel Hill', 'Winston-Salem'] },
  { code: 'ND', name: 'North Dakota', cities: ['Fargo', 'Bismarck', 'Grand Forks'] },
  { code: 'OH', name: 'Ohio', cities: ['Columbus', 'Cleveland', 'Cincinnati', 'Akron', 'Toledo', 'Dayton'] },
  { code: 'OK', name: 'Oklahoma', cities: ['Oklahoma City', 'Tulsa', 'Norman', 'Edmond'] },
  { code: 'OR', name: 'Oregon', cities: ['Portland', 'Eugene', 'Salem', 'Bend'] },
  { code: 'PA', name: 'Pennsylvania', cities: ['Philadelphia', 'Pittsburgh', 'Harrisburg', 'Allentown', 'Erie'] },
  { code: 'RI', name: 'Rhode Island', cities: ['Providence', 'Warwick', 'Newport'] },
  { code: 'SC', name: 'South Carolina', cities: ['Columbia', 'Charleston', 'Greenville', 'Myrtle Beach'] },
  { code: 'SD', name: 'South Dakota', cities: ['Sioux Falls', 'Rapid City', 'Pierre'] },
  { code: 'TN', name: 'Tennessee', cities: ['Nashville', 'Memphis', 'Knoxville', 'Chattanooga'] },
  { code: 'TX', name: 'Texas', cities: ['Houston', 'Dallas', 'Austin', 'San Antonio', 'Fort Worth', 'El Paso'] },
  { code: 'UT', name: 'Utah', cities: ['Salt Lake City', 'Provo', 'Ogden', 'West Valley City'] },
  { code: 'VT', name: 'Vermont', cities: ['Burlington', 'Montpelier', 'Rutland'] },
  { code: 'VA', name: 'Virginia', cities: ['Virginia Beach', 'Richmond', 'Norfolk', 'Arlington', 'Alexandria'] },
  { code: 'WA', name: 'Washington', cities: ['Seattle', 'Spokane', 'Tacoma', 'Bellevue'] },
  { code: 'DC', name: 'Washington, DC', cities: ['Washington'] },
  { code: 'WV', name: 'West Virginia', cities: ['Charleston', 'Huntington', 'Morgantown'] },
  { code: 'WI', name: 'Wisconsin', cities: ['Milwaukee', 'Madison', 'Green Bay', 'Kenosha'] },
  { code: 'WY', name: 'Wyoming', cities: ['Cheyenne', 'Casper', 'Laramie'] },
];

export const POSITIONS = ['PG', 'SG', 'SF', 'PF', 'C'];

// Verified youth basketball / camp / tournament photos. Every URL has been
// HTTP-verified AND visually confirmed to depict basketball (hoops, courts,
// game action, youth players). Do not add unverified IDs — broken or
// off-topic Unsplash IDs cause the fallback placeholder to show.
export const BBALL_IMAGES = [
  'https://images.unsplash.com/photo-1577471488278-16eec37ffcc2?w=900&h=540&fit=crop&auto=format', // game-action dunk #7
  'https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?w=900&h=540&fit=crop&auto=format', // youth player dunking
  'https://images.unsplash.com/photo-1505666287802-931dc83948e9?w=900&h=540&fit=crop&auto=format', // youth game B&W
  'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=900&h=540&fit=crop&auto=format', // Spalding ball on court
  'https://images.unsplash.com/photo-1494199505258-5f95387f933c?w=900&h=540&fit=crop&auto=format', // hoop + backboard sky
  'https://images.unsplash.com/photo-1632357027234-a5725394584b?w=900&h=540&fit=crop&auto=format', // orange rim overhead
  'https://images.unsplash.com/photo-1638699962826-cb914fd1754a?w=900&h=540&fit=crop&auto=format', // silhouette hoop + ball
  'https://images.unsplash.com/photo-1758544919481-341c9964a570?w=900&h=540&fit=crop&auto=format', // sunset hoop (LA Park)
  'https://images.unsplash.com/photo-1502736393269-6ca11b688701?w=900&h=540&fit=crop&auto=format', // outdoor court near water
  'https://images.unsplash.com/photo-1644050093260-11747bfeac35?w=900&h=540&fit=crop&auto=format', // red rim & chains closeup
  'https://images.unsplash.com/photo-1448542146881-1d78dfb2f674?w=900&h=540&fit=crop&auto=format', // Venice beach courts sunset
  'https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=900&h=540&fit=crop&auto=format', // Spalding basketballs
  'https://proskillsbasketball.com/wp-content/uploads/2026/03/coed-kids-sitting-courtside-basketball-tournament-scaled.jpg', // youth tournament courtside
];

export const BAY_AREA_BLAZE_IMAGE = 'https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=900&h=540&fit=crop&auto=format';

// Famous-named camps get hand-picked basketball photos that fit their theme.
// Keyed by opportunity id. Falls back to BBALL_IMAGES rotation otherwise.
export const NAMED_CAMP_IMAGES: Record<number, string> = {
  1: 'https://images.unsplash.com/photo-1577471488278-16eec37ffcc2?w=900&h=540&fit=crop&auto=format', // King James Elite — game-action dunk
  2: 'https://images.unsplash.com/photo-1644050093260-11747bfeac35?w=900&h=540&fit=crop&auto=format', // Splash Brothers Shooting — rim closeup
  3: 'https://images.unsplash.com/photo-1505666287802-931dc83948e9?w=900&h=540&fit=crop&auto=format', // Blue Devils Elite — game B&W
};

export const HERO_IMAGE = 'https://images.unsplash.com/photo-1448542146881-1d78dfb2f674?w=1600&h=900&fit=crop&auto=format';

export const FALLBACK_IMAGE = 'https://placehold.co/900x540/2a0a14/ff7a1a?text=%F0%9F%8F%80+FindTheHoop&font=montserrat';

export const FAQ: { q: string; a: string }[] = [
  { q: 'How do I sign up?', a: 'Click "Sign Up" in the top right and choose your role: Player, Coach, or Camp / Tournament Director. Fill out the form and you are in.' },
  { q: 'Can I save programs to look at later?', a: 'Yes. On any program card or detail page, click "Save". Your saved list shows up in your Dashboard under "Saved Programs".' },
  { q: 'How do I message a coach or player?', a: 'Open the Message Center from your dashboard, click "New Message", and search for any user by name or city.' },
  { q: 'I am a director — how do I list my camp or tournament?', a: 'Sign up as a Director, then go to your Dashboard and click "Add Program". You can include photos, dates, price, age groups, and contact info.' },
  { q: 'Are reviews moderated?', a: 'We allow players, parents, and coaches to write honest reviews. We remove reviews that violate community guidelines.' },
  { q: 'Is FindTheHoop free?', a: 'Browsing programs and creating an account is free. Some directors may charge to register for their camps or tournaments directly.' },
  { q: 'Can I edit my profile after signing up?', a: 'Absolutely. Go to your Dashboard and click the Edit button on any section to update your info, stats, or photo.' },
  { q: 'How do coaches recruit players?', a: 'Coaches see a "Find Players" section in their dashboard with searchable player profiles. Use the message center to reach out.' },
];

const opps: Opportunity[] = [
  { id: 1, name: 'King James Elite Skills Academy', organization: 'I PROMISE Hoops', instructor: 'Coach Quincy Avery', contactNumber: '330-555-0101', contactEmail: 'info@kingjameselite.com', campDetails: 'NBA-level fundamentals, defensive strategies, and mental toughness. Position-specific training and competitive scrimmages. Meals, gear, and certificate included.', state: 'OH', city: 'Akron', startDate: 'June 15', endDate: 'June 22', duration: '1 week', price: '$799', level: 'Elite', ageRanges: ['12-14', '14-16', '16-18'], description: 'NBA-level training', rating: 4.9, reviews: 567, category: 'camps' },
  { id: 2, name: 'Splash Brothers Shooting Camp', organization: 'Bay Hoops', instructor: 'Coach Bryant Lee', contactNumber: '415-555-0202', contactEmail: 'camps@bayhoops.com', campDetails: 'Master 3-point shooting mechanics, range extension, and game-speed reps. Daily film sessions and pure shooting blocks.', state: 'CA', city: 'San Francisco', startDate: 'June 24', endDate: 'July 1', duration: '1 week', price: '$649', level: 'Elite', ageRanges: ['10-12', '12-14', '14-16', '16-18'], description: '3-point shooting mastery', rating: 4.9, reviews: 489, category: 'camps' },
  { id: 3, name: 'Blue Devils Elite Hoops Camp', organization: 'Tobacco Road Basketball', instructor: 'Coach Jeremy Statom', contactNumber: '919-555-0601', contactEmail: 'camps@trbb.com', campDetails: 'High-level skill development with college-experienced staff. Strength, conditioning, position training, and individual film breakdown.', state: 'NC', city: 'Durham', startDate: 'June 15', endDate: 'June 22', duration: '1 week', price: '$549', level: 'Advanced', ageRanges: ['10-12', '12-14', '14-16', '16-18'], description: 'College-level training', rating: 4.9, reviews: 234, category: 'camps' },
  { id: 4, name: 'Carolina Catalysts Summer Camp', organization: 'Carolina Catalysts', instructor: 'Coach David Smith', contactNumber: '919-555-1001', contactEmail: 'info@carolinacatalysts.com', campDetails: 'Community basketball for young players. Fundamentals, team building, and small-group attention. Lunch daily.', state: 'NC', city: 'Raleigh', startDate: 'June 17', endDate: 'June 21', duration: '1 week', price: '$149', level: 'Beginner', ageRanges: ['6-8', '8-10', '10-12'], description: 'Local youth camp', rating: 4.5, reviews: 89, category: 'camps' },
  { id: 5, name: 'Chapel Hill Summer Hoops', organization: 'Chapel Hill Parks & Rec', instructor: 'Coach Michael Torres', contactNumber: '919-555-1002', contactEmail: 'camps@chapelhillparks.com', campDetails: 'Fun summer camp combining skill development with games. Daily scrimmages and competitions.', state: 'NC', city: 'Chapel Hill', startDate: 'July 1', endDate: 'July 5', duration: '1 week', price: '$99', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Summer fun camp', rating: 4.6, reviews: 67, category: 'camps' },
  { id: 6, name: 'Bay Area Blaze Skills Workshop', organization: 'Bay Area Blaze', instructor: 'Coach Anthony Brown', contactNumber: '415-555-1004', contactEmail: 'info@bayareablaze.com', campDetails: 'Community camp in the Bay Area. Fundamentals, teamwork, confidence-building. Snacks included.', state: 'CA', city: 'Oakland', startDate: 'June 12', endDate: 'June 16', duration: '1 week', price: '$129', level: 'Beginner', ageRanges: ['6-8', '8-10', '10-12'], description: 'Bay Area youth camp', rating: 4.5, reviews: 72, category: 'camps' },
  { id: 7, name: 'LA Hoopers Summer Camp', organization: 'LA Hoopers', instructor: 'Coach Marcus Johnson', contactNumber: '213-555-1005', contactEmail: 'camps@lahoopers.com', campDetails: 'Street-ball energy with strong fundamentals. Open gym evenings, daily competitive games.', state: 'CA', city: 'Los Angeles', startDate: 'June 18', endDate: 'June 25', duration: '1 week', price: '$189', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Street ball + fundamentals', rating: 4.6, reviews: 98, category: 'camps' },
  { id: 8, name: 'Houston Heatwave Skills Clinic', organization: 'Houston Heatwave', instructor: 'Coach Lisa Chen', contactNumber: '713-555-2001', contactEmail: 'clinic@heatwave.com', campDetails: 'Youth clinic focused on fundamentals and fun. Ball-handling, shooting, and passing drills.', state: 'TX', city: 'Houston', startDate: 'July 2', endDate: 'July 6', duration: '1 week', price: '$119', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Youth fundamentals', rating: 4.4, reviews: 54, category: 'camps' },
  { id: 9, name: 'Austin Hoops Workshop', organization: 'ATX Hoops Academy', instructor: 'Coach Brandon White', contactNumber: '512-555-2002', contactEmail: 'skills@atxhoops.com', campDetails: 'Intermediate skills workshop. Position work, defensive fundamentals, and scrimmages. Lunch included.', state: 'TX', city: 'Austin', startDate: 'June 19', endDate: 'June 23', duration: '1 week', price: '$169', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Skills workshop', rating: 4.7, reviews: 76, category: 'camps' },
  { id: 10, name: 'NYC Skyline Hoop Camp', organization: 'NYC Skyline Elite', instructor: 'Coach DeShawn Williams', contactNumber: '212-555-2003', contactEmail: 'hoops@nycskyline.com', campDetails: 'NYC street basketball culture meets gym sessions. Daily scrimmages and one-on-one breakdowns.', state: 'NY', city: 'Brooklyn', startDate: 'June 24', endDate: 'July 1', duration: '1 week', price: '$139', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16', '16-18'], description: 'NYC street basketball', rating: 4.6, reviews: 103, category: 'camps' },
  { id: 11, name: 'Columbus Court Kings Camp', organization: 'Columbus Court Kings', instructor: 'Coach Thomas Anderson', contactNumber: '614-555-2004', contactEmail: 'hoops@courtkings.com', campDetails: 'Community program for all skill levels. Multi-court facility. Group and individual training.', state: 'OH', city: 'Columbus', startDate: 'June 10', endDate: 'June 14', duration: '1 week', price: '$89', level: 'Beginner', ageRanges: ['6-8', '8-10', '10-12'], description: 'Community youth program', rating: 4.4, reviews: 58, category: 'camps' },
  { id: 12, name: 'Miami Heatwave Summer Camp', organization: 'South Beach Hoops', instructor: 'Coach Luis Rodriguez', contactNumber: '305-555-2005', contactEmail: 'camps@sbhoops.com', campDetails: 'Warm-weather summer training with conditioning and skill development. Pro facilities and hydration stations.', state: 'FL', city: 'Miami', startDate: 'June 12', endDate: 'June 19', duration: '1 week', price: '$159', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Summer training camp', rating: 4.6, reviews: 92, category: 'camps' },
  { id: 13, name: 'Chi-Town Inferno Skills Camp', organization: 'Chi-Town Inferno', instructor: 'Coach Andre Patterson', contactNumber: '312-555-3001', contactEmail: 'info@chitowninferno.com', campDetails: 'Chicago-flavored skills camp. Tough defense, ball-handling under pressure, and scrimmages.', state: 'IL', city: 'Chicago', startDate: 'July 8', endDate: 'July 13', duration: '1 week', price: '$229', level: 'Intermediate', ageRanges: ['12-14', '14-16', '16-18'], description: 'Chicago skills camp', rating: 4.7, reviews: 121, category: 'camps' },
  { id: 14, name: 'Philly Liberty Hoops Camp', organization: 'Liberty Bell Basketball', instructor: 'Coach Reggie Holmes', contactNumber: '215-555-3002', contactEmail: 'info@libertybell.com', campDetails: 'Philly hoops grit. Footwork, finishing through contact, and defensive intensity.', state: 'PA', city: 'Philadelphia', startDate: 'June 22', endDate: 'June 28', duration: '1 week', price: '$199', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Philly grit camp', rating: 4.6, reviews: 84, category: 'camps' },
  { id: 15, name: 'Motor City Hoops Academy', organization: 'Motor City Mavericks', instructor: 'Coach Antoine Carter', contactNumber: '313-555-3003', contactEmail: 'info@motorcitymavs.com', campDetails: 'Detroit basketball legacy. Toughness, fundamentals, and competitive scrimmages.', state: 'MI', city: 'Detroit', startDate: 'July 6', endDate: 'July 11', duration: '1 week', price: '$179', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Detroit basketball', rating: 4.5, reviews: 73, category: 'camps' },
  { id: 16, name: 'ATL Phoenix Skills Camp', organization: 'ATL Phoenix', instructor: 'Coach Maurice Jenkins', contactNumber: '404-555-3004', contactEmail: 'camps@atlphoenix.com', campDetails: 'Atlanta-based development camp. Position breakdown, scrimmages, and exposure for college coaches.', state: 'GA', city: 'Atlanta', startDate: 'July 15', endDate: 'July 20', duration: '1 week', price: '$269', level: 'Advanced', ageRanges: ['14-16', '16-18'], description: 'Atlanta development camp', rating: 4.8, reviews: 142, category: 'camps' },
  { id: 17, name: 'Sin City Showdown Camp', organization: 'Vegas Hoops Co', instructor: 'Coach Tony Vega', contactNumber: '702-555-3005', contactEmail: 'camps@vegashoops.com', campDetails: 'Indoor air-conditioned gyms in Vegas heat. Skills + scrimmages + nightly film.', state: 'NV', city: 'Las Vegas', startDate: 'July 22', endDate: 'July 28', duration: '1 week', price: '$249', level: 'Intermediate', ageRanges: ['12-14', '14-16', '16-18'], description: 'Vegas summer camp', rating: 4.6, reviews: 97, category: 'camps' },
  { id: 18, name: 'Mile High Skills Academy', organization: 'Mile High Hoops', instructor: 'Coach Erin Wallace', contactNumber: '303-555-3006', contactEmail: 'info@milehigh.com', campDetails: 'Altitude training in Denver. Conditioning, footwork, and skill stations.', state: 'CO', city: 'Denver', startDate: 'June 26', endDate: 'July 1', duration: '1 week', price: '$189', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Altitude training camp', rating: 4.5, reviews: 64, category: 'camps' },
  { id: 19, name: 'Twin Cities Court Camp', organization: 'Twin Cities Hoops', instructor: 'Coach Brian Olson', contactNumber: '612-555-3007', contactEmail: 'info@twincitieshoops.com', campDetails: 'Minnesota fundamentals camp. Team play, IQ, and shooting blocks.', state: 'MN', city: 'Minneapolis', startDate: 'July 9', endDate: 'July 14', duration: '1 week', price: '$159', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Minnesota fundamentals', rating: 4.5, reviews: 51, category: 'camps' },
  { id: 20, name: 'Beantown Ballers Summer Camp', organization: 'Beantown Ballers', instructor: 'Coach Patrick Sullivan', contactNumber: '617-555-3008', contactEmail: 'info@beantownballers.com', campDetails: 'Boston-area camp with college coaching staff. Skill stations, scrimmages, and shooting tournaments.', state: 'MA', city: 'Boston', startDate: 'July 1', endDate: 'July 7', duration: '1 week', price: '$219', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Boston summer camp', rating: 4.7, reviews: 88, category: 'camps' },
  { id: 21, name: 'Sound City Hoops Camp', organization: 'Sound City Basketball', instructor: 'Coach Jenna Park', contactNumber: '206-555-3009', contactEmail: 'info@soundcityhoops.com', campDetails: 'Seattle-based skills camp with focus on guard play and shooting.', state: 'WA', city: 'Seattle', startDate: 'July 11', endDate: 'July 16', duration: '1 week', price: '$199', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Seattle guard skills', rating: 4.6, reviews: 73, category: 'camps' },
  { id: 22, name: 'Music City Skills Camp', organization: 'Nashville Net Burners', instructor: 'Coach Caleb Reed', contactNumber: '615-555-3010', contactEmail: 'info@nashvilleburners.com', campDetails: 'Nashville fundamentals + scrimmage camp for all skill levels.', state: 'TN', city: 'Nashville', startDate: 'June 24', endDate: 'June 29', duration: '1 week', price: '$169', level: 'Intermediate', ageRanges: ['8-10', '10-12', '12-14'], description: 'Nashville camp', rating: 4.5, reviews: 56, category: 'camps' },
  { id: 23, name: 'Bluegrass Court Kings Camp', organization: 'Bluegrass Court Kings', instructor: 'Coach Walter Combs', contactNumber: '502-555-3011', contactEmail: 'info@bluegrasskings.com', campDetails: 'Kentucky basketball heritage camp. Hard work and fundamentals.', state: 'KY', city: 'Louisville', startDate: 'July 7', endDate: 'July 12', duration: '1 week', price: '$179', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Kentucky camp', rating: 4.6, reviews: 67, category: 'camps' },
  { id: 24, name: 'Hoosier Hardwood Skills Camp', organization: 'Hoosier Hardwood', instructor: 'Coach Travis Beard', contactNumber: '317-555-3012', contactEmail: 'info@hoosierhardwood.com', campDetails: 'Indiana basketball IQ camp. Spacing, motion offense, and team defense.', state: 'IN', city: 'Indianapolis', startDate: 'July 13', endDate: 'July 18', duration: '1 week', price: '$189', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Indiana basketball camp', rating: 4.7, reviews: 82, category: 'camps' },
  { id: 25, name: 'Crescent City Hoops Camp', organization: 'NOLA Net Movers', instructor: 'Coach Jamal Boudreaux', contactNumber: '504-555-3013', contactEmail: 'info@nolanetmovers.com', campDetails: 'New Orleans skill camp. Footwork, finishing, and shooting touch.', state: 'LA', city: 'New Orleans', startDate: 'June 17', endDate: 'June 22', duration: '1 week', price: '$149', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'NOLA youth camp', rating: 4.5, reviews: 49, category: 'camps' },
  { id: 26, name: 'River City Hoops Academy', organization: 'River City Royals', instructor: 'Coach Brent Maddox', contactNumber: '901-555-3014', contactEmail: 'info@rivercityroyals.com', campDetails: 'Memphis-area camp with focus on guard skills and conditioning.', state: 'TN', city: 'Memphis', startDate: 'July 15', endDate: 'July 20', duration: '1 week', price: '$159', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Memphis camp', rating: 4.5, reviews: 58, category: 'camps' },
  { id: 27, name: 'Gateway Arch Skills Camp', organization: 'Gateway Hoops', instructor: 'Coach Russell Pierce', contactNumber: '314-555-3015', contactEmail: 'info@gatewayhoops.com', campDetails: 'St. Louis youth camp. Fundamentals, team play, and ball-handling.', state: 'MO', city: 'St. Louis', startDate: 'June 19', endDate: 'June 24', duration: '1 week', price: '$169', level: 'Beginner', ageRanges: ['8-10', '10-12'], description: 'St. Louis camp', rating: 4.4, reviews: 42, category: 'camps' },
  { id: 28, name: 'Sun Devils Skills Camp', organization: 'Phoenix Heat Hoops', instructor: 'Coach Vincent Ortiz', contactNumber: '602-555-3016', contactEmail: 'info@phoenixheat.com', campDetails: 'Indoor Arizona camp. Skill stations, defense, and scrimmages.', state: 'AZ', city: 'Phoenix', startDate: 'July 6', endDate: 'July 11', duration: '1 week', price: '$179', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Phoenix indoor camp', rating: 4.5, reviews: 69, category: 'camps' },
  { id: 29, name: 'Sooner State Hoops Camp', organization: 'OKC Thunderhawks', instructor: 'Coach Dante Briggs', contactNumber: '405-555-3017', contactEmail: 'info@okcthunderhawks.com', campDetails: 'Oklahoma camp focused on fundamentals and team play.', state: 'OK', city: 'Oklahoma City', startDate: 'June 24', endDate: 'June 29', duration: '1 week', price: '$149', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'OKC camp', rating: 4.4, reviews: 38, category: 'camps' },
  { id: 30, name: 'Cardinal Court Camp', organization: 'Cardinal Hoops', instructor: 'Coach Walt Henderson', contactNumber: '502-555-3018', contactEmail: 'info@cardinalhoops.com', campDetails: 'Louisville youth and middle school camp. Skills + game play.', state: 'KY', city: 'Lexington', startDate: 'July 22', endDate: 'July 27', duration: '1 week', price: '$159', level: 'Intermediate', ageRanges: ['10-12', '12-14'], description: 'Lexington camp', rating: 4.5, reviews: 47, category: 'camps' },

  { id: 200, name: 'National Summer Showcase', organization: 'National Youth Hoops', instructor: 'Tournament Director Mike Adler', contactNumber: '800-555-2001', contactEmail: 'tournament@nyha.com', campDetails: 'Premier national tournament with top youth teams. Multiple age divisions on professional courts. College coaches in attendance.', state: 'MA', city: 'Boston', startDate: 'July 20', endDate: 'July 28', duration: '9 days', price: '$500/team', level: 'Elite', ageRanges: ['12-14', '14-16', '16-18'], description: 'National showcase', rating: 4.8, reviews: 234, category: 'tournament' },
  { id: 201, name: 'Southern Slam Tournament', organization: 'Southern Hoops League', instructor: 'Tournament Director Greg Hall', contactNumber: '770-555-2002', contactEmail: 'tournaments@southernslam.com', campDetails: 'Multi-division summer tournament. 3 games per day, live brackets, and food court.', state: 'GA', city: 'Atlanta', startDate: 'July 1', endDate: 'July 7', duration: '1 week', price: '$250/team', level: 'Advanced', ageRanges: ['10-12', '12-14', '14-16', '16-18'], description: 'Regional tournament', rating: 4.7, reviews: 156, category: 'tournament' },
  { id: 202, name: 'Triangle Throwdown', organization: 'Triangle Hoops Council', instructor: 'Tournament Director Sue Bennett', contactNumber: '919-555-2003', contactEmail: 'tournament@triangle.com', campDetails: 'Local tournament for community teams. Single-elimination, trophies for top finishers.', state: 'NC', city: 'Raleigh', startDate: 'June 10', endDate: 'June 12', duration: '3 days', price: '$75/team', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Local tournament', rating: 4.3, reviews: 38, category: 'tournament' },
  { id: 203, name: 'West Coast Classic', organization: 'Pacific Coast Hoops', instructor: 'Tournament Director Kayla Tran', contactNumber: '619-555-2004', contactEmail: 'info@pacclassic.com', campDetails: 'San Diego elite tournament. Top West Coast clubs. College recruiters in the gym.', state: 'CA', city: 'San Diego', startDate: 'July 9', endDate: 'July 14', duration: '6 days', price: '$450/team', level: 'Elite', ageRanges: ['14-16', '16-18'], description: 'West Coast classic', rating: 4.8, reviews: 167, category: 'tournament' },
  { id: 204, name: 'Texas Lone Star Tournament', organization: 'Lone Star Hoops', instructor: 'Tournament Director Carlos Mata', contactNumber: '214-555-2005', contactEmail: 'info@lonestarhoops.com', campDetails: 'Massive Dallas-area tournament. Five age groups, four-day format with playoffs.', state: 'TX', city: 'Dallas', startDate: 'July 16', endDate: 'July 19', duration: '4 days', price: '$350/team', level: 'Advanced', ageRanges: ['12-14', '14-16', '16-18'], description: 'Texas tournament', rating: 4.7, reviews: 142, category: 'tournament' },
  { id: 205, name: 'Big Apple Showcase', organization: 'NYC Hoop Council', instructor: 'Tournament Director Felix Romero', contactNumber: '212-555-2006', contactEmail: 'info@nychoopcouncil.com', campDetails: 'New York summer showcase. Top NE clubs compete. Live streamed games.', state: 'NY', city: 'New York', startDate: 'August 4', endDate: 'August 8', duration: '5 days', price: '$400/team', level: 'Advanced', ageRanges: ['14-16', '16-18'], description: 'NYC showcase', rating: 4.7, reviews: 113, category: 'tournament' },
  { id: 206, name: 'Music City Madness', organization: 'Nashville Hoops', instructor: 'Tournament Director Kevin Lange', contactNumber: '615-555-2007', contactEmail: 'info@musiccitymadness.com', campDetails: 'Nashville summer tournament. Family-friendly setup with concessions and live music.', state: 'TN', city: 'Nashville', startDate: 'July 25', endDate: 'July 28', duration: '4 days', price: '$200/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Nashville tournament', rating: 4.5, reviews: 78, category: 'tournament' },
  { id: 207, name: 'Sunshine State Classic', organization: 'Florida Hoops Network', instructor: 'Tournament Director Marisol Cruz', contactNumber: '407-555-2008', contactEmail: 'info@sunshineclassic.com', campDetails: 'Orlando tournament. Multiple courts, live scoring, divisions for everyone.', state: 'FL', city: 'Orlando', startDate: 'July 6', endDate: 'July 10', duration: '5 days', price: '$300/team', level: 'Advanced', ageRanges: ['10-12', '12-14', '14-16', '16-18'], description: 'Florida tournament', rating: 4.6, reviews: 99, category: 'tournament' },
  { id: 208, name: 'Mountain West Open', organization: 'Mountain West Hoops', instructor: 'Tournament Director Gary Ulrich', contactNumber: '801-555-2009', contactEmail: 'info@mountainwestopen.com', campDetails: 'Salt Lake City tournament. Strong regional competition. Live brackets.', state: 'UT', city: 'Salt Lake City', startDate: 'July 18', endDate: 'July 21', duration: '4 days', price: '$225/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Utah tournament', rating: 4.5, reviews: 64, category: 'tournament' },
  { id: 209, name: 'Mid-Atlantic Mayhem', organization: 'Mid-Atlantic Hoops', instructor: 'Tournament Director Alicia Kim', contactNumber: '410-555-2010', contactEmail: 'info@midatlanticmayhem.com', campDetails: 'Baltimore-area tournament. Three game guarantee, professional refs, and recruiter attendance.', state: 'MD', city: 'Baltimore', startDate: 'July 12', endDate: 'July 15', duration: '4 days', price: '$275/team', level: 'Advanced', ageRanges: ['12-14', '14-16', '16-18'], description: 'Mid-Atlantic tournament', rating: 4.6, reviews: 89, category: 'tournament' },
  { id: 210, name: 'Heartland Hoops Challenge', organization: 'Heartland Basketball', instructor: 'Tournament Director Dan Becker', contactNumber: '316-555-2011', contactEmail: 'info@heartlandchallenge.com', campDetails: 'Wichita tournament with bracket play and trophies. Family environment.', state: 'KS', city: 'Wichita', startDate: 'June 14', endDate: 'June 16', duration: '3 days', price: '$180/team', level: 'Intermediate', ageRanges: ['10-12', '12-14'], description: 'Kansas tournament', rating: 4.4, reviews: 41, category: 'tournament' },
  { id: 211, name: 'Steel City Throwdown', organization: 'Steel City Basketball', instructor: 'Tournament Director Marco DiSilvio', contactNumber: '412-555-2012', contactEmail: 'info@steelcitytd.com', campDetails: 'Pittsburgh-area summer tournament. Solid regional competition.', state: 'PA', city: 'Pittsburgh', startDate: 'August 1', endDate: 'August 4', duration: '4 days', price: '$220/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Pittsburgh tournament', rating: 4.5, reviews: 73, category: 'tournament' },
  { id: 212, name: 'Lake Effect Classic', organization: 'Buffalo Bison Hoops', instructor: 'Tournament Director Chrissy Walsh', contactNumber: '716-555-2013', contactEmail: 'info@lakeeffectclassic.com', campDetails: 'Buffalo tournament with multiple divisions. Indoor air-conditioned courts.', state: 'NY', city: 'Buffalo', startDate: 'July 22', endDate: 'July 25', duration: '4 days', price: '$210/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Buffalo tournament', rating: 4.5, reviews: 56, category: 'tournament' },
  { id: 213, name: 'Cornhusker Cup', organization: 'Nebraska Hoops', instructor: 'Tournament Director Justin Karst', contactNumber: '402-555-2014', contactEmail: 'info@cornhuskercup.com', campDetails: 'Omaha summer tournament. Three-game guarantee and bracket play.', state: 'NE', city: 'Omaha', startDate: 'July 29', endDate: 'August 1', duration: '4 days', price: '$190/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Omaha tournament', rating: 4.4, reviews: 39, category: 'tournament' },

  { id: 300, name: 'Pacific Coast Elite (Boys 16U)', organization: 'Pacific Coast Hoops', instructor: 'Coach Andre Lin', contactNumber: '888-555-3001', contactEmail: 'team@paccoasthoops.com', campDetails: 'Year-round elite program. Travel schedule includes nationally ranked tournaments. Two practices per week.', state: 'CA', city: 'Los Angeles', startDate: 'April 1', endDate: 'August 15', duration: 'Spring + Summer', price: '$1200/season', level: 'Advanced', ageRanges: ['14-16'], description: 'Year-round elite team', rating: 4.7, reviews: 156, category: 'team' },
  { id: 301, name: 'Carolina Catalysts (Boys 14U)', organization: 'Carolina Catalysts', instructor: 'Coach D. Smith', contactNumber: '919-555-3002', contactEmail: 'teams@carolinacatalysts.com', campDetails: 'Competitive AAU-style team. Travel within North Carolina and to regional tournaments.', state: 'NC', city: 'Raleigh', startDate: 'May 1', endDate: 'July 31', duration: 'Spring + Summer', price: '$650/season', level: 'Intermediate', ageRanges: ['12-14'], description: 'Carolina AAU team', rating: 4.6, reviews: 84, category: 'team' },
  { id: 302, name: 'Lone Star Selects (Boys 15U)', organization: 'Lone Star Hoops', instructor: 'Coach Carlos Mata', contactNumber: '770-555-3003', contactEmail: 'teams@lonestarhoops.com', campDetails: 'Texas-based competitive team. National travel for top tournaments.', state: 'TX', city: 'Dallas', startDate: 'March 1', endDate: 'July 31', duration: 'Spring + Summer', price: '$900/season', level: 'Advanced', ageRanges: ['14-16'], description: 'Lone Star elite team', rating: 4.7, reviews: 94, category: 'team' },
  { id: 303, name: 'NYC Skyline Elite (Boys 17U)', organization: 'NYC Skyline Elite', instructor: 'Coach DeShawn Williams', contactNumber: '212-555-3004', contactEmail: 'team@nycskyline.com', campDetails: 'Top NYC AAU program. Major tournament circuit. Past players moved on to D1 programs.', state: 'NY', city: 'New York', startDate: 'April 15', endDate: 'August 15', duration: '4 months', price: '$1100/season', level: 'Elite', ageRanges: ['16-18'], description: 'NYC elite team', rating: 4.8, reviews: 112, category: 'team' },
  { id: 304, name: 'ATL Phoenix Rising (Boys 16U)', organization: 'ATL Phoenix', instructor: 'Coach Maurice Jenkins', contactNumber: '404-555-3005', contactEmail: 'team@atlphoenix.com', campDetails: 'Atlanta competitive program. Adidas Gauntlet circuit.', state: 'GA', city: 'Atlanta', startDate: 'April 1', endDate: 'August 1', duration: '4 months', price: '$950/season', level: 'Advanced', ageRanges: ['14-16'], description: 'Atlanta elite team', rating: 4.7, reviews: 87, category: 'team' },
  { id: 305, name: 'Bay Area Blaze (Girls 14U)', organization: 'Bay Area Blaze', instructor: 'Coach Anthony Brown', contactNumber: '415-555-3006', contactEmail: 'teams@bayareablaze.com', campDetails: 'Bay Area girls program. Local + regional tournament travel.', state: 'CA', city: 'Oakland', startDate: 'April 1', endDate: 'July 31', duration: '4 months', price: '$700/season', level: 'Intermediate', ageRanges: ['12-14'], description: 'Bay Area girls team', rating: 4.6, reviews: 67, category: 'team' },
  { id: 306, name: 'Chi-Town Inferno (Boys 17U)', organization: 'Chi-Town Inferno', instructor: 'Coach Andre Patterson', contactNumber: '312-555-3007', contactEmail: 'team@chitowninferno.com', campDetails: 'Chicago premier travel team. National tournament schedule.', state: 'IL', city: 'Chicago', startDate: 'March 15', endDate: 'August 15', duration: '5 months', price: '$1050/season', level: 'Elite', ageRanges: ['16-18'], description: 'Chicago elite team', rating: 4.8, reviews: 105, category: 'team' },
  { id: 307, name: 'South Beach Hoops (Boys 15U)', organization: 'South Beach Hoops', instructor: 'Coach Luis Rodriguez', contactNumber: '305-555-3008', contactEmail: 'team@sbhoops.com', campDetails: 'Miami-area travel team. Strong shooting culture.', state: 'FL', city: 'Miami', startDate: 'April 15', endDate: 'August 1', duration: '3.5 months', price: '$850/season', level: 'Advanced', ageRanges: ['14-16'], description: 'Miami travel team', rating: 4.6, reviews: 76, category: 'team' },
  { id: 308, name: 'Motor City Mavericks (Boys 13U)', organization: 'Motor City Mavericks', instructor: 'Coach Antoine Carter', contactNumber: '313-555-3009', contactEmail: 'team@motorcitymavs.com', campDetails: 'Detroit-based youth team. Local + regional tournament play.', state: 'MI', city: 'Detroit', startDate: 'May 1', endDate: 'July 31', duration: '3 months', price: '$550/season', level: 'Intermediate', ageRanges: ['12-14'], description: 'Detroit youth team', rating: 4.5, reviews: 58, category: 'team' },
  { id: 309, name: 'Mile High Heat (Boys 14U)', organization: 'Mile High Hoops', instructor: 'Coach Erin Wallace', contactNumber: '303-555-3010', contactEmail: 'team@milehigh.com', campDetails: 'Denver competitive team. Regional travel and altitude advantage.', state: 'CO', city: 'Denver', startDate: 'April 15', endDate: 'July 31', duration: '3.5 months', price: '$650/season', level: 'Intermediate', ageRanges: ['12-14'], description: 'Denver travel team', rating: 4.5, reviews: 49, category: 'team' },
  { id: 310, name: 'Sin City Sharks (Boys 16U)', organization: 'Vegas Hoops Co', instructor: 'Coach Tony Vega', contactNumber: '702-555-3011', contactEmail: 'team@vegashoops.com', campDetails: 'Las Vegas competitive team. Home base for nationally televised events.', state: 'NV', city: 'Las Vegas', startDate: 'April 1', endDate: 'August 15', duration: '4.5 months', price: '$900/season', level: 'Advanced', ageRanges: ['14-16'], description: 'Vegas elite team', rating: 4.6, reviews: 71, category: 'team' },
  { id: 311, name: 'Bluegrass Court Kings (Boys 15U)', organization: 'Bluegrass Court Kings', instructor: 'Coach Walter Combs', contactNumber: '502-555-3012', contactEmail: 'team@bluegrasskings.com', campDetails: 'Kentucky travel team. Local + regional schedule.', state: 'KY', city: 'Louisville', startDate: 'April 1', endDate: 'July 31', duration: '4 months', price: '$700/season', level: 'Intermediate', ageRanges: ['14-16'], description: 'Kentucky travel team', rating: 4.6, reviews: 54, category: 'team' },
  { id: 312, name: 'Beantown Ballers (Girls 16U)', organization: 'Beantown Ballers', instructor: 'Coach Patrick Sullivan', contactNumber: '617-555-3013', contactEmail: 'team@beantownballers.com', campDetails: 'Boston girls travel program. New England tournament circuit.', state: 'MA', city: 'Boston', startDate: 'April 15', endDate: 'August 1', duration: '3.5 months', price: '$800/season', level: 'Advanced', ageRanges: ['14-16'], description: 'Boston girls team', rating: 4.7, reviews: 62, category: 'team' },

  // Fill states — at least one program per remaining state
  { id: 400, name: 'Crimson Tide Hoops Camp', organization: 'Alabama Elite', instructor: 'Coach Jamal Roberson', contactNumber: '205-555-4001', contactEmail: 'info@alabamaelite.com', campDetails: 'Birmingham summer camp with skills + scrimmages. SEC-affiliated coaches on staff.', state: 'AL', city: 'Birmingham', startDate: 'June 17', endDate: 'June 22', duration: '1 week', price: '$179', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Birmingham summer camp', rating: 4.5, reviews: 53, category: 'camps' },
  { id: 401, name: 'Last Frontier Showdown', organization: 'Alaska Hoops Federation', instructor: 'Tournament Director Kerri Sloan', contactNumber: '907-555-4002', contactEmail: 'info@alaskahoops.com', campDetails: 'Anchorage statewide tournament. Multiple divisions, three-game guarantee.', state: 'AK', city: 'Anchorage', startDate: 'July 11', endDate: 'July 14', duration: '4 days', price: '$200/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Alaska tournament', rating: 4.5, reviews: 32, category: 'tournament' },
  { id: 402, name: 'Razorback Run (Boys 14U)', organization: 'Arkansas Travelers Hoops', instructor: 'Coach Trent Caldwell', contactNumber: '479-555-4003', contactEmail: 'team@arkansastravelers.com', campDetails: 'Fayetteville-based travel team. Regional schedule throughout summer.', state: 'AR', city: 'Fayetteville', startDate: 'May 1', endDate: 'July 31', duration: '3 months', price: '$600/season', level: 'Intermediate', ageRanges: ['12-14'], description: 'Arkansas travel team', rating: 4.5, reviews: 41, category: 'team' },
  { id: 403, name: 'Constitution State Camp', organization: 'Hartford Hoops Co', instructor: 'Coach Lou Dunbar', contactNumber: '860-555-4004', contactEmail: 'info@hartfordhoopsco.com', campDetails: 'Hartford summer camp focused on guard fundamentals and team play.', state: 'CT', city: 'Hartford', startDate: 'July 8', endDate: 'July 13', duration: '1 week', price: '$199', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Connecticut camp', rating: 4.5, reviews: 47, category: 'camps' },
  { id: 404, name: 'First State Classic', organization: 'Delaware Hoops League', instructor: 'Tournament Director Anita Rose', contactNumber: '302-555-4005', contactEmail: 'info@delawarehoops.com', campDetails: 'Wilmington tournament. Single weekend, three-game guarantee.', state: 'DE', city: 'Wilmington', startDate: 'July 19', endDate: 'July 21', duration: '3 days', price: '$165/team', level: 'Intermediate', ageRanges: ['8-10', '10-12', '12-14'], description: 'Delaware tournament', rating: 4.4, reviews: 28, category: 'tournament' },
  { id: 405, name: 'Aloha Court Camp', organization: 'Island Hoops', instructor: 'Coach Kekoa Nakamura', contactNumber: '808-555-4006', contactEmail: 'info@islandhoops.com', campDetails: 'Honolulu-based summer camp. Outdoor + indoor sessions.', state: 'HI', city: 'Honolulu', startDate: 'June 24', endDate: 'June 28', duration: '1 week', price: '$189', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Hawaii youth camp', rating: 4.6, reviews: 39, category: 'camps' },
  { id: 406, name: 'Boise Buzz Tournament', organization: 'Idaho Hoops Authority', instructor: 'Tournament Director Greg Hatch', contactNumber: '208-555-4007', contactEmail: 'info@idahohoops.com', campDetails: 'Boise summer tournament. Indoor air-conditioned courts and live brackets.', state: 'ID', city: 'Boise', startDate: 'July 24', endDate: 'July 27', duration: '4 days', price: '$185/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Idaho tournament', rating: 4.4, reviews: 35, category: 'tournament' },
  { id: 407, name: 'Hawkeye Hoops Camp', organization: 'Iowa Court Coalition', instructor: 'Coach Brett Jorgensen', contactNumber: '515-555-4008', contactEmail: 'info@iowacourt.com', campDetails: 'Des Moines fundamentals camp. All ages welcome.', state: 'IA', city: 'Des Moines', startDate: 'June 23', endDate: 'June 27', duration: '1 week', price: '$159', level: 'Beginner', ageRanges: ['6-8', '8-10', '10-12', '12-14'], description: 'Iowa camp', rating: 4.4, reviews: 36, category: 'camps' },
  { id: 408, name: 'Pine Tree Skills Camp', organization: 'Maine Hoops Network', instructor: 'Coach Sarah Chamberlain', contactNumber: '207-555-4009', contactEmail: 'info@mainehoops.com', campDetails: 'Portland summer camp. Skill stations, scrimmages, and lobster cookout on day five.', state: 'ME', city: 'Portland', startDate: 'July 1', endDate: 'July 5', duration: '1 week', price: '$169', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Maine camp', rating: 4.5, reviews: 31, category: 'camps' },
  { id: 409, name: 'Magnolia State Madness', organization: 'Mississippi Hoops Council', instructor: 'Tournament Director Carl Owens', contactNumber: '601-555-4010', contactEmail: 'info@mshoopscouncil.com', campDetails: 'Jackson summer tournament. Multiple courts and divisions.', state: 'MS', city: 'Jackson', startDate: 'July 8', endDate: 'July 11', duration: '4 days', price: '$195/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Mississippi tournament', rating: 4.4, reviews: 33, category: 'tournament' },
  { id: 410, name: 'Big Sky Skills Camp', organization: 'Montana Mountain Hoops', instructor: 'Coach Dale Hutchins', contactNumber: '406-555-4011', contactEmail: 'info@montanamountainhoops.com', campDetails: 'Bozeman youth camp. Mountain backdrop, top-tier coaching.', state: 'MT', city: 'Bozeman', startDate: 'July 14', endDate: 'July 19', duration: '1 week', price: '$179', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Montana camp', rating: 4.5, reviews: 28, category: 'camps' },
  { id: 411, name: 'Granite State Showcase', organization: 'New Hampshire Hoops', instructor: 'Tournament Director Liz Marchetti', contactNumber: '603-555-4012', contactEmail: 'info@nhhoops.com', campDetails: 'Manchester showcase tournament. Top NH and MA teams compete.', state: 'NH', city: 'Manchester', startDate: 'July 25', endDate: 'July 28', duration: '4 days', price: '$220/team', level: 'Intermediate', ageRanges: ['12-14', '14-16'], description: 'New Hampshire tournament', rating: 4.5, reviews: 44, category: 'tournament' },
  { id: 412, name: 'Garden State Royals (Boys 15U)', organization: 'NJ Royal Hoops', instructor: 'Coach Vincent Greco', contactNumber: '973-555-4013', contactEmail: 'team@njroyalhoops.com', campDetails: 'New Jersey travel team. Hoop Group circuit.', state: 'NJ', city: 'Newark', startDate: 'April 1', endDate: 'July 31', duration: '4 months', price: '$850/season', level: 'Advanced', ageRanges: ['14-16'], description: 'New Jersey travel team', rating: 4.7, reviews: 71, category: 'team' },
  { id: 413, name: 'Land of Enchantment Camp', organization: 'New Mexico Hoops', instructor: 'Coach Roberto Salazar', contactNumber: '505-555-4014', contactEmail: 'info@nmhoops.com', campDetails: 'Albuquerque summer camp. Skill development and scrimmages.', state: 'NM', city: 'Albuquerque', startDate: 'June 17', endDate: 'June 21', duration: '1 week', price: '$159', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'New Mexico camp', rating: 4.4, reviews: 38, category: 'camps' },
  { id: 414, name: 'Bison Throwdown', organization: 'North Dakota Hoops Authority', instructor: 'Tournament Director Mark Lindgren', contactNumber: '701-555-4015', contactEmail: 'info@ndhoops.com', campDetails: 'Fargo summer tournament. Multiple age divisions, indoor courts.', state: 'ND', city: 'Fargo', startDate: 'July 17', endDate: 'July 20', duration: '4 days', price: '$175/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'North Dakota tournament', rating: 4.4, reviews: 26, category: 'tournament' },
  { id: 415, name: 'Rose City Hoops Camp', organization: 'Portland Court Co', instructor: 'Coach Naomi Park', contactNumber: '503-555-4016', contactEmail: 'info@portlandcourt.com', campDetails: 'Portland summer camp. Strong guard development focus.', state: 'OR', city: 'Portland', startDate: 'July 7', endDate: 'July 12', duration: '1 week', price: '$189', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Oregon camp', rating: 4.6, reviews: 52, category: 'camps' },
  { id: 416, name: 'Ocean State Open', organization: 'Rhode Island Hoops', instructor: 'Tournament Director Anthony Russo', contactNumber: '401-555-4017', contactEmail: 'info@rihoops.com', campDetails: 'Providence summer tournament. Single weekend, fast bracket play.', state: 'RI', city: 'Providence', startDate: 'July 11', endDate: 'July 13', duration: '3 days', price: '$170/team', level: 'Intermediate', ageRanges: ['10-12', '12-14'], description: 'Rhode Island tournament', rating: 4.4, reviews: 31, category: 'tournament' },
  { id: 417, name: 'Palmetto State Camp', organization: 'Carolina South Hoops', instructor: 'Coach Trey Madison', contactNumber: '843-555-4018', contactEmail: 'info@csouthhoops.com', campDetails: 'Charleston summer camp. Beach-front facility with daily scrimmages.', state: 'SC', city: 'Charleston', startDate: 'June 17', endDate: 'June 22', duration: '1 week', price: '$199', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'South Carolina camp', rating: 4.6, reviews: 49, category: 'camps' },
  { id: 418, name: 'Mount Rushmore Tournament', organization: 'South Dakota Hoops Co', instructor: 'Tournament Director Heather Voss', contactNumber: '605-555-4019', contactEmail: 'info@sdhoopsco.com', campDetails: 'Sioux Falls summer tournament. Strong regional draw.', state: 'SD', city: 'Sioux Falls', startDate: 'July 22', endDate: 'July 25', duration: '4 days', price: '$180/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'South Dakota tournament', rating: 4.4, reviews: 24, category: 'tournament' },
  { id: 419, name: 'Green Mountain Hoops Camp', organization: 'Vermont Hoops', instructor: 'Coach Aaron Whitcomb', contactNumber: '802-555-4020', contactEmail: 'info@vermonthoops.com', campDetails: 'Burlington summer camp. Lakefront facility with skills + scrimmages.', state: 'VT', city: 'Burlington', startDate: 'July 14', endDate: 'July 18', duration: '1 week', price: '$169', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Vermont camp', rating: 4.5, reviews: 27, category: 'camps' },
  { id: 420, name: 'Old Dominion Elite (Boys 16U)', organization: 'Virginia Hoops Elite', instructor: 'Coach Lamar Pettiford', contactNumber: '757-555-4021', contactEmail: 'team@vahoopselite.com', campDetails: 'Virginia Beach travel team. Top regional schedule.', state: 'VA', city: 'Virginia Beach', startDate: 'April 1', endDate: 'August 1', duration: '4 months', price: '$900/season', level: 'Advanced', ageRanges: ['14-16'], description: 'Virginia travel team', rating: 4.7, reviews: 78, category: 'team' },
  { id: 421, name: 'Mountaineer Madness', organization: 'West Virginia Hoops', instructor: 'Tournament Director Greg Dunmore', contactNumber: '304-555-4022', contactEmail: 'info@wvhoops.com', campDetails: 'Charleston summer tournament. Single weekend, multiple courts.', state: 'WV', city: 'Charleston', startDate: 'July 18', endDate: 'July 20', duration: '3 days', price: '$175/team', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'West Virginia tournament', rating: 4.4, reviews: 32, category: 'tournament' },
  { id: 422, name: 'Badger State Camp', organization: 'Wisconsin Hoops Network', instructor: 'Coach Hank Bauer', contactNumber: '414-555-4023', contactEmail: 'info@wihoops.com', campDetails: 'Milwaukee summer camp. Skills, conditioning, and scrimmages.', state: 'WI', city: 'Milwaukee', startDate: 'July 7', endDate: 'July 12', duration: '1 week', price: '$179', level: 'Intermediate', ageRanges: ['10-12', '12-14', '14-16'], description: 'Wisconsin camp', rating: 4.5, reviews: 46, category: 'camps' },
  { id: 423, name: 'Cowboy State Showdown', organization: 'Wyoming Hoops Co', instructor: 'Tournament Director Maggie Stiles', contactNumber: '307-555-4024', contactEmail: 'info@wyhoops.com', campDetails: 'Cheyenne summer tournament. Wide-open western fields converted to courts.', state: 'WY', city: 'Cheyenne', startDate: 'July 25', endDate: 'July 27', duration: '3 days', price: '$165/team', level: 'Beginner', ageRanges: ['8-10', '10-12', '12-14'], description: 'Wyoming tournament', rating: 4.3, reviews: 22, category: 'tournament' },
  { id: 424, name: 'Capital Court Elite (Boys 15U)', organization: 'DC Hoops Elite', instructor: 'Coach Marcus Whitfield', contactNumber: '202-555-4025', contactEmail: 'team@dchoopselite.com', campDetails: 'Washington DC travel team. Mid-Atlantic tournament circuit, recruiter exposure.', state: 'DC', city: 'Washington', startDate: 'April 1', endDate: 'July 31', duration: '4 months', price: '$950/season', level: 'Elite', ageRanges: ['14-16'], description: 'DC elite team', rating: 4.7, reviews: 64, category: 'team' },
];

// Assign images: famous-named camps get their hand-picked image,
// everyone else rotates through the verified BBALL_IMAGES pool.
opps.forEach((o, i) => {
  if (NAMED_CAMP_IMAGES[o.id]) {
    o.image = NAMED_CAMP_IMAGES[o.id];
  } else {
    o.image = BBALL_IMAGES[i % BBALL_IMAGES.length];
  }
});
// Bay Area Blaze Skills Workshop override
const bayAreaBlaze = opps.find(o => o.id === 6);
if (bayAreaBlaze) bayAreaBlaze.image = BAY_AREA_BLAZE_IMAGE;

export const OPPORTUNITIES: Opportunity[] = opps;

const REVIEW_TEXTS = [
  'Best summer experience ever. Coaches kept it competitive but fun. My game jumped a level.',
  'Worth every dollar. The film breakdown sessions were huge for me.',
  'My son came back with so much confidence. Already signed up for next year.',
  'Great mix of skill work and live play. Really good vibes around the gym.',
  'Solid program. Coaches knew what they were doing and pushed the players.',
  'Loved the small group ratio. Felt like personal coaching the whole week.',
  'Brackets ran on time, refs were consistent, gym was clean. Top tier organization.',
  'Coaches actually cared about development, not just running the camp. Highly recommend.',
  'My daughter found a new team here. Connections we made were the biggest win.',
  'Some of the best competition we have seen all summer. Great prep for the school season.',
  'Pickup games at night were a blast. Made friends from all over the country.',
  'Director communicates super well. Schedule, location, gear list — all clear.',
];
const REVIEWER_NAMES = [
  'Marcus T.', 'Sandra K.', 'James L.', 'Coach Mike', 'Priya N.', 'Devon R.', 'Erica B.', 'Coach Andre', 'Tomas G.', 'Ashley P.', 'Brian H.', 'Jasmine W.', 'Carlos M.', 'Hannah S.', 'Rico V.', 'Coach Wendy', 'Eli J.', 'Renee F.',
];
const REVIEWER_ROLES: ('Player' | 'Parent' | 'Coach')[] = ['Player', 'Parent', 'Player', 'Coach', 'Parent'];
const REVIEW_DATES = ['Jul 2025', 'Aug 2025', 'Jun 2025', 'Aug 2024', 'Jul 2024', 'Jun 2024'];

function generateReviews(): Review[] {
  const out: Review[] = [];
  let counter = 1;
  for (const opp of OPPORTUNITIES) {
    const num = 3 + (opp.id % 4);
    for (let i = 0; i < num; i++) {
      const idx = (opp.id + i) % REVIEW_TEXTS.length;
      const ratingChoices = [5, 5, 5, 4, 4, 3];
      out.push({
        id: `r${counter++}`,
        programId: opp.id,
        author: REVIEWER_NAMES[(opp.id + i) % REVIEWER_NAMES.length],
        authorRole: REVIEWER_ROLES[(opp.id + i) % REVIEWER_ROLES.length],
        rating: ratingChoices[(opp.id + i) % ratingChoices.length],
        date: REVIEW_DATES[(opp.id + i) % REVIEW_DATES.length],
        text: REVIEW_TEXTS[idx],
      });
    }
  }
  return out;
}

export const SEED_REVIEWS: Review[] = generateReviews();

export const MOCK_USERS: MockUser[] = [
  { id: 'p1', name: 'Jaylen Carter', role: 'Player', detail: 'PG • 16 yrs', city: 'Charlotte', state: 'NC', position: 'PG' },
  { id: 'p2', name: 'Marcus Williams', role: 'Player', detail: 'SG • 15 yrs', city: 'Atlanta', state: 'GA', position: 'SG' },
  { id: 'p3', name: 'Tyler Brooks', role: 'Player', detail: 'SF • 17 yrs', city: 'Los Angeles', state: 'CA', position: 'SF' },
  { id: 'p4', name: 'Andre Mitchell', role: 'Player', detail: 'PF • 16 yrs', city: 'Chicago', state: 'IL', position: 'PF' },
  { id: 'p5', name: 'Devin Howard', role: 'Player', detail: 'C • 17 yrs', city: 'Houston', state: 'TX', position: 'C' },
  { id: 'p6', name: 'Isaiah Reed', role: 'Player', detail: 'PG • 14 yrs', city: 'Brooklyn', state: 'NY', position: 'PG' },
  { id: 'p7', name: 'Cameron Bell', role: 'Player', detail: 'SG • 16 yrs', city: 'Miami', state: 'FL', position: 'SG' },
  { id: 'p8', name: 'Xavier Hayes', role: 'Player', detail: 'SF • 15 yrs', city: 'Detroit', state: 'MI', position: 'SF' },
  { id: 'p9', name: 'Jordan Pierce', role: 'Player', detail: 'PG • 17 yrs', city: 'Philadelphia', state: 'PA', position: 'PG' },
  { id: 'p10', name: 'Malik Thompson', role: 'Player', detail: 'PF • 16 yrs', city: 'Washington', state: 'DC', position: 'PF' },
  { id: 'p11', name: 'Brandon Garcia', role: 'Player', detail: 'C • 15 yrs', city: 'Phoenix', state: 'AZ', position: 'C' },
  { id: 'p12', name: 'Elijah Walker', role: 'Player', detail: 'SG • 14 yrs', city: 'Memphis', state: 'TN', position: 'SG' },
  { id: 'c1', name: 'Coach Andre Patterson', role: 'Coach', detail: 'Chi-Town Inferno', city: 'Chicago', state: 'IL', team: 'Chi-Town Inferno' },
  { id: 'c2', name: 'Coach Maurice Jenkins', role: 'Coach', detail: 'ATL Phoenix', city: 'Atlanta', state: 'GA', team: 'ATL Phoenix' },
  { id: 'c3', name: 'Coach Anthony Brown', role: 'Coach', detail: 'Bay Area Blaze', city: 'Oakland', state: 'CA', team: 'Bay Area Blaze' },
  { id: 'c4', name: 'Coach DeShawn Williams', role: 'Coach', detail: 'NYC Skyline Elite', city: 'New York', state: 'NY', team: 'NYC Skyline Elite' },
  { id: 'd1', name: 'Mike Adler', role: 'Director', detail: 'National Youth Hoops', city: 'Boston', state: 'MA' },
  { id: 'd2', name: 'Carlos Mata', role: 'Director', detail: 'Lone Star Hoops', city: 'Dallas', state: 'TX' },
  { id: 'd3', name: 'Quincy Avery', role: 'Director', detail: 'I PROMISE Hoops', city: 'Akron', state: 'OH' },
];

export const SEED_MESSAGES: Message[] = [
  { id: 'm1', threadId: 't1', fromUserId: 'c1', fromName: 'Coach Andre Patterson', toUserId: 'me', toName: 'You', subject: 'Saw your highlights', body: 'Hey, I reviewed your film and I think you would fit our 16U roster. Are you free this week to chat?', date: '1h ago', read: false, liked: false },
  { id: 'm2', threadId: 't2', fromUserId: 'd2', fromName: 'Carlos Mata', toUserId: 'me', toName: 'You', subject: 'Lone Star Tournament', body: 'Registration for the Texas Lone Star Tournament closes next Friday. Let me know if you need help getting your team signed up.', date: '3h ago', read: false, liked: false },
  { id: 'm3', threadId: 't3', fromUserId: 'c2', fromName: 'Coach Maurice Jenkins', toUserId: 'me', toName: 'You', subject: 'Welcome to FindTheHoop', body: 'Congrats on signing up. Let us know if you need any help finding programs in your area.', date: '2d ago', read: true, liked: true },
];

export const AUTO_REPLIES = [
  'Sounds good — let me check my schedule and get back to you.',
  'Appreciate you reaching out. Talk more soon.',
  'Got it. I will send the details over today.',
  'Yes — let us set something up this week.',
  'Thanks for the message. I will follow up shortly.',
  'Looking forward to it. Stay tuned.',
  'Cool, I am on it. More info coming your way.',
  'Glad you reached out. Let me look into this.',
];
