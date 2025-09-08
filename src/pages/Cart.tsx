import React from 'react';
import styled from 'styled-components';
// import { Link } from 'react-router-dom'; // Temporarily disabled
// import { useCart } from '../context/CartContext'; // Temporarily disabled

const Cart: React.FC = () => {
  // const { state, dispatch } = useCart(); // Temporarily disabled
  // const cartItems = state.items; // Temporarily disabled

  // const updateQty = (id: number, delta: number) => { // Temporarily disabled
  //   const item = cartItems.find((i) => i.id === id);
  //   if (!item) return;
  //   if (delta === -1 && item.quantity > 1) {
  //     dispatch({ type: 'decrement', id });
  //   } else if (delta === 1 && item.quantity < 99) {
  //     dispatch({ type: 'increment', id });
  //   }
  // };

  // const removeItem = (id: number) => { // Temporarily disabled
  //   dispatch({ type: 'remove', id });
  // };

  // const subtotal = cartItems.reduce( // Temporarily disabled
  //   (sum, item) => sum + parseFloat(item.price.replace('$', '')) * item.quantity,
  //   0,
  // );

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

// Temporarily disabled styled components for cart functionality
// const Row = styled.div`...`;
// const Thumb = styled.img`...`;
// const Name = styled.span`...`;
// const PriceQty = styled.div`...`;
// const Price = styled.span`...`;
// const QtyBox = styled.div`...`;
// const Remove = styled.button`...`;
// const Summary = styled.div`...`;
// const SummaryRow = styled.div`...`;
// const CheckoutButton = styled(Link)`...`;
// const EmptyMessage = styled.p`...`;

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
