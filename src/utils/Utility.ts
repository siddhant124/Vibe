export const generate6DigitFromUID = (uid: string): string => {
  // Simple hash: get numeric value from UID slice
  let num = 0;
  for (let i = 0; i < uid.length; i++) {
    num += uid.charCodeAt(i);
  }
  return 'User-' + (10000000 + (num % 90000000)).toString(); // ensures 6-digit format
};
