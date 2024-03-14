import * as yup from 'yup';

const passwordRules = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/;
// min 5 characters, 1 upper case letter, 1 lower case letter, 1 numeric digit.

export const customerSchema = yup.object().shape({
  firstName: yup.string().required(),
  lastName: yup.string().required(),
  birthday: yup.string(),
  email: yup.string().email(),
  phone: yup.string().required(),
  //   phone: yup
  //     .object()
  //     .shape({
  //       prefix: yup.string().required(),
  //       number: yup.string().required(),
  //     })
  //     .required(),
  gender: yup.string().oneOf(['male', 'female', 'nonBinary']),
  country: yup.string().required(),
  address: yup.string(),
  reminderByEmail: yup.boolean().required(),
  reminderBySms: yup.boolean().required(),
  reminderByWhatsapp: yup.boolean().required(),
  allowOnlineBooking: yup.boolean().required(),
});

export const advancedSchema = yup.object().shape({
  username: yup
    .string()
    .min(3, 'Username must be at least 3 characters long')
    .required('Required'),
  jobType: yup
    .string()
    .oneOf(['designer', 'developer', 'manager', 'other'], 'Invalid Job Type')
    .required('Required'),
  acceptedTos: yup
    .boolean()
    .oneOf([true], 'Please accept the terms of service'),
});
