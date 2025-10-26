<template>
    <div>
      <h2>Upgrade to Editor</h2>
      <p>Pay $9 to upgrade to the editor role.</p>
      <form @submit.prevent="handlePayment">
        <input type="text" v-model="cardNumber" placeholder="Card Number" />
        <input type="text" v-model="expiryDate" placeholder="Expiry Date (MM/YY)" />
        <input type="text" v-model="cvc" placeholder="CVC" />
        <button type="submit">Pay $9</button>
      </form>
      <p v-if="message">{{ message }}</p>
    </div>
  </template>
  
  <script>
  import { loadStripe } from "@stripe/stripe-js";
  
  export default {
    data() {
      return {
        stripe: null,
        cardNumber: "",
        expiryDate: "",
        cvc: "",
        message: "",
      };
    },
    async mounted() {
      this.stripe = await loadStripe("YOUR_STRIPE_PUBLIC_KEY"); // Replace with your public key
    },
    methods: {
      async handlePayment() {
        try {
          const { data: intentData } = await axios.post("/api/stripe/create-payment-intent");
  
          const paymentMethod = await this.stripe.createPaymentMethod({
            type: "card",
            card: {
              number: this.cardNumber,
              exp_month: this.expiryDate.split("/")[0],
              exp_year: `20${this.expiryDate.split("/")[1]}`,
              cvc: this.cvc,
            },
          });
  
          const response = await axios.post("/api/stripe/process-payment", {
            payment_method: paymentMethod.paymentMethod.id,
          });
  
          this.message = response.data.message;
        } catch (error) {
          console.error(error);
          this.message = error.response.data.error || "Payment failed. Try again.";
        }
      },
    },
  };
  </script>
  