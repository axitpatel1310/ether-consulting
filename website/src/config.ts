// Site-wide settings. Change these in one place.
export const site = {
  brand: 'Ether Consulting',
  // Cal.com event for the free call: the part after cal.com/ (e.g. 'axit-patel/30min')
  calLink: 'your-handle/30min',
  email: 'talktoether@gmail.com',
  // Social links — replace with your real profile addresses
  social: {
    substack: 'https://substack.com/@ethereducation?utm_source=share&utm_medium=android&r=2to7z4',
    instagram: 'https://www.instagram.com/ether.consulting?fqnt=MWoyZHBxNHg2NjJsaw==',
  },
  // Who gets an email for every form submission (first = main address, others in CC)
  notifyEmails: ['talktoether@gmail.com', 'axitpatel1705@gmail.com'],
  // Supabase (form storage) — Project Settings → API.
  // The publishable/anon key is meant to be public: the database only lets it INSERT form rows.
  supabaseUrl: 'https://zmwicvbharsvkqdmdzex.supabase.co',
  supabaseKey: 'sb_publishable_rSpQ2YlYd_tBnBBXV2ZXUg_DEKV10DI',
  year: new Date().getFullYear(),
};  
