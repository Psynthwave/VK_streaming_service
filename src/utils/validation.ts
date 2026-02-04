export const validateEmail = (email: string): string | null => {
  if (!email.trim()) {
    return 'Пожалуйста, введите email';
  }
  if (!email.includes('@')) {
    return 'Email должен содержать символ "@"';
  }
  return null;
};

export const validatePassword = (password: string): string | null => {
  if (!password) {
    return 'Пароль должен содержать не менее 4 символов';
  }
  if (password.length < 4) {
    return 'Пароль должен содержать не менее 4 символов';
  }
  return null;
};

export const validateName = (name: string): string | null => {
  if (!name.trim()) {
    return 'Поле имя обязательно для заполнения';
  }
  return null;
};

export const validateSurname = (surname: string): string | null => {
  if (!surname.trim()) {
    return 'Поле фамилия обязательно для заполнения';
  }
  return null;
};

export const validateConfirmPassword = (password: string, confirmPassword: string): string | null => {
  if (password !== confirmPassword) {
    return 'Пароли не совпадают';
  }
  return null;
};