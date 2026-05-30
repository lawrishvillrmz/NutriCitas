import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../components/SearchBar';

describe('SearchBar', () => {
  it('debe renderizar el input y el botón', () => {
    render(<SearchBar onSearch={() => {}} placeholder="Buscar alimento..." />);
    expect(screen.getByPlaceholderText('Buscar alimento...')).toBeInTheDocument();
    expect(screen.getByText('Buscar')).toBeInTheDocument();
  });

  it('debe llamar onSearch al hacer submit', () => {
    const mockSearch = jest.fn();
    render(<SearchBar onSearch={mockSearch} placeholder="Buscar..." />);
    const input = screen.getByPlaceholderText('Buscar...');
    fireEvent.change(input, { target: { value: 'manzana' } });
    fireEvent.click(screen.getByText('Buscar'));
    expect(mockSearch).toHaveBeenCalledWith('manzana');
  });

  it('debe actualizar el valor del input al escribir', () => {
    render(<SearchBar onSearch={() => {}} placeholder="Buscar..." />);
    const input = screen.getByPlaceholderText('Buscar...');
    fireEvent.change(input, { target: { value: 'pollo' } });
    expect(input.value).toBe('pollo');
  });
});