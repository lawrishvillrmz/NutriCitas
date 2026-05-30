import React from 'react';
import { render, screen } from '@testing-library/react';
import FoodCard from '../components/FoodCard';

describe('FoodCard', () => {
  const mockFood = {
    id: '001',
    name: 'Manzana',
    brand: 'Natural',
    quantity: '100g',
    calories: 52,
    protein: 0.3,
    carbs: 14,
    fat: 0.2,
    image: 'https://via.placeholder.com/150',
  };

  it('debe renderizar el nombre del alimento', () => {
    render(<FoodCard food={mockFood} />);
    expect(screen.getByText('Manzana')).toBeInTheDocument();
  });

  it('debe mostrar la marca del alimento', () => {
    render(<FoodCard food={mockFood} />);
    expect(screen.getByText('Natural')).toBeInTheDocument();
  });

  it('debe mostrar las calorías', () => {
    render(<FoodCard food={mockFood} />);
    expect(screen.getByText(/52 kcal/i)).toBeInTheDocument();
  });

  it('debe renderizar la imagen', () => {
    render(<FoodCard food={mockFood} />);
    const img = screen.getByAltText('Manzana');
    expect(img).toBeInTheDocument();
  });
});