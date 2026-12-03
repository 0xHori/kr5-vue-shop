import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import CatalogPage from '../views/CatalogPage.vue';
import ProductPage from '../views/ProductPage.vue';
import OrderPage from '../views/OrderPage.vue';
import CartPage from '../views/CartPage.vue';
import NotFoundPage from '../views/NotFoundPage.vue';

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomePage },
    { path: '/catalog', component: CatalogPage },
    { path: '/catalog/:productId', component: ProductPage },
    { path: '/order', component: OrderPage },
    { path: '/cart', component: CartPage },
    { path: '/:pathMatch(.*)*', component: NotFoundPage }
  ]
});
