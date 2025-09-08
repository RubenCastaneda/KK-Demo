import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { state, dispatch } = useCart();
  const cartItems = state.items;

  const updateQty = (id: number, delta: number) => {
    const item = cartItems.find((i) => i.id === id);
    if (!item) return;
    if (delta === -1 && item.quantity > 1) {
      dispatch({ type: 'decrement', id });
    } else if (delta === 1 && item.quantity < 99) {
      dispatch({ type: 'increment', id });
    }
  };

  const removeItem = (id: number) => {
    dispatch({ type: 'remove', id });
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.price.replace('$', '')) * item.quantity,
    0,
  );

  // Show coming soon message regardless of cart state
  return (
    <Container>
      <Title>Your Cart</Title>
      <ComingSoonMessage>
        <ComingSoonTitle>🛒 Shopping Cart - Coming Soon!</ComingSoonTitle>
        <ComingSoonText>
          We&apos;re currently working on implementing our secure payment system. The shopping cart
          and checkout features will be available soon!
        </ComingSoonText>
        <ComingSoonSubtext>
          In the meantime, feel free to browse our products and learn more about our skincare
          essentials.
        </ComingSoonSubtext>
      </ComingSoonMessage>
    </Container>
  );
};

export default Cart;

const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 2rem;
  color: #fff;
  background: #181818;
  border-radius: 0.5rem;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.12);
  @media (max-width: 600px) {
    width: 95vw;
    margin: 20px auto;
    padding: 1rem 0.5rem;
  }
`;

const Title = styled.h2`
  font-weight: 700;
  text-align: center;
  margin-bottom: 24px;
  @media (max-width: 600px) {
    font-size: 1.4rem;
    margin-bottom: 16px;
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 80px 1fr 100px 40px;
  align-items: center;
  column-gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #e5e5e5;
  @media (max-width: 600px) {
    grid-template-columns: 60px 1fr 70px 20px;
    column-gap: 8px;
    font-size: 0.9rem;
  }
`;

const Thumb = styled.img`
  width: 60px;
  height: 60px;
  object-fit: cover;
  @media (max-width: 600px) {
    width: 50px;
    height: 50px;
  }
`;

const Name = styled.span`
  font-size: 18px;
  font-weight: 600;
  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

const PriceQty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  @media (max-width: 600px) {
    align-items: flex-start;
    gap: 4px;
  }
`;

const Price = styled.span`
  font-weight: 500;
  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

const QtyBox = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #555;
  border-radius: 20px;
  overflow: hidden;
  font-size: 14px;

  button {
    width: 24px;
    height: 24px;
    border: none;
    background: #444;
    color: #fff;
    cursor: pointer;
    font-size: 16px;
    line-height: 1;

    &:hover {
      background: #555;
    }

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }

  span {
    padding: 0 8px;
    color: #fff;
  }
  @media (max-width: 600px) {
    font-size: 12px;
    button {
      width: 20px;
      height: 20px;
      font-size: 14px;
    }
    span {
      padding: 0 6px;
    }
  }
`;

const Remove = styled.button`
  border: none;
  background: none;
  color: #ccc;
  font-size: 20px;
  cursor: pointer;

  &:hover {
    color: #fff;
  }
  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

const Summary = styled.div`
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  @media (max-width: 600px) {
    width: 100%;
    align-items: center;
  }
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  width: 200px;
  font-size: 14px;
  @media (max-width: 600px) {
    width: 100%;
    max-width: 260px;
  }
`;

const CheckoutButton = styled(Link)`
  display: block;
  width: 100%;
  margin-top: 16px;
  background: #333;
  color: #fff;
  text-align: center;
  padding: 12px 0;
  font-size: 14px;
  border-radius: 6px;
  text-decoration: none;
  transition: background 0.2s;

  &:hover {
    background: #444;
  }
  @media (max-width: 600px) {
    font-size: 16px;
    padding: 10px 0;
  }
`;

const EmptyMessage = styled.p`
  text-align: center;
`;

const ComingSoonMessage = styled.div`
  text-align: center;
  padding: 3rem 2rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin: 2rem 0;
`;

const ComingSoonTitle = styled.h2`
  font-size: 2rem;
  color: #fff;
  margin-bottom: 1.5rem;
  font-family: ${({ theme }) => theme.fonts.serif};
  @media (max-width: 600px) {
    font-size: 1.5rem;
  }
`;

const ComingSoonText = styled.p`
  font-size: 1.1rem;
  color: #ccc;
  line-height: 1.6;
  margin-bottom: 1rem;
  @media (max-width: 600px) {
    font-size: 1rem;
  }
`;

const ComingSoonSubtext = styled.p`
  font-size: 0.95rem;
  color: #999;
  line-height: 1.5;
  margin: 0;
  @media (max-width: 600px) {
    font-size: 0.9rem;
  }
`;
