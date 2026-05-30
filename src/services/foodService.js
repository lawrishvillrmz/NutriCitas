import axios from 'axios';

const BASE_URL = 'https://world.openfoodfacts.org/cgi/search.pl';

export const searchFood = async (query) => {
  const response = await axios.get(BASE_URL, {
    params: {
      search_terms: query,
      search_simple: 1,
      action: 'process',
      json: 1,
      page_size: 12,
      fields: 'product_name,nutriments,image_url,brands,quantity',
    },
  });

  const products = response.data.products.filter(
    (p) => p.product_name && p.image_url
  );

  return products.map((p) => ({
    id: p.code,
    name: p.product_name,
    brand: p.brands || 'Sin marca',
    quantity: p.quantity || '',
    calories: p.nutriments?.['energy-kcal_100g'] || 0,
    protein: p.nutriments?.proteins_100g || 0,
    carbs: p.nutriments?.carbohydrates_100g || 0,
    fat: p.nutriments?.fat_100g || 0,
    image: p.image_url,
  }));
};