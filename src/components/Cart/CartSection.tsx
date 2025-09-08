import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import * as S from './CartSection.styles';

const CartSection: React.FC = () => {
  const { state, dispatch } = useCart();
  const cartItems = state.items;
  const total = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.price.replace('$', '')) * item.quantity,
    0,
  );

  // Show coming soon message regardless of cart state
  return (
    <S.Section style={{ minHeight: '60vh', justifyContent: 'center' }}>
      <div
        style={{
          width: '75%',
          margin: '7rem auto 0 auto',
          background: 'rgba(24,24,24,0.98)',
          borderRadius: '0.5rem',
          boxShadow: '0 2px 16px rgba(0,0,0,0.12)',
          padding: '2.5rem 1.5rem',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <S.Heading
          style={{
            fontSize: '2.5rem',
            marginBottom: '2rem',
            color: '#fff',
            textShadow: '0 2px 8px #0004',
          }}
        >
          🛒 Shopping Cart - Coming Soon!
        </S.Heading>
        <S.Paragraph style={{ fontSize: '1.25rem', color: '#eee', marginBottom: '1rem' }}>
          We're currently working on implementing our secure payment system.
        </S.Paragraph>
        <S.Paragraph style={{ fontSize: '1.1rem', color: '#ccc' }}>
          The shopping cart and checkout features will be available soon!
        </S.Paragraph>
      </div>
    </S.Section>
  );
};

export default CartSection;
