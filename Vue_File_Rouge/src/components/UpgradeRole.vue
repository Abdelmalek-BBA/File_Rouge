<script setup>
import { loadStripe } from "@stripe/stripe-js";
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";
import axios from "axios";

// Load Stripe with your publishable key
const stripePromise = loadStripe("your-publishable-key");

const isLoading = ref(false);
const errorMessage = ref("");

const handlePayment = async () => {
  isLoading.value = true;
  errorMessage.value = "";

  try {
    const stripe = await stripePromise;

    // Call the backend to create a payment session
    const response = await axios.post("/api/create-checkout-session", {
      userId: useAuthStore().user.id, // Pass the logged-in user's ID
    });

    const sessionId = response.data.id;

    // Redirect to Stripe Checkout
    const { error } = await stripe.redirectToCheckout({ sessionId });

    if (error) {
      errorMessage.value = error.message;
    }
  } catch (error) {
    errorMessage.value = "Something went wrong. Please try again.";
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="max-w-lg mx-auto mt-10">
    <h2 class="text-2xl font-bold text-center mb-4">Upgrade to Editor Role</h2>
    <p class="text-center mb-6">
      Upgrade your account to the Editor role to unlock exclusive features!
    </p>

    <button
      @click="handlePayment"
      class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded w-full"
      :disabled="isLoading"
    >
      {{ isLoading ? "Processing..." : "Upgrade for $10" }}
    </button>

    <p v-if="errorMessage" class="text-red-500 mt-4 text-center">
      {{ errorMessage }}
    </p>
  </div>
</template>
