import dayjs from 'dayjs';
import { TPhone } from 'types/common';

export function parsePhoneNumber(phoneNumberString: string) {
  // Remove the '+' sign if it exists
  const cleaned = phoneNumberString.startsWith('+')
    ? phoneNumberString.slice(1)
    : phoneNumberString;

  // Find the index of the first space
  const spaceIndex = cleaned.indexOf(' ');

  // Everything before the first space is the prefix
  const prefix = cleaned.slice(0, spaceIndex);

  // Everything after the first space is the number
  const number = cleaned.slice(spaceIndex + 1);

  return { prefix, number };
}
export function stringifyPhoneNumber(phoneNumberObject: {
  prefix: string;
  number: string;
}) {
  // Check if phoneNumberObject is defined
  if (!phoneNumberObject) {
    throw new Error('phoneNumberObject is undefined');
  }
  // Add the '+' sign to the prefix
  const prefix = phoneNumberObject.prefix;

  // Combine the prefix and number with a space
  const phoneNumberString = prefix + ' ' + phoneNumberObject.number;

  return phoneNumberString;
}

export const parseDate = (date) => {
  let formattedStartDate;
  let formattedEndDate;

  if (date?.start && dayjs(date?.start).isValid()) {
    formattedStartDate = dayjs(date?.start).format('YYYY-MM-DD');
  }
  if (date?.end && dayjs(date?.end).isValid()) {
    formattedEndDate = dayjs(date?.end).format('YYYY-MM-DD');
  }
  return {
    start: formattedStartDate,
    end: formattedEndDate,
  };
};

export const joinPhonePrefixAndNumber = (phone?: TPhone) =>
  phone ? phone.prefix + phone.number : '';
