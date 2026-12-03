const rubles = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' });

export const formatPrice = (price) => rubles.format(price);
export const unitPrice = ({ price, discountPercent }) =>
  Math.round(price * (100 - discountPercent)) / 100;
export const coverUrl = (image) => import.meta.env.BASE_URL + image;

export function selectProducts(products, searchQuery, selectedCategory, sortType) {
  const query = searchQuery.trim().toLocaleLowerCase('ru');
  const matches = products.filter(({ title, artist, category }) =>
    (selectedCategory === 'all' || category === selectedCategory) &&
    `${title} ${artist}`.toLocaleLowerCase('ru').includes(query)
  );
  if (sortType === 'price-asc') matches.sort((a, b) => unitPrice(a) - unitPrice(b));
  if (sortType === 'price-desc') matches.sort((a, b) => unitPrice(b) - unitPrice(a));
  if (sortType === 'title') matches.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return matches;
}
