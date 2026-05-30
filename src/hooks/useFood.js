import { useDispatch, useSelector } from 'react-redux';
import { fetchFood, clearResults } from '../store/slices/foodSlice';

const useFood = () => {
  const dispatch = useDispatch();
  const { results, loading, error } = useSelector((state) => state.food);

  const searchFood = (query) => {
    if (query.trim()) {
      dispatch(fetchFood(query));
    }
  };

  const clearFood = () => {
    dispatch(clearResults());
  };

  return { results, loading, error, searchFood, clearFood };
};

export default useFood;