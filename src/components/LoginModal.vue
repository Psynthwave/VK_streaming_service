<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="modal-overlay" @click="$emit('close')">
        <div class="modal-content" @click.stop>
          <button class="modal-close" @click="$emit('close')">✕</button>
          <div class="modal-logo-wrapper">
            <img src="@/assets/img/logo_light.png" alt="Маруся" class="modal-logo" />
            <h2 v-if="!isLoginForm && !isRegistrationSuccess" class="register-title">Регистрация</h2>
          </div>
          <form v-if="isLoginForm" @submit.prevent="handleLogin" class="auth-form">
            <div class="form-group">
              <div class="input-wrapper">
                <MailIcon class="input-icon" />
                <input
                  v-model="loginForm.email"
                  type="text"
                  class="form-input"
                  :class="{ 'input-error': loginForm.serverError }"
                  placeholder="Электронная почта"
                />
              </div>
            </div>
            <div class="form-group">
              <div class="input-wrapper">
                <LockIcon class="input-icon" />
                <input
                  v-model="loginForm.password"
                  type="password"
                  class="form-input"
                  :class="{ 'input-error': loginForm.serverError }"
                  placeholder="Пароль"
                />
              </div>
            </div>
            <p v-if="loginForm.serverError" class="error-message">{{ loginForm.serverError }}</p>
            <ModalButtonWithText type="submit" :disabled="loginForm.loading">
              {{ loginForm.loading ? 'Вход...' : 'Войти' }}
            </ModalButtonWithText>
            <div class="switch-form">
              <ModalMenuItem @click="isLoginForm = false">Регистрация</ModalMenuItem>
            </div>
          </form>
          <form
            v-else-if="!isLoginForm && !isRegistrationSuccess"
            @submit.prevent="handleRegister"
            class="auth-form"
          >
            <div class="form-group">
              <div class="input-wrapper">
                <MailIcon class="input-icon" />
                <input
                  v-model="registerForm.email"
                  type="text"
                  class="form-input"
                  :class="{ 'input-error': registerForm.error }"
                  placeholder="Электронная почта"
                />
              </div>
            </div>
            <div class="form-group">
              <div class="input-wrapper">
                <PersonIcon class="input-icon" />
                <input
                  v-model="registerForm.name"
                  type="text"
                  class="form-input"
                  :class="{ 'input-error': registerForm.error }"
                  placeholder="Имя"
                />
              </div>
            </div>
            <div class="form-group">
              <div class="input-wrapper">
                <PersonIcon class="input-icon" />
                <input
                  v-model="registerForm.surname"
                  type="text"
                  class="form-input"
                  :class="{ 'input-error': registerForm.error }"
                  placeholder="Фамилия"
                />
              </div>
            </div>
            <div class="form-group">
              <div class="input-wrapper">
                <LockIcon class="input-icon" />
                <input
                  v-model="registerForm.password"
                  type="password"
                  class="form-input"
                  :class="{ 'input-error': registerForm.error }"
                  placeholder="Пароль"
                />
              </div>
            </div>
            <div class="form-group">
              <div class="input-wrapper">
                <LockIcon class="input-icon" />
                <input
                  v-model="registerForm.confirmPassword"
                  type="password"
                  class="form-input"
                  :class="{ 'input-error': registerForm.error }"
                  placeholder="Подтвердите пароль"
                />
              </div>
            </div>
            <p v-if="registerForm.error" class="error-message">{{ registerForm.error }}</p>
            <ModalButtonWithText type="submit" :disabled="registerForm.loading">
              {{ registerForm.loading ? 'Создание...' : 'Создать аккаунт' }}
            </ModalButtonWithText>
            <div class="switch-form">
              <ModalMenuItem @click="isLoginForm = true">У меня есть аккаунт</ModalMenuItem>
            </div>
          </form>
          <div v-else class="success-message">
            <h2 class="register-title">Регистрация завершена</h2>
            <p class="success-text">Используйте вашу электронную почту для входа</p>
            <ModalButtonWithText @click="switchToLogin">
              Войти
            </ModalButtonWithText>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useAuthStore } from '@/stores/auth';
import ModalButtonWithText from './ui/ModalButtonWithText.vue';
import ModalMenuItem from './ui/ModalMenuItem.vue';
import MailIcon from '@/components/icons/MailIcon.vue';
import LockIcon from '@/components/icons/LockIcon.vue';
import PersonIcon from '@/components/icons/PersonIcon.vue';
import { validateEmail, validatePassword, validateName, validateSurname, validateConfirmPassword } from '@/utils/validation';

defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const authStore = useAuthStore();
const isLoginForm = ref(true);
const isRegistrationSuccess = ref(false);

const loginForm = reactive<{
  email: string;
  password: string;
  loading: boolean;
  serverError: string | null;
}>({
  email: '',
  password: '',
  loading: false,
  serverError: null,
});

const registerForm = reactive<{
  email: string;
  name: string;
  surname: string;
  password: string;
  confirmPassword: string;
  loading: boolean;
  error: string | null;
}>({
  email: '',
  name: '',
  surname: '',
  password: '',
  confirmPassword: '',
  loading: false,
  error: null,
});

const handleLogin = async () => {
  try {
    loginForm.loading = true;
    loginForm.serverError = null;

    if (!loginForm.email.trim() && !loginForm.password) {
      throw new Error('Пожалуйста, введите email и пароль');
    }

    const emailError = validateEmail(loginForm.email.trim());
    if (emailError) {
      throw new Error(emailError);
    }

    const passwordError = validatePassword(loginForm.password);
    if (passwordError) {
      throw new Error(passwordError);
    }

    await authStore.loginUser({
      email: loginForm.email.trim(),
      password: loginForm.password,
    });
    loginForm.email = '';
    loginForm.password = '';
    emit('close');
  } catch (err: any) {
    loginForm.serverError = err.message;
  } finally {
    loginForm.loading = false;
  }
};

const handleRegister = async () => {
  try {
    registerForm.loading = true;
    registerForm.error = null;

    const emailError = validateEmail(registerForm.email.trim());
    if (emailError) {
      throw new Error(emailError);
    }

    const nameError = validateName(registerForm.name.trim());
    if (nameError) {
      throw new Error(nameError);
    }

    const surnameError = validateSurname(registerForm.surname.trim());
    if (surnameError) {
      throw new Error(surnameError);
    }

    const passwordError = validatePassword(registerForm.password);
    if (passwordError) {
      throw new Error(passwordError);
    }

    const confirmPasswordError = validateConfirmPassword(registerForm.password, registerForm.confirmPassword);
    if (confirmPasswordError) {
      throw new Error(confirmPasswordError);
    }

    await authStore.registerUser({
      email: registerForm.email.trim(),
      name: registerForm.name.trim(),
      surname: registerForm.surname.trim(),
      password: registerForm.password,
    });
    registerForm.email = '';
    registerForm.name = '';
    registerForm.surname = '';
    registerForm.password = '';
    registerForm.confirmPassword = '';
    isRegistrationSuccess.value = true;
  } catch (err: any) {
    registerForm.error = err.message;
  } finally {
    registerForm.loading = false;
  }
};

const switchToLogin = () => {
  isRegistrationSuccess.value = false;
  isLoginForm.value = true;
  loginForm.email = '';
  loginForm.password = '';
  loginForm.serverError = null;
};
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: $white-color;
  border-radius: $border-radius-md;
  padding: $spacing-base;
  max-width: 450px;
  width: 90%;
  box-shadow: $shadow-base;

  @media (max-width: 767px) {
    width: 65%;
    padding: $spacing-base;
    
  }
}

.modal-close {
  position: absolute;
  top: -30px;
  right: -35px;
  background: $white-color;
  border-radius: 50%;
  border: none;
  color: $dark-gray-alt-color;
  font-size: $font-size-base;
  cursor: pointer;
  padding: 4px 8px;
  transition: $transition-bg;

  &:hover {
    color: $red-error-color;
  }
}

.modal-logo-wrapper {
  text-align: center;
  margin-bottom: $spacing-md;
}

.modal-logo {
  width: 132px;
  height: 29px;
}

.register-title {
  font-family: $font-family;
  font-weight: 700;
  font-size: 24px;
  line-height: 133%;
  color: #000;
  margin-top: $spacing-sm;
}

.auth-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-md;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: $spacing-md;
  color: $black-translucent-40;
}

.form-input {
  padding: 16px;
  padding-left: 50px;
  border: 2px solid $black-translucent-40;
  border-radius: $border-radius-small;
  background: $white-color;
  color: $dark-gray-alt-color;
  font-family: $font-family;
  font-size: $font-size-sm;
  line-height: $line-height-base;
  width: 340px;
  height: 56px;
  box-sizing: border-box;

  @media (max-width: 767px) {
    width: 250px;
  }

  &::placeholder {
    font-family: $font-family;
    font-weight: $font-weight-regular;
    font-size: $font-size-sm;
    line-height: $line-height-base;
    color: $black-translucent-40;
  }

  &.input-error {
    border-color: $red-error-color;
  }
}

.modal-button-with-text {
  @media (max-width: 767px) {
    width: 250px;
  }
}

.error-message {
  color: $red-error-color;
  font-family: $font-family;
  font-size: $font-size-xs;
  text-align: center;
}

.switch-form {
  text-align: center;
}

.success-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-md;
  text-align: center;
}

.success-text {
  font-family: $font-family;
  font-weight: $font-weight-regular;
  font-size: $font-size-sm;
  color: $dark-gray-alt-color;
}

/* Анимации для модального окна */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.95);
}
</style>