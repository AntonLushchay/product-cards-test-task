import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  TextField,
  Button,
  Box,
  Grid,
  MenuItem
} from '@mui/material';
import { useAppDispatch } from '../hooks/redux';
import { addProduct, updateProduct } from '../features/products/productsSlice';
import type { Product } from '../types/product';

const schema = yup.object().shape({
  title: yup.string().required('Title is required').min(3, 'Minimum 3 characters'),
  price: yup.number().typeError('Price must be a number').required('Price is required').positive('Price must be positive'),
  description: yup.string().required('Description is required').min(10, 'Minimum 10 characters'),
  category: yup.string().required('Category is required'),
  image: yup.string().url('Must be a valid URL').required('Image URL is required'),
});

interface ProductFormProps {
  initialData?: Product;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const categories = [
  "electronics",
  "jewelery",
  "men's clothing",
  "women's clothing"
];

const ProductForm: React.FC<ProductFormProps> = ({ initialData, onSuccess, onCancel }) => {
  const dispatch = useAppDispatch();
  const { control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: initialData || {
      title: '',
      price: 0,
      description: '',
      category: '',
      image: '',
    },
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: any) => {
    if (initialData) {
      dispatch(updateProduct({ ...initialData, ...data }));
    } else {
      const newProduct: Product = {
        ...data,
        id: Date.now(), // Unique ID for local product
      };
      dispatch(addProduct(newProduct));
    }
    if (onSuccess) onSuccess();
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
      <Grid container spacing={3}>
        <Grid size={12}>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Product Title"
                error={!!errors.title}
                helperText={errors.title?.message}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="price"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                type="number"
                label="Price"
                error={!!errors.price}
                helperText={errors.price?.message}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                select
                fullWidth
                label="Category"
                error={!!errors.category}
                helperText={errors.category?.message}
              >
                {categories.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
        </Grid>
        <Grid size={12}>
          <Controller
            name="image"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Image URL"
                error={!!errors.image}
                helperText={errors.image?.message}
              />
            )}
          />
        </Grid>
        <Grid size={12}>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                multiline
                rows={4}
                label="Description"
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            )}
          />
        </Grid>
        <Grid size={12} display="flex" justifyContent="flex-end" gap={2}>
          {onCancel && (
            <Button onClick={onCancel} variant="outlined">
              Cancel
            </Button>
          )}
          <Button type="submit" variant="contained" color="primary">
            {initialData ? 'Update Product' : 'Create Product'}
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProductForm;
