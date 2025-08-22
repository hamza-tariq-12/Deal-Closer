export const getTokenLocalStorage = (name: string): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(name);
  }
  return null;
};
export const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US'); // outputs MM/DD/YYYY
  };
 export const getFloorLabel = (floor: string| undefined) => {
  if (!floor) return "";
    const floorNum = parseInt(floor, 10);
    const suffix = (n: number) => {
      const abs = Math.abs(n);
      if (abs % 100 >= 11 && abs % 100 <= 13) return `${abs}th`;
      switch (abs % 10) {
        case 1: return `${abs}st`;
        case 2: return `${abs}nd`;
        case 3: return `${abs}rd`;
        default: return `${abs}th`;
      }
    };
    if (floorNum === 0) return "Ground Floor";
    if (floorNum > 0) return `${suffix(floorNum)} Floor`;
    return `${suffix(floorNum)} Basement`;
  };
