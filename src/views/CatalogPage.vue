<script setup>
import { computed, ref } from 'vue';
import CatalogControls from '../components/CatalogControls.vue';
import ProductList from '../components/ProductList.vue';
import { products } from '../data/products';
import { selectProducts } from '../utils/productUtils';

const emit = defineEmits(['add-to-cart']);
const searchQuery = ref('');
const selectedCategory = ref('all');
const sortType = ref('default');
const visibleProducts = computed(() => selectProducts(products, searchQuery.value, selectedCategory.value, sortType.value));
</script>

<template>
  <h1>Каталог пластинок</h1>
  <CatalogControls v-model:search="searchQuery" v-model:category="selectedCategory" v-model:sort="sortType" />
  <p role="status">Найдено: {{ visibleProducts.length }}</p>
  <ProductList :products="visibleProducts" @add-to-cart="emit('add-to-cart', $event)" />
</template>
