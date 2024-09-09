import * as yup from 'yup';

const passwordRules = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/;
// min 5 characters, 1 upper case letter, 1 lower case letter, 1 numeric digit.

export const customerSchema = yup.object().shape({
  firstName: yup.string().required(),
  lastName: yup.string().required(),
  birthday: yup.string(),
  email: yup.string().email(),
  phone: yup.string().required(),
  gender: yup.string(),
  country: yup.string(),
  address: yup.string(),
  reminderByEmail: yup.boolean().required(),
  reminderBySms: yup.boolean().required(),
  reminderByWhatsapp: yup.boolean().required(),
  allowOnlineBooking: yup.boolean().required(),
});

export const customerShortcutSchema = yup.object().shape({
  firstName: yup.string().required(),
  lastName: yup.string().required(),
  email: yup.string().email(),
  phone: yup.string().required(),
});

export const employeeSchema = yup.object().shape({
  firstName: yup.string().required(),
  lastName: yup.string().required(),
  displayName: yup.string(),
  birthday: yup.string().nullable(),
  email: yup.string().email().required(),
  gender: yup.string(),
  // prefixnumber: yup.string().required(),
  phone: yup
    .object()
    .required()
    .shape({
      number: yup.string().trim().required('Phone number is required'),
      prefix: yup.string(),
      // .matches(/^\+971$/, 'Phone prefix must be +971'),
    }),
  userType: yup.string(),
  timeClockPin: yup.string().nullable(),
  isServiceProvider: yup.boolean().required(),
  enableOnlineBooking: yup.boolean().required(),
  requireCreditCard: yup.boolean().required(),
  category: yup.string().required(),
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

export const productSchema = yup.object().shape({
  barcode: yup.string().required(),
  name: yup.string().required(),
  description: yup.string(),
  brand: yup.string().required(),
  category: yup.string().required(),
  businessCost: yup
    .number()
    .typeError('Must be a valid number')
    .positive('Must be greater than zero')
    .required('Purchase cost is required'),
  price: yup.number().required(),
  quantity: yup.number().required(),
  orderLevel: yup.number().required(),
  // branches: yup.array().of(yup.string()).required(),
  size: yup.string(),
  useFor: yup.string(),
  branches: yup
    .array()
    .of(yup.string())
    .required()
    .min(1, 'At least one branch is required'),
  // branches: yup.string().required(),
  storage: yup.string().required(),
  points: yup.number(),
  vat: yup.string().required(),
  vendor: yup.string().required(),
  purchaseDate: yup.string().required(),
  enableTrackInventory: yup.boolean().required(),
  enableBackbar: yup.boolean().required(),
  enableRetail: yup.boolean().required(),
  enableSaleOnline: yup.boolean().required(),
  enableCalculateCommission: yup.boolean().required(),
  enableEmployeeToSale: yup.boolean().required(),
  enableRevenueInReports: yup.boolean().required(),
  enableAutomaticallyAdd: yup.boolean().required(),
  images: yup.array(),
});

export const ServiceSchema = yup.object().shape({
  code: yup.string().required(),
  name: yup.string().required(),
  description: yup.string().required(),
  category: yup.string().required(),
  duration: yup.number().required().typeError('Duration must be a number'),
  price: yup.number().required().typeError('Price must be a number'),
  branches: yup
    .array()
    .of(yup.string())
    .required()
    .min(1, 'At least one branch is required'),
  vat: yup.string().required(),
  serviceAtHome: yup.boolean(),
  serviceAtHomePrice: yup.number().typeError('Price must be a number'),
});

export const vendorSchema = yup.object().shape({
  firstName: yup.string().required(),
  lastName: yup.string().required(),
  email: yup.string().email(),
  phone: yup.string().required(),
  address: yup.string(),
  website: yup.number(),
  vatNumber: yup.number(),
});

export const inventorySchema = yup.object().shape({
  changes: yup.number().required(),
  description: yup.string(),
  type: yup.string().required(),
});

export const purchaseVendorSchema = yup.object().shape({
  vendorName: yup.string().required(),
  vendorEmail: yup.string().email().required(),
  vendorPhone: yup.string().required(),
  vendorAddress: yup.string().required(),
});
export const purchaseRecipientSchema = yup.object().shape({
  recipientName: yup.string().required(),
  recipientEmail: yup.string().email().required(),
  recipientPhone: yup.string().required(),
  recipientAddress: yup.string().required(),
});

export const timeLineSchema = yup.object().shape({
  note: yup.string().required(),
  employee: yup.string().required(),
  date: yup.string().required(),
  category: yup.string().required(),
});

export const businessDetailsSchema = yup.object({
  name: yup.string().required('Name is required'),
  country: yup.string().required('Country is required'),
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
  currencyType: yup.string().required('Currency type is required'),
  website: yup
    .string()
    .url('Invalid website URL, e.g. https://example.com')
    .optional(),
  id: yup.string().required('ID is required'),
});

export const branchUploadSchema = yup.object().shape({
  id: yup.string().trim().notRequired(), // Allow optional ID
  name: yup.string().trim().required('Branch name is required'),
  address: yup.string().trim().required('Branch address is required'),
  city: yup.string().trim().required('Branch city is required'),
  state: yup.string().trim().required('Branch state is required'),
  zipcode: yup.string().trim().required('Branch zip code is required'),
  gender: yup.string().trim().optional(),
  description: yup.string().trim().required(),
  vatType: yup.string().trim().required(),
  email: yup
    .string()
    .trim()
    .email('Invalid email format')
    .required('Branch email is required'),
  phone: yup.object().shape({
    number: yup.string().trim().required('Phone number is required'),
    prefix: yup
      .string()
      .trim()
      .matches(/^\+971$/, 'Phone prefix must be +971'),
  }),
  profile: yup.object().optional(),
  images: yup.array().optional(),
  emailCode: yup.string().trim().nullable(),
  mobileCode: yup.string().trim().nullable(),
  location: yup.object().optional(),
  tags: yup.array(yup.string().trim()).min(1, 'At least one tag is required'),
});

export const todoSchema = yup.object({
  date: yup.string().required('Date is required'),
  name: yup.string().required('Name is required'),
  status: yup
    .string()
    .oneOf(['done', 'tomorrow', 'upcoming'], 'Invalid status'),
  description: yup.string().optional(),
});

export const expenseSchema = yup.object().shape({
  employee: yup.string().required('Employee is required'),
  vat: yup.string().required('VAT is required'),
  name: yup.string().min(2).required('Name is required'),
  type: yup.string().required('Type is required'),
  paymentMethod: yup.string().required('Payment method is required'),
  amount: yup
    .number()
    .positive('Amount must be a positive number')
    .required('Amount is required'),
  date: yup.string().required('Date is required'),
  vatPrice: yup.number().optional(),
  total: yup.number().optional(),
  currencyType: yup.string().optional(),
});

export const timeClockSchema = yup.object().shape({
  branch: yup.object().shape({
    id: yup.string().required('Branch ID is required'),
    name: yup.string().required('Branch name is required'),
  }),
  employee: yup.object().required('Employee is required'),
  date: yup.string().required('Date is required'),
  clockIn: yup.string().required('Clock-in time is required'),
  clockOut: yup.string().required('Clock-out time is required'),
  note: yup.string().optional(),
  paidHours: yup.string().optional(),
});

const itemPackageSchema = yup.object().shape({
  quantity: yup.number().integer().min(1).required(),
  services: yup.array().of(yup.string()).required(),
  products: yup.array().of(yup.string()).required(),
  price: yup.number().positive().required(),
});

export const packageSchema = yup.object().shape({
  // branch: yup.string().required('Branch ID is required'),
  branches: yup
    .array()
    .of(yup.string())
    .required()
    .min(1, 'At least one branch is required'),
  vat: yup.string().required('Vat ID is required'),
  name: yup.string().required('Name required'),
  description: yup.string().required('Description required'),
  pointsReward: yup.number().required('Points reward is required'),
  expireMonths: yup.number().required('Expire months is required'),
  initialPayments: yup.object().shape({
    isActive: yup.boolean().required(),
    discount: yup.number().notRequired(),
  }),
  showOnline: yup.boolean().required('Show online is required'),
  items: yup.array().of(itemPackageSchema).required('Items are required'),
});
export const comboSchema = yup.object().shape({
  name: yup.string().required('Name required'),
  // branch: yup.string().required('Branch ID is required'),
  branches: yup
    .array()
    .of(yup.string())
    .required()
    .min(1, 'At least one branch is required'),
  rewardPoints: yup.number().required('Points reward is required'),
  services: yup
    .array()
    .of(
      yup.object().shape({
        service: yup.string().required('Service is required'),
        serviceName: yup.string().required('Service name is required'),
        servicePrice: yup.number().required('Service price is required'),
      })
    )
    .required('Services are required'),
  discount: yup.number().required('Discount is required'),
  discountType: yup.string().required('Discount Type required'),
});

export const manualPackageSchema = yup.object().shape({
  customer: yup.string().required('customer ID is required'),
  name: yup.string().required('Name required'),
  expireMonths: yup.number().required('Expire months is required'),
  initialPayments: yup.object().shape({
    isActive: yup.boolean().required(),
    discount: yup.number().notRequired(),
  }),
  showOnline: yup.boolean().required('Show online is required'),
  autoRenew: yup.boolean().required('Auto Renew is required'),
  items: yup.array().of(itemPackageSchema).required('Items are required'),
});

export const notWorkingSchema = yup.object().shape({
  branches: yup
    .array()
    .of(yup.string())
    .min(1, 'Select at least one location')
    .required('Required'),
  employees: yup
    .array()
    .of(yup.string())
    .min(1, 'Select at least one location')
    .required('Required'),
  startDate: yup.string().required(),
  endDate: yup.string().required(),
});

export const expireSchema = yup.object().shape({
  isActive: yup.boolean().required(),
  date: yup.string().required('date is required'),
  time: yup.string().required('time is required'),
});

export const discountItemSchem = yup.object().shape({
  discount: yup.number().required(),
  visit: yup.number().required(),
  services: yup.array().of(yup.string()).min(1).required(),
  products: yup.array().of(yup.string()).min(1).required(),
});

export const discountSchema = yup.object().shape({
  name: yup.string().required('discount is required'),
  description: yup.string().required('description is required'),
  startDate: yup.string().required('startDate is required'),
  // startTime: yup.string().required('startTime is required'),
});

export const dailyDealsSchema = yup.object().shape({
  name: yup.string().required('discount is required'),
  description: yup.string().required('description is required'),
  startDate: yup.string().required('startDate is required'),
  startTime: yup.string().required('startTime is required'),
  branch: yup.string().required('branch is required'),
  image: yup.string().required('image is required'),
});

export const pointSettingSchema = yup.object().shape({
  description: yup.string().required('description is required'),
  enableUseForService: yup
    .boolean()
    .required('enable use for service is required'),
  enableUseForDiscount: yup
    .boolean()
    .required('enable use for discount is required'),
});

export const resourceSettingSchema = yup.object().shape({
  name: yup.string().required('name is required'),
  group: yup.string().required('group is required'),
});

export const campaignSchema = yup.object().shape({
  name: yup.string().required('campaign name is required'),
  subject: yup.string().required('subject is required'),
  preview: yup.string(),
  customerType: yup
    .string()
    .oneOf(['all', 'filter'], 'Value must be either "all" or "filter"')
    .required('This field is required'),
  // filter: {
  //   withServiceProvider: [
  //     {
  //       id: 'string',
  //       name: 'string',
  //     },
  //   ],
  //   withService: [
  //     {
  //       id: 'string',
  //       name: 'string',
  //     },
  //   ],
  //   withServiceInCategory: [
  //     {
  //       id: 'string',
  //       name: 'string',
  //     },
  //   ],
  //   atLocation: [
  //     {
  //       id: 'string',
  //       name: 'string',
  //     },
  //   ],
  //   onDate: {
  //     startDate: 'string',
  //     endDate: 'string',
  //   },
  //   moreThanDaysAgo: {
  //     daysAgo: 0,
  //     enableClientsWithNoAppointments: true,
  //   },
  //   hasFutureAppointment: true,
  //   hasNoFutureAppointment: true,
  //   profileCreatedOn: {
  //     startDate: 'string',
  //     endDate: 'string',
  //   },
  //   hadFirstAppointmentOn: {
  //     startDate: 'string',
  //     endDate: 'string',
  //   },
  //   spentMoreThan: 0,
  //   hasMembership: [
  //     {
  //       id: 'string',
  //       name: 'string',
  //     },
  //   ],
  //   birthday: 0,
  //   gender: 'any',
  //   referredBy: 'string',
  //   tag: 'string',
  // },
  deliveryMethod: yup
    .string()
    .oneOf(
      ['email', 'text', 'whatsApp'],
      'Value must be either "email" or "text" or "whatsApp"'
    )
    .required('This field is required'),
  content: yup.string(),
  sendType: yup
    .string()
    .oneOf(
      ['immediately', 'later'],
      'Value must be either "immediately" or "later"'
    )
    .notRequired(),
  status: yup
    .string()
    .oneOf(
      ['draft', 'schedule', 'queue'],
      'Value must be either "draft" or "schedule" or "queue"'
    )
    .notRequired(),
  schedule: yup.object().shape({
    date: yup.string().notRequired(),
    time: yup.string().notRequired(),
  }),
});
