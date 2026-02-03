import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product, ProductsState } from '../../types/product';
import { loadState, saveState } from '../../store/localStorage';

const LOCAL_STORAGE_KEY = 'products_state';

const initialState: ProductsState = loadState(LOCAL_STORAGE_KEY) || {
  items: [],
  status: 'idle',
  error: null,
  likedIds: [],
  deletedIds: [],
  createdProducts: [],
  editedProducts: {},
};

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const response = await fetch('https://fakestoreapi.com/products');
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return (await response.json()) as Product[];
});

export const deleteProductAsync = createAsyncThunk('products/deleteProductAsync', async (id: number) => {
  // Only call API if it's a real product (ID < 1000)
  if (id < 1000) {
    await fetch(`https://fakestoreapi.com/products/${id}`, {
      method: 'DELETE',
    });
  }
  return id;
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    toggleLike: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      if (state.likedIds.includes(id)) {
        state.likedIds = state.likedIds.filter((itemId) => itemId !== id);
      } else {
        state.likedIds.push(id);
      }
      saveState(LOCAL_STORAGE_KEY, state);
    },
    addProduct: (state, action: PayloadAction<Product>) => {
      state.createdProducts.push(action.payload);
      saveState(LOCAL_STORAGE_KEY, state);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      // If it's a created product, update it directly in createdProducts
      const createdIdx = state.createdProducts.findIndex(p => p.id === product.id);
      if (createdIdx !== -1) {
        state.createdProducts[createdIdx] = product;
      } else {
        // Otherwise store in editedProducts map
        state.editedProducts[product.id] = product;
      }
      saveState(LOCAL_STORAGE_KEY, state);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Something went wrong';
      })
      .addCase(deleteProductAsync.fulfilled, (state, action) => {
        const id = action.payload;
        state.deletedIds.push(id);
        state.createdProducts = state.createdProducts.filter(p => p.id !== id);
        saveState(LOCAL_STORAGE_KEY, state);
      });
  },
});

export const { toggleLike, addProduct, updateProduct } = productsSlice.actions;

export default productsSlice.reducer;
