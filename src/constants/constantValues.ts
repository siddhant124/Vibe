import { Dimensions } from 'react-native';

export const TOKEN_KEY = '';
export const REFRESH_TOKEN_KEY = 'refresh_token';
export const MAX_RETRIES = 3;
export const RETRY_DELAY = 1000; // Base delay in milliseconds

export const WIDTH = Dimensions.get('screen').width;
export const HEIGHT = Dimensions.get('screen').height;
export const TOTAL_ITEMS = 10;
export const topTenTrendingSongsPrompt =
  'You are the best music suggestions company. Give me list of top 10 trending latest hindi songs in JSON format exactly like: ["Song Title", "Song Title 2"] and DO NOT ADD ANY OTHER TEXT IN RESPONSE JUST GIVE ARRAY OF SONGS';

export const defaultTrendingSongs = [
  'Mai bola hey',
  'Cubicles TVF',
  'Dariya',
  'Aabaad Barbaad',
  'Laal Pari',
  'Sapphire',
  'Girl Like you',
  'APT',
  'Quafarina',
  'Namo Namo',
];

// 1. Bollywood Hits
export const BOLLYWOOD_CATEGORIES = [
  { key: 'bollywood2026', title: 'Bollywood 2026', query: 'Bollywood 2026' },
  { key: 'bollywood2025', title: 'Bollywood 2025', query: 'Bollywood 2025' },
  { key: 'bollywood2024', title: 'Bollywood 2024', query: 'Bollywood 2024' },
  { key: 'bollywood2023', title: 'Bollywood 2023', query: 'Bollywood 2023' },
  { key: 'bollywood2022', title: 'Bollywood 2022', query: 'Bollywood 2022' },
  { key: 'bollywood2021', title: 'Bollywood 2021', query: 'Bollywood 2021' },
  { key: 'bollywood2020', title: 'Bollywood 2020', query: 'Bollywood 2020' },
  { key: 'bollywood2010s', title: 'Bollywood 2010s', query: 'Bollywood 2010s Hits' },
  { key: 'bollywood2000s', title: 'Bollywood 2000s', query: 'Bollywood 2000s Hits' },
  { key: 'bollywood90s', title: "Bollywood 90's", query: 'Bollywood 90s Hits' },
  { key: 'bollywood80s', title: "Bollywood 80's", query: 'Bollywood 80s Hits' },
  { key: 'bollywood70s', title: "Bollywood 70's", query: 'Bollywood 70s Hits' },
  { key: 'evergreenbollywood', title: 'Evergreen Bollywood', query: 'Evergreen Bollywood Songs' },
  { key: 'newbollywood', title: 'Latest Bollywood', query: 'Latest Bollywood Songs' },
  { key: 'bollywoodromance', title: 'Bollywood Romance', query: 'Bollywood Romantic Songs' },
  { key: 'bollywooddance', title: 'Bollywood Dance Hits', query: 'Bollywood Dance Songs' },
  { key: 'bollywoodsad', title: 'Bollywood Sad Songs', query: 'Bollywood Sad Songs' },
  { key: 'bollywoodparty', title: 'Bollywood Party', query: 'Bollywood Party Songs' },
  { key: 'bollywoodacoustic', title: 'Bollywood Acoustic', query: 'Bollywood Acoustic Songs' },
  { key: 'bollywoodunplugged', title: 'Bollywood Unplugged', query: 'Bollywood Unplugged Songs' },
];

// 2. Mood & Feelings
export const MOOD_CATEGORIES = [
  { key: 'happyvibes', title: 'Happy Vibes', query: 'Happy Hindi Songs' },
  { key: 'sadvibes', title: 'Sad Vibes', query: 'Sad Hindi Songs' },
  { key: 'romanticvibes', title: 'Romantic Vibes', query: 'Romantic Hindi Songs' },
  { key: 'heartbreaksongs', title: 'Heartbreak Songs', query: 'Heartbreak Songs Hindi' },
  { key: 'feelgood', title: 'Feel Good', query: 'Feel Good Songs' },
  { key: 'chillvibes', title: 'Chill Vibes', query: 'Chill Music' },
  { key: 'peaceful', title: 'Peaceful Music', query: 'Peaceful Relaxing Music' },
  { key: 'melancholy', title: 'Melancholy', query: 'Melancholic Indie Songs' },
  { key: 'nostalgic', title: 'Nostalgic Hits', query: 'Nostalgic Hindi Songs' },
  { key: 'soulful', title: 'Soulful Songs', query: 'Soulful Hindi Songs' },
  { key: 'motivation', title: 'Motivation', query: 'Motivational Songs Hindi' },
  { key: 'confidence', title: 'Confidence Boost', query: 'Confidence Boost Songs' },
  { key: 'goodmorning', title: 'Good Morning', query: 'Good Morning Songs' },
  { key: 'latenight', title: 'Late Night Vibes', query: 'Late Night Chill Songs' },
  { key: 'rainyvibes', title: 'Rainy Day', query: 'Rainy Day Hindi Songs' },
  { key: 'dreamy', title: 'Dreamy Sounds', query: 'Dreamy Indie Songs' },
  { key: 'positiveenergy', title: 'Positive Energy', query: 'Positive Energy Songs' },
  { key: 'deepthoughts', title: 'Deep Thoughts', query: 'Deep Meaningful Songs' },
  { key: 'movingon', title: 'Moving On', query: 'Moving On Songs' },
  { key: 'selflove', title: 'Self Love', query: 'Self Love Songs' },
];

// 3. Party, Dance & Workout
export const PARTY_CATEGORIES = [
  { key: 'partyhits', title: 'Party Hits', query: 'Best Party Songs' },
  { key: 'bollywoodparty', title: 'Bollywood Party', query: 'Bollywood Party Songs' },
  { key: 'punjabiparty', title: 'Punjabi Party', query: 'Punjabi Party Songs' },
  { key: 'edm', title: 'EDM Hits', query: 'EDM Hits' },
  { key: 'clubhits', title: 'Club Anthems', query: 'Club Anthems' },
  { key: 'dancemix', title: 'Dance Mix', query: 'Dance Music Hits' },
  { key: 'weddingdance', title: 'Wedding Dance', query: 'Indian Wedding Dance Songs' },
  { key: 'sangeet', title: 'Sangeet Special', query: 'Sangeet Dance Songs' },
  { key: 'bhangra', title: 'Bhangra Beats', query: 'Bhangra Songs' },
  { key: 'desihiphop', title: 'Desi Hip-Hop', query: 'Desi Hip Hop Hits' },
  { key: 'gymmotivation', title: 'Gym Motivation', query: 'Gym Motivation Songs' },
  { key: 'workoutmix', title: 'Workout Mix', query: 'Workout Music Mix' },
  { key: 'running', title: 'Running Playlist', query: 'Running Workout Songs' },
  { key: 'highenergy', title: 'High Energy', query: 'High Energy Dance Songs' },
  { key: 'electropop', title: 'Electro Pop', query: 'Electro Pop Hits' },
  { key: 'remixparty', title: 'Remix Party', query: 'Bollywood Party Remixes' },
  { key: '90sdance', title: "90's Dance Hits", query: '90s Dance Hits' },
  { key: '2000sdance', title: '2000s Dance Hits', query: '2000s Dance Hits' },
  { key: 'internationalparty', title: 'International Party', query: 'International Party Songs' },
  { key: 'festivalbeats', title: 'Festival Beats', query: 'Festival EDM Anthems' },
];

// 4. Indian Languages
export const INDIAN_LANGUAGE_CATEGORIES = [
  { key: 'hindisongs', title: 'Hindi Hits', query: 'Hindi Hit Songs' },
  { key: 'punjabisongs', title: 'Punjabi Hits', query: 'Punjabi Hit Songs' },
  { key: 'tamilhits', title: 'Tamil Hits', query: 'Tamil Hit Songs' },
  { key: 'teluguhits', title: 'Telugu Hits', query: 'Telugu Hit Songs' },
  { key: 'malayalamhits', title: 'Malayalam Hits', query: 'Malayalam Hit Songs' },
  { key: 'kannadahits', title: 'Kannada Hits', query: 'Kannada Hit Songs' },
  { key: 'marathihits', title: 'Marathi Hits', query: 'Marathi Hit Songs' },
  { key: 'bengalihits', title: 'Bengali Hits', query: 'Bengali Hit Songs' },
  { key: 'gujaratihits', title: 'Gujarati Hits', query: 'Gujarati Hit Songs' },
  { key: 'bhojpurihits', title: 'Bhojpuri Hits', query: 'Bhojpuri Hit Songs' },
  { key: 'assamesehits', title: 'Assamese Hits', query: 'Assamese Hit Songs' },
  { key: 'odiahits', title: 'Odia Hits', query: 'Odia Hit Songs' },
  { key: 'rajasthanifolk', title: 'Rajasthani Folk', query: 'Rajasthani Folk Songs' },
  { key: 'haryanvihits', title: 'Haryanvi Hits', query: 'Haryanvi Hit Songs' },
  { key: 'sindhisongs', title: 'Sindhi Songs', query: 'Sindhi Hit Songs' },
  { key: 'urdughazals', title: 'Urdu Ghazals', query: 'Urdu Ghazal Songs' },
  { key: 'indianfolk', title: 'Indian Folk', query: 'Indian Folk Songs' },
  { key: 'marathibhakti', title: 'Marathi Bhakti', query: 'Marathi Bhakti Songs' },
  { key: 'tamilmelody', title: 'Tamil Melodies', query: 'Tamil Melody Songs' },
  { key: 'telugumelody', title: 'Telugu Melodies', query: 'Telugu Melody Songs' },
];

// 5. International Genres
export const INTERNATIONAL_CATEGORIES = [
  { key: 'englishpop', title: 'English Pop', query: 'English Pop Hits' },
  { key: 'internationalrock', title: 'Rock Classics', query: 'Rock Classic Songs' },
  { key: 'alternativerock', title: 'Alternative Rock', query: 'Alternative Rock Hits' },
  { key: 'indierock', title: 'Indie Rock', query: 'Indie Rock Songs' },
  { key: 'hiphop', title: 'Hip-Hop', query: 'Hip Hop Hits' },
  { key: 'raphits', title: 'Rap Hits', query: 'Rap Hit Songs' },
  { key: 'rnb', title: 'R&B', query: 'R&B Hits' },
  { key: 'soulmusic', title: 'Soul Music', query: 'Soul Music Classics' },
  { key: 'jazz', title: 'Jazz Lounge', query: 'Jazz Lounge Music' },
  { key: 'blues', title: 'Blues Classics', query: 'Blues Classics' },
  { key: 'country', title: 'Country Music', query: 'Country Music Hits' },
  { key: 'reggae', title: 'Reggae', query: 'Reggae Hits' },
  { key: 'latinpop', title: 'Latin Pop', query: 'Latin Pop Hits' },
  { key: 'kpop', title: 'K-Pop', query: 'K-Pop Hits' },
  { key: 'jpop', title: 'J-Pop', query: 'Japanese Pop Hits' },
  { key: 'afrobeats', title: 'Afrobeats', query: 'Afrobeats Hits' },
  { key: 'classicrock', title: 'Classic Rock', query: 'Classic Rock Anthems' },
  { key: 'heavymetal', title: 'Heavy Metal', query: 'Heavy Metal Hits' },
  { key: 'synthpop', title: 'Synth Pop', query: 'Synth Pop Hits' },
  { key: 'classicalwestern', title: 'Western Classical', query: 'Western Classical Music' },
];

// 6. Punjabi & Indie
export const PUNJABI_INDIE_CATEGORIES = [
  { key: 'punjabitrending', title: 'Punjabi Trending', query: 'Punjabi Trending Songs' },
  { key: 'punjabilove', title: 'Punjabi Love Songs', query: 'Punjabi Romantic Songs' },
  { key: 'punjabisad', title: 'Punjabi Sad Songs', query: 'Punjabi Sad Songs' },
  { key: 'punjabifolk', title: 'Punjabi Folk', query: 'Punjabi Folk Songs' },
  { key: 'punjabirap', title: 'Punjabi Rap', query: 'Punjabi Rap Songs' },
  { key: 'punjabiworkout', title: 'Punjabi Workout', query: 'Punjabi Workout Songs' },
  { key: 'punjabivibes', title: 'Punjabi Vibes', query: 'Punjabi Chill Songs' },
  { key: 'punjabiold', title: 'Old Punjabi Classics', query: 'Old Punjabi Songs' },
  { key: 'punjabiromanticduets', title: 'Punjabi Duets', query: 'Punjabi Romantic Duets' },
  { key: 'punjabiremix', title: 'Punjabi Remixes', query: 'Punjabi Remix Songs' },
  { key: 'indieindia', title: 'Indian Indie', query: 'Indian Indie Music' },
  { key: 'indiepop', title: 'Indie Pop', query: 'Indie Pop Songs' },
  { key: 'indieromantic', title: 'Indie Romance', query: 'Indian Indie Romantic Songs' },
  { key: 'indiesad', title: 'Indie Sad Songs', query: 'Indian Indie Sad Songs' },
  { key: 'indieacoustic', title: 'Indie Acoustic', query: 'Indian Indie Acoustic Songs' },
  { key: 'indieunplugged', title: 'Indie Unplugged', query: 'Indian Indie Unplugged' },
  { key: 'bedroompop', title: 'Bedroom Pop', query: 'Bedroom Pop Hits' },
  { key: 'dreamypop', title: 'Dream Pop', query: 'Dream Pop Music' },
  { key: 'singersongwriter', title: 'Singer-Songwriter', query: 'Singer Songwriter Hits' },
  { key: 'indieclassics', title: 'Indie Classics', query: 'Indian Indie Classics' },
];

// 7. Devotional & Spiritual
export const DEVOTIONAL_CATEGORIES = [
  { key: 'bhajans', title: 'Bhajans', query: 'Hindi Bhajans' },
  { key: 'hanumanbhajan', title: 'Hanuman Bhajans', query: 'Hanuman Bhajans' },
  { key: 'krishnabhajan', title: 'Krishna Bhajans', query: 'Krishna Bhajans' },
  { key: 'ramdhun', title: 'Ram Bhajans', query: 'Shri Ram Bhajans' },
  { key: 'shivbhajan', title: 'Shiva Bhajans', query: 'Shiva Bhajans' },
  { key: 'ganeshbhajan', title: 'Ganesh Bhajans', query: 'Ganesh Bhajans' },
  { key: 'durgabhajan', title: 'Durga Bhajans', query: 'Durga Mata Bhajans' },
  { key: 'sai_bhajan', title: 'Sai Baba Bhajans', query: 'Sai Baba Bhajans' },
  { key: 'aarti', title: 'Aartis', query: 'Popular Hindu Aartis' },
  { key: 'mantras', title: 'Mantras', query: 'Hindu Mantras' },
  { key: 'meditation', title: 'Meditation Music', query: 'Meditation Music' },
  { key: 'yogamusic', title: 'Yoga Music', query: 'Yoga Relaxation Music' },
  { key: 'spiritual', title: 'Spiritual Music', query: 'Spiritual Music India' },
  { key: 'sufi', title: 'Sufi Music', query: 'Sufi Songs' },
  { key: 'qawwali', title: 'Qawwali', query: 'Famous Qawwali Songs' },
  { key: 'ghazals', title: 'Ghazals', query: 'Best Hindi Ghazals' },
  { key: 'islamic', title: 'Islamic Devotional', query: 'Islamic Nasheed' },
  { key: 'christian', title: 'Christian Worship', query: 'Christian Worship Songs' },
  { key: 'buddhist', title: 'Buddhist Chants', query: 'Buddhist Chanting Music' },
  { key: 'peacefulchants', title: 'Peaceful Chants', query: 'Peaceful Spiritual Chants' },
];

// 8. Artists: Bollywood & Indian
export const INDIAN_ARTIST_CATEGORIES = [
  { key: 'arijitsingh', title: 'Arijit Singh', query: 'Arijit Singh Hit Songs' },
  { key: 'shreyaghoshal', title: 'Shreya Ghoshal', query: 'Shreya Ghoshal Hit Songs' },
  { key: 'sonunigam', title: 'Sonu Nigam', query: 'Sonu Nigam Hit Songs' },
  { key: 'arahman', title: 'A. R. Rahman', query: 'A R Rahman Hit Songs' },
  { key: 'atifaslam', title: 'Atif Aslam', query: 'Atif Aslam Hit Songs' },
  { key: 'jubinnautiyal', title: 'Jubin Nautiyal', query: 'Jubin Nautiyal Hit Songs' },
  { key: 'armaanmalik', title: 'Armaan Malik', query: 'Armaan Malik Hit Songs' },
  { key: 'darshanraval', title: 'Darshan Raval', query: 'Darshan Raval Hit Songs' },
  { key: 'kk', title: 'KK', query: 'KK Hindi Hit Songs' },
  { key: 'mohitchauhan', title: 'Mohit Chauhan', query: 'Mohit Chauhan Hit Songs' },
  { key: 'sunidhichauhan', title: 'Sunidhi Chauhan', query: 'Sunidhi Chauhan Hit Songs' },
  { key: 'nehakakkar', title: 'Neha Kakkar', query: 'Neha Kakkar Hit Songs' },
  { key: 'honey_singh', title: 'Yo Yo Honey Singh', query: 'Yo Yo Honey Singh Hit Songs' },
  { key: 'badshah_artist', title: 'Badshah', query: 'Badshah Hit Songs' },
  { key: 'diljitdosanjh', title: 'Diljit Dosanjh', query: 'Diljit Dosanjh Hit Songs' },
  { key: 'apdhillon_artist', title: 'AP Dhillon', query: 'AP Dhillon Hit Songs' },
  { key: 'karanaujla_artist', title: 'Karan Aujla', query: 'Karan Aujla Hit Songs' },
  { key: 'shubh_artist', title: 'Shubh', query: 'Shubh Hit Songs' },
  { key: 'gururandhawa', title: 'Guru Randhawa', query: 'Guru Randhawa Hit Songs' },
  { key: 'sidhumoosewala', title: 'Sidhu Moose Wala', query: 'Sidhu Moose Wala Hit Songs' },
];

// 9. Artists: International
export const INTERNATIONAL_ARTIST_CATEGORIES = [
  { key: 'taylorswift', title: 'Taylor Swift', query: 'Taylor Swift Hit Songs' },
  { key: 'edsheeran', title: 'Ed Sheeran', query: 'Ed Sheeran Hit Songs' },
  { key: 'theweeknd', title: 'The Weeknd', query: 'The Weeknd Hit Songs' },
  { key: 'justinbieber', title: 'Justin Bieber', query: 'Justin Bieber Hit Songs' },
  { key: 'brunomars', title: 'Bruno Mars', query: 'Bruno Mars Hit Songs' },
  { key: 'arianagrande', title: 'Ariana Grande', query: 'Ariana Grande Hit Songs' },
  { key: 'billieeilish', title: 'Billie Eilish', query: 'Billie Eilish Hit Songs' },
  { key: 'dualipa', title: 'Dua Lipa', query: 'Dua Lipa Hit Songs' },
  { key: 'eminem', title: 'Eminem', query: 'Eminem Hit Songs' },
  { key: 'drake', title: 'Drake', query: 'Drake Hit Songs' },
  { key: 'rihanna', title: 'Rihanna', query: 'Rihanna Hit Songs' },
  { key: 'adele', title: 'Adele', query: 'Adele Hit Songs' },
  { key: 'coldplay', title: 'Coldplay', query: 'Coldplay Hit Songs' },
  { key: 'maroon5', title: 'Maroon 5', query: 'Maroon 5 Hit Songs' },
  { key: 'alanwalker', title: 'Alan Walker', query: 'Alan Walker Hit Songs' },
  { key: 'marshmello', title: 'Marshmello', query: 'Marshmello Hit Songs' },
  { key: 'davguetta', title: 'David Guetta', query: 'David Guetta Hit Songs' },
  { key: 'avicii', title: 'Avicii', query: 'Avicii Hit Songs' },
  { key: 'harrystyles', title: 'Harry Styles', query: 'Harry Styles Hit Songs' },
  { key: 'selenagomez', title: 'Selena Gomez', query: 'Selena Gomez Hit Songs' },
];

// 10. Special Collections
export const SPECIAL_CATEGORIES = [
  { key: 'trendingindia', title: 'Trending in India', query: 'Trending Songs India' },
  { key: 'top50india', title: 'Top 50 India', query: 'Top 50 Songs India' },
  { key: 'globalhits', title: 'Global Top Hits', query: 'Global Top Hits' },
  { key: 'viralreels', title: 'Viral Reels Songs', query: 'Viral Instagram Reels Songs' },
  { key: 'instagramhits', title: 'Instagram Hits', query: 'Trending Instagram Songs' },
  { key: 'shortsvibes', title: 'YouTube Shorts Hits', query: 'Trending YouTube Shorts Songs' },
  { key: 'mashups', title: 'Mashups', query: 'Popular Song Mashups' },
  { key: 'remixes', title: 'Remixes', query: 'Popular Music Remixes' },
  { key: 'covers', title: 'Cover Songs', query: 'Popular Cover Songs' },
  { key: 'duets', title: 'Duets', query: 'Best Duet Songs' },
  { key: 'soundtracks', title: 'Movie Soundtracks', query: 'Best Movie Soundtracks' },
  { key: 'webseries', title: 'Web Series Songs', query: 'Popular Indian Web Series Songs' },
  { key: 'anime', title: 'Anime Soundtracks', query: 'Popular Anime Soundtracks' },
  { key: 'gaming', title: 'Gaming Music', query: 'Gaming Music Playlist' },
  { key: 'backgroundmusic', title: 'Background Music', query: 'Background Music Playlist' },
  { key: 'instrumentals', title: 'Instrumentals', query: 'Popular Instrumental Music' },
  { key: 'pianomusic', title: 'Piano Music', query: 'Relaxing Piano Music' },
  { key: 'guitaracoustic', title: 'Acoustic Guitar', query: 'Acoustic Guitar Songs' },
  { key: 'sleepmusic', title: 'Sleep Music', query: 'Deep Sleep Music' },
  { key: 'studyfocus', title: 'Study & Focus', query: 'Study Focus Music' },
];

type SongCategory = {
  key: string;
  title: string;
  query: string;
};

const SONG_CATEGORY_GROUPS: SongCategory[][] = [
  BOLLYWOOD_CATEGORIES,
  MOOD_CATEGORIES,
  PARTY_CATEGORIES,
];

export const HOME_LANGUAGE_FILTERS = [
  { key: 'all', label: 'All', apiValue: undefined },
  { key: 'hindi', label: 'Hindi', apiValue: 'hindi' },
  { key: 'punjabi', label: 'Punjabi', apiValue: 'punjabi' },
  { key: 'english', label: 'English', apiValue: 'english' },
  { key: 'tamil', label: 'Tamil', apiValue: 'tamil' },
  { key: 'telugu', label: 'Telugu', apiValue: 'telugu' },
];

export const MOOD_BROWSE_CHIPS = [
  { label: 'Chill Vibes', query: 'Chill Hindi Indie Songs' },
  { label: 'Workout', query: 'Gym Workout Motivation Songs' },
  { label: 'Romantic', query: 'Bollywood Romantic Hits' },
  { label: 'Party Mode', query: 'Best Bollywood Party Songs' },
  { label: 'Focus', query: 'Study Focus Instrumental Music' },
  { label: '90s Retro', query: 'Bollywood 90s Evergreen Hits' },
  { label: 'Sufi & Soul', query: 'Sufi Soulful Songs' },
];

export const selectRandomSongCategories = (): SongCategory[] =>
  SONG_CATEGORY_GROUPS.map((categories, groupIndex) => {
    const category = categories[Math.floor(Math.random() * categories.length)];

    return {
      ...category,
      key: `group_${groupIndex}_${category.key}`,
    };
  });

export const ArtistsData = [
  {
    "name": "Arijit Singh",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Arijit_Singh_004_20241118063717_50x50.jpg"
  },
  {
    "name": "Shreya Ghoshal",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Shreya_Ghoshal_007_20241101074144_50x50.jpg"
  },
  {
    "name": "Sonu Nigam",
    "language": [
      "Hindi",
      "Punjabi"
    ],
    "link": "https://c.saavncdn.com/artists/Sonu_Nigam_003_20260813182013_50x50.jpg"
  },
  {
    "name": "A. R. Rahman",
    "language": [
      "Hindi",
      "Punjabi",
      "Tamil",
      "Telugu"
    ],
    "link": "https://c.saavncdn.com/artists/AR_Rahman_002_20210120084455_50x50.jpg"
  },
  {
    "name": "Armaan Malik",
    "language": [
      "Hindi",
      "Punjabi"
    ],
    "link": "https://c.saavncdn.com/artists/Armaan_Malik_006_20260813132832_50x50.jpg"
  },
  {
    "name": "Jubin Nautiyal",
    "language": [
      "Hindi",
      "Punjabi"
    ],
    "link": "https://c.saavncdn.com/artists/Jubin_Nautiyal_003_20231130204020_50x50.jpg"
  },
  {
    "name": "Mohit Chauhan",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Mohit_Chauhan_50x50.jpg"
  },
  {
    "name": "KK",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/KK_50x50.jpg"
  },
  {
    "name": "Vishal Mishra",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Vishal_Mishra_005_20251120085316_50x50.jpg"
  },
  {
    "name": "Neha Kakkar",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Neha_Kakkar_007_20241212115832_50x50.jpg"
  },
  {
    "name": "Badshah",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Badshah_006_20241118064015_50x50.jpg"
  },
  {
    "name": "Yo Yo Honey Singh",
    "language": "Punjabi",
    "link": "https://c.saavncdn.com/artists/Yo_Yo_Honey_Singh_004_20260811095253_50x50.jpg"
  },
  {
    "name": "Diljit Dosanjh",
    "language": "Punjabi",
    "link": "https://c.saavncdn.com/artists/Diljit_Dosanjh_005_20231025073054_50x50.jpg"
  },
  {
    "name": "Sidhu Moose Wala",
    "language": "Punjabi",
    "link": "https://c.saavncdn.com/artists/Sidhu_Moose_Wala_004_20250617183705_50x50.jpg"
  },
  {
    "name": "AP Dhillon",
    "language": "Punjabi",
    "link": "https://c.saavncdn.com/artists/AP_Dhillon_004_20251023102150_50x50.jpg"
  },
  {
    "name": "Shubh",
    "language": "Punjabi",
    "link": "https://c.saavncdn.com/artists/Shubh_000_20220921112507_50x50.jpg"
  },
  {
    "name": "Karan Aujla",
    "language": "Punjabi",
    "link": "https://c.saavncdn.com/artists/Karan_Aujla_005_20260925061936_50x50.jpg"
  },
  {
    "name": "Guru Randhawa",
    "language": "Punjabi",
    "link": "https://c.saavncdn.com/artists/Guru_Randhawa_004_20250701125845_50x50.jpg"
  },
  {
    "name": "B Praak",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/B_Praak_001_20191118112005_50x50.jpg"
  },
  {
    "name": "Darshan Raval",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Darshan_Raval_006_20250807060352_50x50.jpg"
  },
  {
    "name": "Anuv Jain",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Anuv_Jain_001_20231206073013_50x50.jpg"
  },
  {
    "name": "Prateek Kuhad",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Prateek_Kuhad_006_20260515064251_50x50.jpg"
  },
  {
    "name": "Lucky Ali",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Lucky_Ali_004_20240227102228_50x50.jpg"
  },
  {
    "name": "Shaan",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Shaan_006_20261012091314_50x50.jpg"
  },
  {
    "name": "Sunidhi Chauhan",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Sunidhi_Chauhan_005_20250515061617_50x50.jpg"
  },
  {
    "name": "Alka Yagnik",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Alka_Yagnik_002_20220314192930_50x50.jpg"
  },
  {
    "name": "Kumar Sanu",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Kumar_Sanu_50x50.jpg"
  },
  {
    "name": "Udit Narayan",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Udit_Narayan_004_20241029065120_50x50.jpg"
  },
  {
    "name": "Kavita Krishnamurthy",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Kavita_Krishnamurthy_003_20241029065255_50x50.jpg"
  },
  {
    "name": "Lata Mangeshkar",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Lata_Mangeshkar_004_20230623105323_50x50.jpg"
  },
  {
    "name": "Kishore Kumar",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Kishore_Kumar_50x50.jpg"
  },
  {
    "name": "Mohammed Rafi",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Mohammed_Rafi_50x50.jpg"
  },
  {
    "name": "Jagjit Singh",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Jagjit_Singh_50x50.jpg"
  },
  {
    "name": "Hariharan",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Hariharan_50x50.jpg"
  },
  {
    "name": "Sukhwinder Singh",
    "language": [
      "Hindi",
      "Punjabi"
    ],
    "link": "https://c.saavncdn.com/artists/Sukhwinder_Singh_003_20240715112657_50x50.jpg"
  },
  {
    "name": "Kailash Kher",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Kailash_Kher_003_20200114120508_50x50.jpg"
  },
  {
    "name": "Sachet Tandon",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Sachet_Tandon_20191129105330_50x50.jpg"
  },
  {
    "name": "Parampara Tandon",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Parampara_Thakur_20191130070743_50x50.jpg"
  },
  {
    "name": "Vishal Dadlani",
    "language": [
      "Hindi",
      "Punjabi"
    ],
    "link": "https://c.saavncdn.com/artists/Vishal_Dadlani_50x50.png"
  },
  {
    "name": "Shekhar Ravjiani",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Shekhar_Ravjiani_003_20231030085118_50x50.jpg"
  },
  {
    "name": "Shankar Mahadevan",
    "language": [
      "Hindi",
      "Punjabi"
    ],
    "link": "https://c.saavncdn.com/artists/Shankar_Mahadevan_50x50.jpg"
  },
  {
    "name": "Suresh Wadkar",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Suresh_Wadkar_005_20230825062730_50x50.jpg"
  },
  {
    "name": "Papon",
    "language": [
      "Hindi",
      "Punjabi"
    ],
    "link": "https://c.saavncdn.com/artists/Papon_50x50.jpg"
  },
  {
    "name": "Benny Dayal",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Benny_Dayal_50x50.jpg"
  },
  {
    "name": "Monali Thakur",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Monali_Thakur_50x50.jpg"
  },
  {
    "name": "Asees Kaur",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Asees_Kaur_007_20250303070610_50x50.jpg"
  },
  {
    "name": "Jonita Gandhi",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Jonita_Gandhi_003_20180507091741_50x50.jpg"
  },
  {
    "name": "Palak Muchhal",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Palak_Muchhal_004_20250422120342_50x50.jpg"
  },
  {
    "name": "Tulsi Kumar",
    "language": "Hindi",
    "link": "https://c.saavncdn.com/artists/Tulsi_Kumar_006_20251123185308_50x50.jpg"
  },
  {
    "name": "Taylor Swift",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Taylor_Swift_003_20200226074119_50x50.jpg"
  },
  {
    "name": "Ed Sheeran",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Ed_Sheeran_002_20250625073038_50x50.jpg"
  },
  {
    "name": "The Weeknd",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/The_Weeknd_002_20241003071400_50x50.jpg"
  },
  {
    "name": "Justin Bieber",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Justin_Bieber_005_20201127112218_50x50.jpg"
  },
  {
    "name": "Bruno Mars",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Bruno_Mars_003_20260324060413_50x50.jpg"
  },
  {
    "name": "Ariana Grande",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Ariana_Grande_007_20260616180049_50x50.jpg"
  },
  {
    "name": "Billie Eilish",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Billie_Eilish_20190211151539_50x50.jpg"
  },
  {
    "name": "Dua Lipa",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Dua_Lipa_004_20231120090922_50x50.jpg"
  },
  {
    "name": "Rihanna",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Rihanna_002_20250102114144_50x50.jpg"
  },
  {
    "name": "Beyonce",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Beyonce_50x50.jpg"
  },
  {
    "name": "Adele",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Adele_50x50.jpg"
  },
  {
    "name": "Lady Gaga",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Lady_Gaga_005_20250911070220_50x50.jpg"
  },
  {
    "name": "Katy Perry",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Katy_Perry_004_20200616105931_50x50.jpg"
  },
  {
    "name": "Selena Gomez",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Selena_Gomez_003_20231023065157_50x50.jpg"
  },
  {
    "name": "Miley Cyrus",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Miley_Cyrus_003_20260420101713_50x50.jpg"
  },
  {
    "name": "Shawn Mendes",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Shawn_Mendes_50x50.jpg"
  },
  {
    "name": "Charlie Puth",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Charlie_Puth_004_20221012071125_50x50.jpg"
  },
  {
    "name": "Harry Styles",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Harry_Styles_50x50.jpg"
  },
  {
    "name": "Zayn Malik",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Zayn_Malik_004_20260619190432_50x50.jpg"
  },
  {
    "name": "Justin Timberlake",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Justin_Timberlake_50x50.jpg"
  },
  {
    "name": "Michael Jackson",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Michael_Jackson_50x50.jpg"
  },
  {
    "name": "Elvis Presley",
    "language": "English",
    "link": "https://c.saavncdn.com/439/Can-t-Help-Falling-ln-Love-English-2016-50x50.jpg"
  },
  {
    "name": "Freddie Mercury",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Freddie_Mercury_50x50.jpg"
  },
  {
    "name": "John Lennon",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/John_Lennon_50x50.jpg"
  },
  {
    "name": "Paul McCartney",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Paul_Mccartney_002_20260616180155_50x50.jpg"
  },
  {
    "name": "Bob Marley",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Bob_Marley_50x50.jpg"
  },
  {
    "name": "Eminem",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Eminem_003_20240403152835_50x50.jpg"
  },
  {
    "name": "Drake",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Drake_006_20260520062317_50x50.jpg"
  },
  {
    "name": "Kendrick Lamar",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Kendrick_Lamar_50x50.jpg"
  },
  {
    "name": "Post Malone",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Post_Malone_004_20190911070147_50x50.jpg"
  },
  {
    "name": "Travis Scott",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Travis_Scott_20190823072138_50x50.jpg"
  },
  {
    "name": "Snoop Dogg",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Snoop_Dogg_001_20240103100254_50x50.jpg"
  },
  {
    "name": "Kanye West",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Kanye_West_002_20200822050858_50x50.jpg"
  },
  {
    "name": "Jay-Z",
    "language": "English",
    "link": "https://www.jiosaavn.com/_i/3.0/artist-default-film.png"
  },
  {
    "name": "50 Cent",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/50_Cent_50x50.jpg"
  },
  {
    "name": "J. Cole",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/J__Cole_001_20260324062211_50x50.jpg"
  },
  {
    "name": "Doja Cat",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Doja_Cat_20200218145042_50x50.jpg"
  },
  {
    "name": "SZA",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/SZA_20200218144820_50x50.jpg"
  },
  {
    "name": "Lana Del Rey",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Lana_Del_Rey_003_20260420101058_50x50.jpg"
  },
  {
    "name": "The Chainsmokers",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/The_Chainsmokers_50x50.jpg"
  },
  {
    "name": "Marshmello",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Marshmello_20190123065408_50x50.jpg"
  },
  {
    "name": "David Guetta",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/David_Guetta_004_20260324060455_50x50.jpg"
  },
  {
    "name": "Calvin Harris",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Calvin_Harris_50x50.jpg"
  },
  {
    "name": "Avicii",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Avicii_002_20231227075611_50x50.jpg"
  },
  {
    "name": "Alan Walker",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Alan_Walker_003_20231116095443_50x50.jpg"
  },
  {
    "name": "Martin Garrix",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Martin_Garrix_004_20200303120820_50x50.jpg"
  },
  {
    "name": "Armin van Buuren",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Armin_Van_Buuren_002_20231201081859_50x50.jpg"
  },
  {
    "name": "Kygo",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Kygo_004_20200226104030_50x50.jpg"
  },
  {
    "name": "Hans Zimmer",
    "language": "English",
    "link": "https://c.saavncdn.com/606/The-Dark-Knight-Rises-English-2012-20180423192208-50x50.jpg"
  },
  {
    "name": "Coldplay",
    "language": "English",
    "link": "https://c.saavncdn.com/artists/Coldplay_002_20241003070447_50x50.jpg"
  }
];


export const LanguagesData = [
  { name: 'Hindi', char: 'ह', color: '#FF6B6B', darkColor: '#E63946' },
  { name: 'English', char: 'E', color: '#39d4c9ff', darkColor: '#249187' },
  { name: 'Marathi', char: 'म', color: '#b93beeff', darkColor: '#E0A800' },
  { name: 'Tamil', char: 'த', color: '#6BCB77', darkColor: '#3A9955' },
  { name: 'Telugu', char: 'త', color: '#4D96FF', darkColor: '#1E5FBA' },
  { name: 'Gujarati', char: 'ગ', color: '#F06595', darkColor: '#C2185B' },
  { name: 'Kannada', char: 'ಕ', color: '#845EC2', darkColor: '#5A3A91' },
];
