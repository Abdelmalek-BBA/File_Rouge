<!-- <template>
  <div v-if="selectedAppointment">
    <h2>Appointment Details</h2>
    <p><strong>Requested By:</strong> {{ selectedAppointment.user }}</p>
    <p><strong>Date:</strong> {{ selectedAppointment.created_at }}</p>

    <button @click="acceptAppointment(selectedAppointment.id)" :disabled="selectedAppointment.status === 'accepted'">
      Accept
    </button>
    <button @click="rejectAppointment(selectedAppointment.id)" :disabled="selectedAppointment.status === 'rejected'">
      Reject
    </button>

    <p v-if="error">{{ error }}</p>
  </div>
  <div v-else>
    <p>No appointment details available.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAppointmentStore } from '@/stores/appointmentStore';

const appointmentStore = useAppointmentStore();
const selectedAppointment = ref(null);
const error = ref(null);


// Fetch appointment on component mount (replace 1 with dynamic ID)
// onMounted(async () => {
//   await appointmentStore.fetchAppointment(1);
//   selectedAppointment.value = appointmentStore.selectedAppointment;
//   error.value = appointmentStore.errors.fetch;
// });
onMounted(async () => {
  const appointmentId = 2;; // replace with dynamic ID or a valid test ID
  await appointmentStore.fetchAppointment(appointmentId);
  selectedAppointment.value = appointmentStore.selectedAppointment;
  error.value = appointmentStore.errors.fetch;
});


const acceptAppointment = async (id) => {
  await appointmentStore.acceptAppointment(id);
  error.value = appointmentStore.errors.accept;
};

const rejectAppointment = async (id) => {
  await appointmentStore.rejectAppointment(id);
  error.value = appointmentStore.errors.reject;
};
</script> -->
<template>
  <div v-if="appointments && appointments.length > 0">
    <h2>Your Appointments</h2>

    <div v-for="appointment in appointments" :key="appointment.id">
      <p><strong>Requested By:</strong> {{ appointment.user?.name || 'Unknown' }}</p>
      <p><strong>Date:</strong> {{ appointment.created_at }}</p>

      <button @click="acceptAppointment(appointment.id)" :disabled="appointment.status === 'accepted'">
        Accept
      </button>
      <button @click="rejectAppointment(appointment.id)" :disabled="appointment.status === 'rejected'">
        Reject
      </button>

      <p v-if="error">{{ error }}</p>
    </div>
  </div>
  <div v-else-if="appointments && appointments.length === 0">
    <p>No appointments available.</p>
  </div>
  <div v-else>
    <p>Loading...</p> <!-- Handle loading state -->
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useAppointmentStore } from '@/stores/appointmentStore';

const appointmentStore = useAppointmentStore();
const error = ref(null);

// Fetch appointments on component mount
onMounted(async () => {
  await appointmentStore.fetchAppointments();
  error.value = appointmentStore.errors.fetch;
});

const acceptAppointment = async (id) => {
  await appointmentStore.acceptAppointment(id);
  error.value = appointmentStore.errors.accept;
};

const rejectAppointment = async (id) => {
  await appointmentStore.rejectAppointment(id);
  error.value = appointmentStore.errors.reject;
};

// Set up a computed property for the appointments from the store
const appointments = computed(() => appointmentStore.appointments);
</script>
