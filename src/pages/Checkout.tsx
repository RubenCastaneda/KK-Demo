import React from 'react';
// import { useCart } from '../context/CartContext'; // Temporarily disabled
// import CheckoutForm from '../components/Checkout/CheckoutForm'; // Temporarily disabled
// import OrderSummary from '../components/Checkout/OrderSummary'; // Temporarily disabled
// import StripeProvider from '../components/Checkout/StripeProvider'; // Temporarily disabled
import styled from 'styled-components';

const CheckoutContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  margin-top: 6.5rem;
  @media (max-width: 768px) {
    width: 98vw;
    padding: 1.5rem 0.5rem;
    margin-top: 5rem;
  }
`;

const CheckoutHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  color: #fff;
  @media (max-width: 768px) {
    margin-bottom: 2rem;
  }
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  font-family: ${({ theme }) => theme.fonts.serif};
  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: #ccc;
  margin-bottom: 0;
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const ComingSoonMessage = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin: 2rem 0;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ComingSoonTitle = styled.h2`
  font-size: 2.2rem;
  color: #fff;
  margin-bottom: 1.5rem;
  font-family: ${({ theme }) => theme.fonts.serif};
  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

const ComingSoonText = styled.p`
  font-size: 1.1rem;
  color: #ccc;
  line-height: 1.6;
  margin-bottom: 1rem;
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const ComingSoonSubtext = styled.p`
  font-size: 0.95rem;
  color: #999;
  line-height: 1.5;
  margin: 0;
  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

// Temporarily disabled styled component for checkout grid
// const CheckoutGrid = styled.div`...`;

const Checkout: React.FC = () => {
  // const { state } = useCart(); // Temporarily disabled
  // const cartItems = state.items; // Temporarily disabled

  // const total = cartItems.reduce( // Temporarily disabled
  //   (sum, item) => sum + parseFloat(item.price.replace('$', '')) * item.quantity,
  //   0,
  // );

  // Show coming soon message regardless of cart state
  return (
    <CheckoutContainer>
      <CheckoutHeader>
        <Title>Checkout</Title>
        <Subtitle>Payment System - Coming Soon!</Subtitle>
      </CheckoutHeader>

      <ComingSoonMessage>
        <ComingSoonTitle>💳 Secure Checkout - Coming Soon!</ComingSoonTitle>
        <ComingSoonText>
          We&apos;re currently implementing our secure payment system with industry-standard
          encryption. The checkout process will be available soon!
        </ComingSoonText>
        <ComingSoonSubtext>
          In the meantime, feel free to browse our products and learn more about our skincare
          essentials.
        </ComingSoonSubtext>
      </ComingSoonMessage>
    </CheckoutContainer>
  );
};

export default Checkout;
