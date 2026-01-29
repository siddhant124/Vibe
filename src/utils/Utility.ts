import { SongResponseType } from '../type/SearchSongByQueryType';

const date = new Date();

export const generate6DigitFromUID = (uid: string): string => {
  // Simple hash: get numeric value from UID slice
  let num = 0;
  for (let i = 0; i < uid.length; i++) {
    num += uid.charCodeAt(i);
  }
  return 'User-' + (10000000 + (num % 90000000)).toString(); // ensures 6-digit format
};

export const getGreeting = () => {
  const hour = date.getHours();
  if (hour < 12) return 'Good Morning, ';
  if (hour < 18) return 'Good Afternoon, ';
  return 'Good Evening, ';
};

// for time we will get formatted time with sec, min and hr units
export const formatDurationWithUnits = (totalSeconds: number) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }

  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }

  return `${seconds}s`;
};

// getting artist names from api response in comma sepetared
export const getArtistsName = (artists: SongResponseType['artists']) =>
  artists?.primary?.map(a => a.name).join(', ') || 'Unknown Artist';
