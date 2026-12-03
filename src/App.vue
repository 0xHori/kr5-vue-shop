<script setup>
import { computed, ref } from 'vue';
import AppHeader from './components/AppHeader.vue';

const items = ref([]);
const addedCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0));

function addProduct(product) {
  if (!product.isAvailable) return;
  const item = items.value.find(({ id }) => id === product.id);
  if (item) item.quantity += 1;
  else items.value.push({ ...product, quantity: 1 });
}
function removeItem(id) {
  items.value = items.value.filter((item) => item.id !== id);
}
</script>

<template>
  <AppHeader :added-count="addedCount" />
  <main class="shell">
    <RouterView v-slot="{ Component, route }">
      <component v-if="route.path === '/cart'" :is="Component" :items="items" @remove-item="removeItem" />
      <component v-else-if="route.path === '/catalog' || route.params.productId !== undefined" :is="Component" @add-to-cart="addProduct" />
      <component v-else :is="Component" />
    </RouterView>
  </main>
</template>
