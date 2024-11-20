<!-- <template>
    <div class="appointment-form">
      <h2>Book an Appointment</h2>
  
      <form @submit.prevent="bookAppointment">
        <div class="form-group">
          <label for="post">Select Post:</label>
          <select v-model="form.post_id" required>
            <option v-for="post in posts" :key="post.id" :value="post.id">
              {{ post.title }}
            </option>
          </select>
        </div>
  
        <div class="form-group">
          <label for="appointment_time">Appointment Time:</label>
          <input type="datetime-local" v-model="form.appointment_time" required />
        </div>
  
        <button type="submit" class="btn-primary">Book Appointment</button>
      </form>
  
      <p v-if="message" class="message">{{ message }}</p>
      <div v-if="Object.keys(errors).length">
        <p v-for="(error, key) in errors" :key="key" class="error">{{ error }}</p>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue';
  import { usePostsStore } from "@/stores/posts";
  
  const store = usePostsStore();
  const form = ref({
    post_id: '',
    appointment_time: '',
  });
  
  const posts = ref([]);
  const errors = ref({});
  const message = ref('');
  
  // Fetch available posts
  onMounted(async () => {
    posts.value = await store.getAllPosts();
  });
  
  // Function to handle booking the appointment
  const bookAppointment = async () => {
    await store.bookAppointment(form.value);
    message.value = store.message;
    errors.value = store.errors;
  
    if (!Object.keys(errors.value).length) {
      form.value.post_id = '';
      form.value.appointment_time = '';
    }
  };
  </script>
  
  <style scoped>
  .form-group {
    margin-bottom: 20px;
  }
  
  .btn-primary {
    background-color: #3490dc;
    color: white;
    padding: 10px 15px;
    border: none;
    cursor: pointer;
  }
  
  .message {
    margin-top: 20px;
    color: green;
  }
  
  .error {
    color: red;
  }
  </style>
   -->
   <!-- <template>
    <div class="appointment-form">
      <h2>Book an Appointment for {{ post ? post.title : 'Loading...' }}</h2>
  
      <form @submit.prevent="bookAppointment">
        <div class="form-group">
          <label for="appointment_time">Appointment Time:</label>
          <input type="datetime-local" v-model="form.appointment_time" required />
        </div>
  
        <button type="submit" class="btn-primary">Book Appointment</button>
      </form>
  
      <p v-if="message" class="message">{{ message }}</p>
      <div v-if="Object.keys(errors).length">
        <p v-for="(error, key) in errors" :key="key" class="error">{{ error }}</p>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue';
  import { usePostsStore } from "@/stores/posts";
  import { useRoute } from "vue-router";
  
  const route = useRoute();
  const store = usePostsStore();
  const form = ref({
    post_id: route.params.id,
    appointment_time: '',
  });
  
  const post = ref(null);
  const errors = ref({});
  const message = ref('');
  
  // Fetch the specific post based on the ID from the route params
  onMounted(async () => {
    post.value = await store.getPost(route.params.id); // Fetch the specific post
    form.value.post_id = post.value ? post.value.id : '';
  });
  
  // Function to handle booking the appointment
  const bookAppointment = async () => {
    await store.bookAppointment(form.value);
    message.value = store.message;
    errors.value = store.errors;
  
    if (!Object.keys(errors.value).length) {
      form.value.appointment_time = '';
    }
  };
  </script>
   -->

   <template>
    <div class="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
      <h2 class="text-2xl font-bold mb-6">Book an Appointment for {{ post ? post.title : 'Loading...' }}</h2>
  
      <form @submit.prevent="bookAppointment" class="space-y-4">
        <div>
          <label for="appointment_time" class="block font-medium text-gray-700 mb-1">Appointment Time:</label>
          <input type="datetime-local" v-model="form.appointment_time" required class="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500" />
        </div>
  
        <button type="submit" class="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md">
          Book Appointment
        </button>
      </form>
  
      <div v-if="message" class="mt-4 p-4 bg-green-100 text-green-800 rounded-md">
        {{ message }}
      </div>
  
      <div v-if="Object.keys(errors).length" class="mt-4 space-y-2">
        <div v-for="(error, key) in errors" :key="key" class="p-4 bg-red-100 text-red-800 rounded-md">
          {{ error }}
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue';
  import { usePostsStore } from "@/stores/posts";
  import { useRoute } from "vue-router";

  
  const route = useRoute();
  const store = usePostsStore();
  const form = ref({
    post_id: route.params.id,
    appointment_time: '',
  });
  
  const post = ref(null);
  const errors = ref({});
  const message = ref('');
  
  // Fetch the specific post based on the ID from the route params
  onMounted(async () => {
    const postId = route.params.id;
  
    // Log the postId for debugging
    console.log('Fetching post with ID:', postId);
  
    if (postId) {
      post.value = await store.getPost(postId); // Fetch the specific post
      form.value.post_id = post.value ? post.value.id : '';
    } else {
      console.error('postId is undefined');
    }
  });
  
  // Function to handle booking the appointment// Function to handle booking the appointment
const bookAppointment = async () => {
  await store.bookAppointment(form.value);
  message.value = store.message;
  errors.value = store.errors;

  if (!Object.keys(errors.value).length) {
    form.value.appointment_time = '';
  }
};

  </script>
  