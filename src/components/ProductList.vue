<script setup>
import ProductCard from './ProductCard.vue';

defineProps({ products: { type: Array, required: true } });
const emit = defineEmits(['add-to-cart']);
</script>

<template>
  <div v-if="products.length" class="cards">
    <ProductCard v-for="product in products" :key="product.id" :product="product" @add-to-cart="emit('add-to-cart', $event)" />
  </div>
  <p v-else>Товары не найдены.</p>
</template>
