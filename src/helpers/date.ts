export function formatDate(dateString: string) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed in JavaScript
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function getCurrentDate() {
  const date = new Date();
  return date.toISOString();
}

export function getSimpleDate(date: string) {
  return date.split('T')[0];
}

export function getTimeFromISOString(isoString: string) {
  const date = new Date(isoString);
  return date.toLocaleTimeString();
}

export function get24HourTimeFromISOString(isoString) {
  // Create a new Date object from the ISO string
  const date = new Date(isoString);

  // Get the hours and minutes
  const hours = date.getHours();
  const minutes = date.getMinutes();

  // Return the time in 24-hour format
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
}
