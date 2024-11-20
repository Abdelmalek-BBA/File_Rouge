<!-- <template>
    <div class="notification-view">
      <h1>Your Application Status</h1>
      <div v-if="notifications.length === 0">
        <p>No notifications available.</p>
      </div>
      <ul>
        <li v-for="notification in notifications" :key="notification.id">
          <p><strong>Status:</strong> {{ notification.status }}</p>
          <p><strong>Appointment Time:</strong> {{ notification.appointment_time }}</p>
          <p><strong>Created At:</strong> {{ notification.created_at }}</p>
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  import { defineComponent } from 'vue';
  import { useAppointmentStore } from '@/stores/appointmentStore';
  
  export default defineComponent({
    setup() {
      const appointmentStore = useAppointmentStore();
      appointmentStore.fetchAppointments(); // Fetch appointments when component mounts
  
      return {
        notifications: appointmentStore.appointments,
      };
    },
  });
  </script>
  
  <style scoped>
  .notification-view {
    padding: 20px;
  }
  .notification-view h1 {
    margin-bottom: 20px;
  }
  .notification-view ul {
    list-style: none;
    padding: 0;
  }
  .notification-view li {
    border: 1px solid #ccc;
    margin-bottom: 10px;
    padding: 10px;
  }
  </style>
   -->
   <template>
    <div class="notification-view">
      <h1>Your Application Status</h1>
      <div v-if="notifications.length === 0">
        <p>No notifications available.</p>
      </div>
      <ul>
        <li v-for="notification in notifications" :key="notification.id">
          <p><strong>Status:</strong> {{ notification.status }}</p>
          <p><strong>Appointment Time:</strong> {{ notification.appointment_time }}</p>
          <p><strong>Created At:</strong> {{ notification.created_at }}</p>
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  import { defineComponent } from 'vue';
  import { useAppointmentStore } from '@/stores/appointmentStore';
  
  export default defineComponent({
    setup() {
      const appointmentStore = useAppointmentStore();
      appointmentStore.fetchAppointments(); // Fetch appointments when component mounts
  
      return {
        notifications: appointmentStore.appointments,
      };
    },
  });
  </script>
  