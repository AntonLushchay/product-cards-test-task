import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store/store';

export const selectProductsState = (state: RootState) => state.products;

export const selectAllProductsMerged = createSelector(
  [selectProductsState],
  (productsState) => {
    const { items, createdProducts, editedProducts, deletedIds, likedIds } = productsState;

    // Combine API items and created items
    let all = [...items, ...createdProducts];

    // Filter out deleted ones
    all = all.filter((p) => !deletedIds.includes(p.id));

    // Apply edits, likes
    return all.map((p) => {
      const edited = editedProducts[p.id];
      const merged = edited ? { ...p, ...edited } : p;
      return {
        ...merged,
        isLiked: likedIds.includes(p.id),
      };
    });
  }
);

export const selectProductById = (id: number) => (state: RootState) => {
  const allProducts = selectAllProductsMerged(state);
  return allProducts.find((p) => p.id === id);
};
