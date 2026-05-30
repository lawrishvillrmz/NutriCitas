import React from 'react';
import SearchBar from '../components/SearchBar';
import FoodCard from '../components/FoodCard';
import useFood from '../hooks/useFood';
import '../styles/Alimentos.scss';

const Alimentos = () => {
  const { results, loading, error, searchFood } = useFood();

  return (
    <div className="alimentos">
      <div className="alimentos__header">
        <h1>Buscador de Alimentos</h1>
        <p>Consulta información nutricional en tiempo real</p>
      </div>

      <SearchBar onSearch={searchFood} placeholder="Buscar alimento..." />

      {loading && <p className="alimentos__loading">Buscando alimentos...</p>}
      {error && <p className="alimentos__error">{error}</p>}

      <div className="alimentos__grid">
        {results.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </div>
  );
};

export default Alimentos;