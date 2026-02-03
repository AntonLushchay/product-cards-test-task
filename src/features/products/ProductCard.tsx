import React from 'react';
import { Card, CardMedia, CardContent, Typography, CardActions, IconButton } from '@mui/material';
import { Favorite, FavoriteBorder, Delete } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import type { Product } from '../../types/product';

interface ProductCardProps {
  product: Product;
  onToggleLike: (e: React.MouseEvent, id: number) => void;
  onDelete: (e: React.MouseEvent, id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onToggleLike, onDelete }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        '&:hover': { boxShadow: 6 }
      }}
      onClick={handleCardClick}
    >
      <CardMedia
        component="img"
        sx={{ height: 200, objectFit: 'contain', pt: 2 }}
        image={product.image}
        alt={product.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="h2" sx={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          minHeight: '3.6em', // approx 2 lines
          fontSize: '1rem'
        }}>
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          minHeight: '4.5em' // approx 3 lines
        }}>
          {product.description}
        </Typography>
        <Typography variant="h6" sx={{ mt: 2 }}>
          ${product.price}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'space-between' }}>
        <IconButton
          onClick={(e) => onToggleLike(e, product.id)}
          color={product.isLiked ? "secondary" : "default"}
        >
          {product.isLiked ? <Favorite /> : <FavoriteBorder />}
        </IconButton>
        <IconButton
          onClick={(e) => onDelete(e, product.id)}
          color="error"
        >
          <Delete />
        </IconButton>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
