import { isNumber } from '../genericHelpers';

const remConvertor = (value: number): string => {
  return `${(value / 16).toFixed(3)}rem`;
};

export const rem = (string: string | number): string => {
  if (isNumber(string)) {
    return remConvertor(string);
  }

  return string.replace(/(\d+)px/g, (_substring, arg) => {
    return remConvertor(parseInt(arg));
  });
};
