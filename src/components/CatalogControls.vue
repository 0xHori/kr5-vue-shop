<script setup>
import SearchInput from './SearchInput.vue';
import { categories } from '../data/categories';

const search = defineModel('search', { type: String, required: true });
const category = defineModel('category', { type: String, required: true });
const sort = defineModel('sort', { type: String, required: true });
</script>

<template>
  <div class="controls">
    <SearchInput v-model="search" />
    <label class="field">Категория
      <select v-model="category">
        <option value="all">Все категории</option>
        <option v-for="(label, key) in categories" :key="key" :value="key">{{ label }}</option>
      </select>
    </label>
    <label class="field">Сортировка
      <select v-model="sort">
        <option value="default">По умолчанию</option><option value="price-asc">Сначала дешевле</option>
        <option value="price-desc">Сначала дороже</option><option value="title">По названию</option>
      </select>
    </label>
  </div>
</template>
