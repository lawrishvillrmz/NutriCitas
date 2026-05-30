import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { searchFood } from '../../services/foodService';

export const fetchFood = createAsyncThunk('food/fetchFood', async (query) => {
  const data = await searchFood(query);
  return data;
});

const foodSlice = createSlice({
  name: 'food',
  initialState: {
    results: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearResults: (state) => {
      state.results = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFood.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFood.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(fetchFood.rejected, (state, action) => {
        state.loading = false;
        state.error = 'Error al buscar alimentos';
      });
  },
});

export const { clearResults } = foodSlice.actions;
export default foodSlice.reducer;