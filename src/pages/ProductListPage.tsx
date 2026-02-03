import React, { useEffect, useState, useMemo } from 'react';
import {
  Grid,
  Typography,
  TextField,
  FormControlLabel,
  Checkbox,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Pagination,
  CircularProgress,
  Alert
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { fetchProducts, toggleLike, deleteProductAsync } from '../features/products/productsSlice';
import { selectAllProductsMerged } from '../features/products/productsSelectors';
import ProductCard from '../features/products/ProductCard';

const ITEMS_PER_PAGE = 8;

const ProductListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectAllProductsMerged);
  const { status, error } = useAppSelector((state) => state.products);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [showLikedOnly, setShowLikedOnly] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(products.map((p) => p.category)));
    return ['all', ...cats];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'all' || p.category === category;
      const matchesLiked = !showLikedOnly || p.isLiked;
      return matchesSearch && matchesCategory && matchesLiked;
    });
  }, [products, search, category, showLikedOnly]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const currentProducts = filteredProducts.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const handleToggleLike = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    dispatch(toggleLike(id));
  };

  const handleDelete = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    dispatch(deleteProductAsync(id));
  };

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (status === 'loading') {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (status === 'failed') {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {error}
      </Alert>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>

      <Grid container spacing={2} sx={{ mb: 4 }} alignItems="center">
        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="Search products"
            variant="outlined"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <FormControl fullWidth>
            <InputLabel>Category</InputLabel>
            <Select
              value={category}
              label="Category"
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={showLikedOnly}
                onChange={(e) => {
                  setShowLikedOnly(e.target.checked);
                  setPage(1);
                }}
              />
            }
            label="Liked only"
          />
        </Grid>
      </Grid>

      {currentProducts.length === 0 ? (
        <Typography variant="h6" align="center" sx={{ mt: 4 }}>
          No products found matching your criteria.
        </Typography>
      ) : (
        <>
          <Grid container spacing={3}>
            {currentProducts.map((product) => (
              <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <ProductCard
                  product={product}
                  onToggleLike={handleToggleLike}
                  onDelete={handleDelete}
                />
              </Grid>
            ))}
          </Grid>
          <Box display="flex" justifyContent="center" sx={{ mt: 4 }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              color="primary"
            />
          </Box>
        </>
      )}
    </Box>
  );
};

export default ProductListPage;
