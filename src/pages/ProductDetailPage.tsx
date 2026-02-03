import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  Divider,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent
} from '@mui/material';
import { ArrowBack, Edit, Favorite, FavoriteBorder } from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '../hooks/redux';
import { selectProductById } from '../features/products/productsSelectors';
import { toggleLike } from '../features/products/productsSlice';
import ProductForm from '../components/ProductForm';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const product = useAppSelector(selectProductById(Number(id)));

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  if (!product) {
    return (
      <Box textAlign="center" sx={{ mt: 8 }}>
        <Typography variant="h5" gutterBottom>
          Product not found.
        </Typography>
        <Button startIcon={<ArrowBack />} onClick={() => navigate('/products')}>
          Back to products
        </Button>
      </Box>
    );
  }

  const handleToggleLike = () => {
    dispatch(toggleLike(product.id));
  };

  const handleEditOpen = () => setIsEditModalOpen(true);
  const handleEditClose = () => setIsEditModalOpen(false);

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/products')}
        sx={{ mb: 3 }}
      >
        Back to list
      </Button>

      <Paper sx={{ p: { xs: 2, md: 4 } }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              component="img"
              src={product.image}
              alt={product.title}
              sx={{
                width: '100%',
                maxHeight: 500,
                objectFit: 'contain'
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
              <Typography variant="h4" gutterBottom>
                {product.title}
              </Typography>
              <Box>
                <IconButton onClick={handleToggleLike} color={product.isLiked ? "secondary" : "default"}>
                  {product.isLiked ? <Favorite /> : <FavoriteBorder />}
                </IconButton>
                <IconButton onClick={handleEditOpen} color="primary" aria-label="Edit product">
                  <Edit />
                </IconButton>
              </Box>
            </Box>

            <Chip label={product.category} color="primary" variant="outlined" sx={{ mb: 2 }} />

            <Typography variant="h5" color="primary" gutterBottom sx={{ fontWeight: 'bold' }}>
              ${product.price}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom>
              Description
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              {product.description}
            </Typography>

            {product.rating && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2">
                  Rating: {product.rating.rate} ({product.rating.count} reviews)
                </Typography>
              </Box>
            )}
          </Grid>
        </Grid>
      </Paper>

      <Dialog open={isEditModalOpen} onClose={handleEditClose} fullWidth maxWidth="sm">
        <DialogTitle>Edit Product</DialogTitle>
        <DialogContent dividers>
          <ProductForm
            initialData={product}
            onSuccess={handleEditClose}
            onCancel={handleEditClose}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ProductDetailPage;
