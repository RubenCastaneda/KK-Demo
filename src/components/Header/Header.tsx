import React from 'react';
import * as S from './Header.styles';
import { Link } from 'react-router-dom';
// import { useCart } from '../../context/CartContext'; // Temporarily disabled

const Header: React.FC = () => {
  // const { state } = useCart(); // Temporarily disabled
  // const count = state.items.reduce((s, i) => s + i.quantity, 0); // Temporarily disabled
  return (
    <S.Wrapper>
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 1rem',
        }}
      >
        <Link
          to="/"
          style={{
            fontWeight: 700,
            fontSize: 'clamp(1.2rem, 6vw, 1.5rem)',
            color: '#fff',
            textDecoration: 'none',
            fontFamily: 'Georgia, serif',
          }}
        >
          KK Beauty Lab
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link
            to="/cart"
            style={{
              color: '#fff',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: 'clamp(0.9rem, 4.5vw, 1.2rem)',
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column',
              gap: '0.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span role="img" aria-label="cart" style={{ marginRight: '0.5rem' }}>
                🛒
              </span>
              Cart
            </div>
            <span
              style={{
                fontSize: '0.7rem',
                color: '#ffa500',
                fontWeight: 600,
                background: 'rgba(255, 165, 0, 0.1)',
                padding: '0.2rem 0.5rem',
                borderRadius: '0.25rem',
                border: '1px solid rgba(255, 165, 0, 0.3)',
              }}
            >
              Coming Soon
            </span>
          </Link>
        </div>
      </div>
    </S.Wrapper>
  );
};

export default Header;
