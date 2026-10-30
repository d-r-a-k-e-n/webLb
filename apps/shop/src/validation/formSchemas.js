import * as Yup from 'yup';

const EMAIL_REGEX = /^[A-Za-z0-9]+@[a-z]+\.[a-z]{2,3}$/;
const NAME_REGEX = /^[A-Za-zА-Яа-яІіЇїЄє'\-\s]+$/;
const COMMENT_REGEX = /^[A-Za-zА-Яа-яІіЇїЄє0-9\s.,!?'\-]*$/;

export const orderFormSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required('Name is a required field')
    .max(50, 'Name must be at most 50 characters')
    .matches(NAME_REGEX, 'Name must not contain special characters or digits'),
  surname: Yup.string()
    .trim()
    .required('Surname is a required field')
    .max(50, 'Surname must be at most 50 characters')
    .matches(
      NAME_REGEX,
      'Surname must not contain special characters or digits',
    ),
  email: Yup.string()
    .trim()
    .required('Email is a required field')
    .max(100, 'Email must be at most 100 characters')
    .matches(EMAIL_REGEX, 'Email is incorrect'),
  phone: Yup.number()
    .transform((value, originalValue) => {
      if (typeof originalValue === 'string') {
        const digits = originalValue.replace(/\D/g, '');
        return digits === '' ? undefined : Number(digits);
      }
      return value;
    })
    .typeError('Phone number must contain only digits')
    .required('Phone number is a required field')
    .integer('Phone number must contain only digits')
    .test(
      'phone-length',
      'Phone number must contain exactly 12 digits',
      (value) => value !== undefined && /^\d{12}$/.test(String(value)),
    ),
  comment: Yup.string()
    .trim()
    .max(300, 'Comment must be at most 300 characters')
    .matches(COMMENT_REGEX, 'Comment must not contain special characters'),
});

export const reviewFormSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required('Name is a required field')
    .max(50, 'Name must be at most 50 characters')
    .matches(NAME_REGEX, 'Name must not contain special characters or digits'),
  email: Yup.string()
    .trim()
    .required('Email is a required field')
    .max(100, 'Email must be at most 100 characters')
    .matches(EMAIL_REGEX, 'Email is incorrect'),
  phone: Yup.number()
    .transform((value, originalValue) => {
      if (typeof originalValue === 'string') {
        const digits = originalValue.replace(/\D/g, '');
        return digits === '' ? undefined : Number(digits);
      }
      return value;
    })
    .typeError('Phone number must contain only digits')
    .required('Phone number is a required field')
    .integer('Phone number must contain only digits')
    .test(
      'phone-length',
      'Phone number must contain exactly 12 digits',
      (value) => value !== undefined && /^\d{12}$/.test(String(value)),
    ),
  text: Yup.string()
    .trim()
    .required('Review text is a required field')
    .min(10, 'Review text must be at least 10 characters')
    .max(500, 'Review text must be at most 500 characters')
    .matches(COMMENT_REGEX, 'Review text must not contain special characters'),
});

export const newsFormSchema = Yup.object({
  email: Yup.string()
    .trim()
    .required('Email is a required field')
    .max(100, 'Email must be at most 100 characters')
    .matches(EMAIL_REGEX, 'Email is incorrect'),
});

const emailField = Yup.string()
  .trim()
  .required('Email is a required field')
  .max(100, 'Email must be at most 100 characters')
  .matches(EMAIL_REGEX, 'Email is incorrect');

const passwordField = Yup.string()
  .required('Password is a required field')
  .min(6, 'Password must be at least 6 characters')
  .max(64, 'Password must be at most 64 characters');

export const loginFormSchema = Yup.object({
  email: emailField,
  password: passwordField,
});

export const registerFormSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required('Name is a required field')
    .max(50, 'Name must be at most 50 characters')
    .matches(NAME_REGEX, 'Name must not contain special characters or digits'),
  email: emailField,
  password: passwordField,
  confirmPassword: Yup.string()
    .required('Confirm password is a required field')
    .oneOf([Yup.ref('password')], 'Passwords must match'),
});

export const formatPhoneForApi = (phone) => {
  const digits = String(phone).replace(/\D/g, '');
  return `+${digits}`;
};
