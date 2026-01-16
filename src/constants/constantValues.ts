import { Dimensions } from 'react-native';

export const TOKEN_KEY = '';
export const REFRESH_TOKEN_KEY = 'refresh_token';
export const MAX_RETRIES = 3;
export const RETRY_DELAY = 1000; // Base delay in milliseconds

export const WIDTH = Dimensions.get('screen').width;
export const HEIGHT = Dimensions.get('screen').height;

export const ArtistsData = [
  {
    name: 'Arijit Singh',
    link: 'https://c.saavncdn.com/artists/Arijit_Singh_004_20241118063717_150x150.jpg',
  },
  {
    name: 'Honey Singh',
    link: 'https://c.saavncdn.com/artists/Yo_Yo_Honey_Singh_002_20221216102650_150x150.jpg',
  },
  {
    name: 'Alka Yagnik',
    link: 'https://c.saavncdn.com/artists/Alka_Yagnik_002_20220314192930_150x150.jpg',
  },
  {
    name: 'Jubin Nautiya',
    link: 'https://c.saavncdn.com/artists/Jubin_Nautiyal_003_20231130204020_150x150.jpg',
  },
  {
    name: 'Kishore Kumar',
    link: 'https://c.saavncdn.com/artists/Kishore_Kumar_150x150.jpg',
  },
  {
    name: 'Sonu Nigam',
    link: 'https://c.saavncdn.com/artists/Sonu_Nigam_150x150.jpg',
  },
  {
    name: 'Shreya Ghoshal',
    link: 'https://c.saavncdn.com/artists/Shreya_Ghoshal_007_20241101074144_150x150.jpg',
  },
  {
    name: 'KK',
    link: 'https://c.saavncdn.com/artists/KK_150x150.jpg',
  },
  {
    name: 'Ritviz',
    link: 'https://c.saavncdn.com/artists/Ritviz_150x150.jpg',
  },
  {
    name: 'Lata Mangeshkar',
    link: 'https://c.saavncdn.com/artists/Lata_Mangeshkar_004_20230623105323_500x500.jpg',
  },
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
