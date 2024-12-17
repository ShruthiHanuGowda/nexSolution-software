import dayjs from 'dayjs';

export function formatDate(dateString: string) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed in JavaScript
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function formatEnglishDate(dateString: string) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed in JavaScript
  const day = String(date.getDate()).padStart(2, '0');

  return `${day}-${month}-${year}`;
}
export function formatDateToMonth(dateString: string) {
  if (isNaN(Date.parse(dateString))) {
    console.error('Invalid date string:', dateString);
    return '';
  }
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long' }).format(date);
}
export function convertTimeToTimePicker(timeString: string) {
  if (!timeString || !timeString.includes(':')) {
    console.error('Invalid time format:', timeString);
    return null; // or handle it gracefully depending on your needs
  }
  const [hours, minutes] = timeString?.split(':');
  return dayjs().hour(Number(hours)).minute(Number(minutes));
}

export function getCurrentDate() {
  const date = new Date();
  // Ensure the date is valid before calling toISOString()
  if (isNaN(date.getTime())) {
    console.error('Invalid date');
    return null;
  }
  try {
    return date.toISOString();
  } catch (error) {
    console.error('Error converting date to ISO string:', error);
    return null;
  }
}

export function getSimpleDate(date: string) {
  return date?.split('T')[0];
}
export function convertToDateString(isoString: any) {
  const date = new Date(isoString);
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0'); // get month and pad with 0 if necessary
  const day = date.getDate().toString().padStart(2, '0'); // get day and pad with 0 if necessary
  return `${year}-${month}-${day}`; // concatenate year, month, and day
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

export function calculateDuration(startAt, endAt) {
  if (!startAt || !endAt) {
    return 0;
  }
  // Convert both times to minutes
  const [startHours, startMinutes] = startAt?.split(':')?.map(Number);
  const [endHours, endMinutes] = endAt?.split(':')?.map(Number);

  const startTotalMinutes = startHours * 60 + startMinutes;
  const endTotalMinutes = endHours * 60 + endMinutes;

  // Calculate the duration
  let duration = endTotalMinutes - startTotalMinutes;

  // If the duration is negative, add 24 hours (in minutes)
  if (duration < 0) {
    duration += 24 * 60;
  }

  return duration;
}

export function addMinutes(time, minutes) {
  const [hours, mins] = time?.split(':').map(Number);

  const date = new Date();
  date.setHours(hours, mins);
  date.setMinutes(date.getMinutes() + minutes);

  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function calcDifferentHoursHeight(slotMinTime, slotMaxTime) {
  // Add a dummy date part to each time
  const dummyDate = '1970-01-01'; // This date is arbitrary and doesn't affect the calculation
  const minTimeDate = new Date(`${dummyDate}T${slotMinTime}`);
  const maxTimeDate = new Date(`${dummyDate}T${slotMaxTime}`);

  // Calculate the difference in hours
  //@ts-expect-error
  const diffHours = (maxTimeDate - minTimeDate) / (1000 * 60 * 60);
  const height = diffHours * 96 + 27;
  return height;
}

export function convertTo12HourFormat(time) {
  // Create a new Date object and set the time
  const date = new Date();
  const [hours, minutes] = time?.split(':');
  date.setHours(hours);
  date.setMinutes(minutes);

  // Get the hours and minutes in 12-hour format
  const hours12 = date.getHours() % 12 || 12;
  const period = date.getHours() >= 12 ? 'PM' : 'AM';

  // Pad the hours and minutes with leading zeros if necessary
  const paddedHours = hours12.toString().padStart(2, '0');
  const paddedMinutes = date.getMinutes().toString().padStart(2, '0');

  // Return the time string in "hh:mm AM/PM" format
  return `${paddedHours}:${paddedMinutes} ${period}`;
}
