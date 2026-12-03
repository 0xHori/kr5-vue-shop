<script setup>
import { computed } from 'vue';
import { formatPrice, unitPrice } from '../utils/productUtils';

const props = defineProps({ items: { type: Array, required: true } });
const emit = defineEmits(['remove-item']);
const total = computed(() => props.items.reduce((kopecks, item) =>
  kopecks + Math.round(unitPrice(item) * 100) * item.quantity, 0) / 100);
</script>

<template>
  <h1>Корзина</h1>
  <template v-if="items.length">
    <div class="stack">
      <article v-for="item in items" :key="item.id" class="panel">
        <h2>{{ item.title }}</h2><p>{{ item.quantity }} × {{ formatPrice(unitPrice(item)) }}</p>
        <button class="button" type="button" @click="emit('remove-item', item.id)">Удалить</button>
      </article>
    </div>
    <p role="status">Итого: {{ formatPrice(total) }}</p>
    <RouterLink to="/order">Оформить заявку</RouterLink>
  </template>
  <template v-else><p>Корзина пуста.</p><RouterLink to="/catalog">В каталог</RouterLink></template>
</template>
