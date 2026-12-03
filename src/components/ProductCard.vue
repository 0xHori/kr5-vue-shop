<script setup>
import { categories } from '../data/categories';
import { coverUrl, formatPrice, unitPrice } from '../utils/productUtils';

defineProps({ product: { type: Object, required: true } });
const emit = defineEmits(['add-to-cart']);
</script>

<template>
  <article class="card">
    <img v-if="product.image" class="cover" :src="coverUrl(product.image)" alt="" loading="lazy">
    <h2>{{ product.title }}</h2><p>{{ product.artist || product.description }}</p>
    <p class="muted">{{ categories[product.category] }}</p>
    <p><del v-if="product.discountPercent">{{ formatPrice(product.price) }} </del>
      <strong>{{ formatPrice(unitPrice(product)) }}</strong></p>
    <p>{{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}</p>
    <div class="actions">
      <RouterLink :to="`/catalog/${product.id}`">Подробнее</RouterLink>
      <button class="button" type="button" :disabled="!product.isAvailable" @click="emit('add-to-cart', product)">Добавить</button>
    </div>
  </article>
</template>
