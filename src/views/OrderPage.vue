<script setup>
import { computed, reactive, ref } from 'vue';
import { emptyDraft, validateOrder } from '../utils/formValidation';

const form = reactive({ ...emptyDraft });
const submitted = ref(false);
const success = ref(false);
const errors = computed(() => submitted.value ? validateOrder(form) : {});
const fields = [
  { key: 'name', type: 'text', label: 'Имя' },
  { key: 'email', type: 'email', label: 'E-mail' },
  { key: 'phone', type: 'tel', label: 'Телефон' }
];

function submit(event) {
  submitted.value = true;
  const invalid = Object.keys(errors.value);
  if (invalid.length) {
    event.currentTarget.elements.namedItem(invalid[0])?.focus();
    return;
  }
  Object.assign(form, emptyDraft);
  submitted.value = false;
  success.value = true;
}
</script>

<template>
  <h1>Заявка на заказ</h1>
  <form class="panel form" novalidate @submit.prevent="submit" @input="success = false">
    <label v-for="{ key, label, type } in fields" :key="key" class="field">{{ label }}
      <input v-model="form[key]" :type="type" :name="key" :aria-invalid="Boolean(errors[key])"
        :aria-describedby="errors[key] ? key + '-error' : undefined">
      <span v-if="errors[key]" :id="key + '-error'" class="error">{{ errors[key] }}</span>
    </label>
    <label class="field">Комментарий<textarea v-model="form.comment" rows="3"></textarea></label>
    <label><input v-model="form.consent" type="checkbox" name="consent" :aria-invalid="Boolean(errors.consent)"
      :aria-describedby="errors.consent ? 'consent-error' : undefined"> Я подтверждаю согласие</label>
    <span v-if="errors.consent" id="consent-error" class="error">{{ errors.consent }}</span>
    <button class="button">Подготовить заявку</button>
    <p v-if="success" role="status">Заявка подготовлена. Данные не отправлены.</p>
  </form>
</template>
