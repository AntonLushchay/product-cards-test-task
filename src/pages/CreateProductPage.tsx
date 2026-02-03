import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Paper, Button } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import ProductForm from '../components/ProductForm';

const CreateProductPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/products');
  };

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/products')}
        sx={{ mb: 3 }}
      >
        Back to list
      </Button>

      <Paper sx={{ p: { xs: 2, md: 4 }, maxWidth: 800, mx: 'auto' }}>
        <Typography variant="h4" gutterBottom align="center">
          Create New Product
        </Typography>
        <ProductForm onSuccess={handleSuccess} onCancel={() => navigate('/products')} />
      </Paper>
    </Box>
  );
};

export default CreateProductPage;
