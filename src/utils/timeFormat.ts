
export const formatToBDTime = (utcDateString: string) => {
  const date = new Date(utcDateString);
  return date.toLocaleString('en-US', {
    timeZone: 'Asia/Dhaka',
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};
