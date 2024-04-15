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

console.log(getCurrentDate()); // Outputs current date and time in the format: 2024-04-09T12:03:26.109Z
