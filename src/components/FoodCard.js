import React from 'react';
import '../styles/FoodCard.scss';

const FoodCard = ({ food }) => {
  return (
    <div className="food-card">
      <img
        src={food.image}
        alt={food.name}
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/150?text=Sin+imagen';
        }}
      />
      <div className="food-card__info">
        <h3>{food.name}</h3>
        <p className="food-card__brand">{food.brand}</p>
        <div className="food-card__macros">
          <span>🔥 {Math.round(food.calories)} kcal</span>
          <span>💪 {Math.round(food.protein)}g proteína</span>
          <span>🍞 {Math.round(food.carbs)}g carbos</span>
          <span>🥑 {Math.round(food.fat)}g grasa</span>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;