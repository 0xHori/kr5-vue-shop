export const emptyDraft = { name: '', email: '', phone: '', comment: '', consent: false };

export function validateOrder(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Укажите имя (минимум 2 символа).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Введите корректный e-mail.';
  if (!/^(?:\+7|8)[ -]?(?:\(\d{3}\)|\d{3})[ -]?\d{3}[ -]?\d{2}[ -]?\d{2}$/.test(values.phone.trim())) {
    errors.phone = 'Укажите телефон с +7 или 8 и десятью цифрами.';
  }
  if (!values.consent) errors.consent = 'Подтвердите согласие.';
  return errors;
}
