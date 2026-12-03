<script setup>
defineProps({ addedCount: { type: Number, required: true } });
</script>

<template>
  <header class="site-header"><div class="shell header-inner">
    <RouterLink class="brand" to="/">VinylShop</RouterLink>
    <nav class="navigation" aria-label="Основная навигация">
      <RouterLink to="/">Главная</RouterLink><RouterLink to="/catalog">Каталог</RouterLink>
      <RouterLink to="/cart">Корзина ({{ addedCount }})</RouterLink><RouterLink to="/order">Заявка</RouterLink>
    </nav>
  </div></header>
</template>
