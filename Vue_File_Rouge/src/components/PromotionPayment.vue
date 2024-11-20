<!-- src/components/PaymentPage.vue -->
<template>
    <div>
      <h2>Become an Editor for $9</h2>
      <form @submit.prevent="handleSubmit">
        <div id="card-element"></div>
        <button type="submit">Pay $9</button>
      </form>
    </div>
  </template>
  
  <script>
  import { loadStripe } from '@stripe/stripe-js';
  
  export default {
    data() {
      return {
        stripe: null,
        card: null,
        clientSecret: '', // Holds the client secret returned from Laravel
      };
    },
    async mounted() {
      // Initialize Stripe.js with your publishable key
      this.stripe = await loadStripe('pk_test_51PrG0yIQo0iBlLesZmoqERXAkSTEHsKEpXpGhOzJTpgCd5yZi3WGOupcC6gKfmCU2p8qkIRYgyymMAy0Hp1X6i2B001CHhofp3'); 
      
      // Create an instance of Elements and Card element
      const elements = this.stripe.elements();
      this.card = elements.create('card');
      this.card.mount('#card-element');  // Mounts the card UI to the div with id "card-element"
  
      // Fetch the client secret from your Laravel backend
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: 900, // $9.00 is 900 cents
          currency: 'usd',
        }),
      });
      
      const data = await response.json();
      this.clientSecret = data.clientSecret;
    },
    methods: {
      async handleSubmit() {
        // Confirm the card payment with the client secret
        const { paymentIntent, error } = await this.stripe.confirmCardPayment(this.clientSecret, {
          payment_method: {
            card: this.card,  // Reference to the mounted card element
          },
        });
  
        if (error) {
          console.error('Payment failed:', error);
        } else if (paymentIntent.status === 'succeeded') {
          // Payment succeeded, now inform the backend to update the role
          await fetch('/api/payment-success', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('token')}`, // Assuming token is stored in localStorage
            },
            body: JSON.stringify({
              payment_intent_id: paymentIntent.id,  // Send the payment intent ID to the backend
            }),
          });
  
          alert('Payment successful, you are now an editor!');
        }
      },
    },
  };
  </script>
  
  <style scoped>
  #card-element {
    width: 100%;
    padding: 10px;
    border: 1px solid #ccc;
    margin-bottom: 15px;
  }
  button {
    background-color: #28a745;
    color: white;
    padding: 10px 20px;
    border: none;
    cursor: pointer;
  }
  button:hover {
    background-color: #218838;
  }
  </style>
  