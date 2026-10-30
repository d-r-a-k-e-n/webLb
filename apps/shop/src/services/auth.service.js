const AUTH_DELAY_MS = 600;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createAuthError(message) {
  const error = new Error(message);
  error.response = { data: { message } };
  return error;
}

/** Mock /login and /register endpoints — no real backend required. */
export const authService = {
  login: async ({ email, password }) => {
    await delay(AUTH_DELAY_MS);

    if (!email?.trim() || !password) {
      throw createAuthError('Invalid email or password');
    }

    return {
      email: email.trim(),
      message: 'Logged in successfully',
    };
  },

  register: async ({ name, email, password }) => {
    await delay(AUTH_DELAY_MS);

    if (!name?.trim() || !email?.trim() || !password) {
      throw createAuthError('Registration failed. Please check your data.');
    }

    return {
      name: name.trim(),
      email: email.trim(),
      message: 'Registered successfully',
    };
  },
};
