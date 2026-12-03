<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { products } from '../data/products';
import { coverUrl, formatPrice, unitPrice } from '../utils/productUtils';

const route = useRoute();
const emit = defineEmits(['add-to-cart']);
const product = computed(() => products.find(({ id }) => String(id) === route.params.productId));
</script>

<template>
  <p><RouterLink to="/catalog">В каталог</RouterLink></p>
  <article v-if="product" class="detail panel">
    <img v-if="product.image" class="cover" :src="coverUrl(product.image)" :alt="`Обложка «${product.title}»`">
    <div><h1>{{ product.title }}</h1><p>{{ product.artist || product.description }}</p>
      <p>Рейтинг: {{ product.rating }} из 5</p>
      <p><strong>{{ formatPrice(unitPrice(product)) }}</strong></p>
      <p>{{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}</p>
      <button class="button" type="button" :disabled="!product.isAvailable" @click="emit('add-to-cart', product)">Добавить</button>
    </div>
  </article>
  <h1 v-else>Товар не найден</h1>
</template>
