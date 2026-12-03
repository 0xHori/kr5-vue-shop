<script setup>
import { computed, ref } from 'vue';
import { categories } from './data/categories';
import { products } from './data/products';
import { coverUrl, formatPrice, selectProducts, unitPrice } from './utils/productUtils';

const searchQuery = ref('');
const selectedCategory = ref('all');
const sortType = ref('default');
const addedCount = ref(0);
const visibleProducts = computed(() => selectProducts(products, searchQuery.value, selectedCategory.value, sortType.value));

function addProduct(product) {
  if (product.isAvailable) addedCount.value += 1;
}
</script>

<template>
  <header class="site-header"><div class="shell header-inner">
    <strong class="brand">VinylShop</strong><span aria-live="polite">Добавлено: {{ addedCount }}</span>
  </div></header>
  <main class="shell">
    <h1>Каталог пластинок</h1>
    <div class="controls">
      <label class="field">Поиск<input v-model="searchQuery" type="search"></label>
      <label class="field">Категория
        <select v-model="selectedCategory">
          <option value="all">Все категории</option>
          <option v-for="(label, key) in categories" :key="key" :value="key">{{ label }}</option>
        </select>
      </label>
      <label class="field">Сортировка
        <select v-model="sortType">
          <option value="default">По умолчанию</option><option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option><option value="title">По названию</option>
        </select>
      </label>
    </div>
    <p role="status">Найдено: {{ visibleProducts.length }}</p>
    <div v-if="visibleProducts.length" class="cards">
      <article v-for="product in visibleProducts" :key="product.id" class="card">
        <img v-if="product.image" class="cover" :src="coverUrl(product.image)" alt="" loading="lazy">
        <h2>{{ product.title }}</h2><p>{{ product.artist || product.description }}</p>
        <p>{{ categories[product.category] }}</p><p><strong>{{ formatPrice(unitPrice(product)) }}</strong></p>
        <p>{{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}</p>
        <button class="button" type="button" :disabled="!product.isAvailable" @click="addProduct(product)">Добавить</button>
      </article>
    </div>
    <p v-else>Товары не найдены.</p>
  </main>
</template>
