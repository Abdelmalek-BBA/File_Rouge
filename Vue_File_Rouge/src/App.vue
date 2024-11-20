<script setup>
import { RouterLink, RouterView } from 'vue-router';
import { ref } from 'vue';
import { useAuthStore } from "./stores/auth";

const authStore = useAuthStore();
const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};
</script>

<template>
  <nav class="bg-white border-gray-200 dark:bg-gray-900">
    <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
      <!-- Logo Section -->
      <RouterLink :to="{ name: 'home' }" class="flex items-center space-x-3 rtl:space-x-reverse">
        <img src="https://flowbite.com/docs/images/logo.svg" class="h-8" alt="Logo" />
        <span class="self-center text-2xl font-semibold whitespace-nowrap dark:text-white"></span>
      </RouterLink>

      <!-- Mobile Menu Button -->
      <button 
        @click="toggleMenu" 
        type="button" 
        class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
      >
        <span class="sr-only">Toggle menu</span>
        <svg 
          class="w-5 h-5" 
          aria-hidden="true" 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 17 14"
        >
          <path 
            stroke="currentColor" 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="2" 
            d="M1 1h15M1 7h15M1 13h15"
          />
        </svg>
      </button>

      <!-- Navigation Menu -->
      <div 
        :class="[isMenuOpen ? 'block' : 'hidden', 'w-full md:block md:w-auto']" 
        id="navbar-default"
      >
        <ul class="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
          <!-- Welcome Message -->
          <li v-if="authStore.user" class="md:hidden">
            <p class="block py-2 px-3 text-gray-900 rounded dark:text-white">
              Welcome, {{ authStore.user.name }}
            </p>
          </li>

          <!-- Navigation Links -->
          <li>
            <RouterLink 
              :to="{ name: 'home' }" 
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
              active-class="text-blue-700 dark:text-blue-500"
            >
              Home
            </RouterLink>
          </li>

          <li v-if="authStore.user">
            <RouterLink 
              :to="{ name: 'notificationsView' }" 
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
            >
              Notifications
            </RouterLink>
          </li>

          <li v-if="authStore.role === 'admin' || authStore.role === 'editor'">
            <RouterLink 
              :to="{ name: 'create' }" 
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
            >
              New Post
            </RouterLink>
          </li>

          <li v-if="authStore.role === 'admin' || authStore.role === 'editor'">
            <RouterLink 
              :to="{ name: 'accorej' }" 
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
            >
              Accorej
            </RouterLink>
          </li>

          <li v-if="authStore.role === 'admin'">
            <RouterLink 
              :to="{ name: 'createUser' }" 
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
            >
              Create User
            </RouterLink>
          </li>

          <li v-if="authStore.role === 'admin'">
            <RouterLink 
              :to="{ name: 'UserManagement' }" 
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
            >
              User Management
            </RouterLink>
          </li>

          <li v-if="authStore.role === 'user'">
            <RouterLink 
              :to="{ name: 'PromotionPayment' }" 
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
            >
              Payment
            </RouterLink>
          </li>

          <!-- Auth Links -->
          <template v-if="!authStore.user">
            <li>
              <RouterLink 
                :to="{ name: 'register' }" 
                class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
              >
                Register
              </RouterLink>
            </li>
            <li>
              <RouterLink 
                :to="{ name: 'login' }" 
                class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
              >
                Login
              </RouterLink>
            </li>
          </template>

          <!-- Logout Button -->
          <li v-if="authStore.user">
            <form @submit.prevent="authStore.logout">
              <button 
                type="submit"
                class="w-full text-left py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
              >
                Logout
              </button>
            </form>
          </li>
        </ul>
      </div>
    </div>
  </nav>

  <RouterView />
</template>

<!-- <template>
  <header>
    <nav>
      <div>
        <RouterLink :to="{ name: 'home' }" class="nav-link">Home</RouterLink>
      </div>
      
      <div v-if="authStore.user" class="flex items-center space-x-6">
        <p class="text-sm text-slate-300">
          Welcome back, {{ authStore.user.name }}
        </p>
        
        <RouterLink :to="{ name: 'create' }" class="nav-link">
          New Post
        </RouterLink>

        <RouterLink v-if="authStore.user.role === 'admin'" :to="{ name: 'createUser' }" class="nav-link">
          Create User
        </RouterLink>
        
        <form @submit.prevent="authStore.logout">
          <button class="nav-link">Logout</button>
        </form>
      </div>
      
      <div v-else class="space-x-6">
        <RouterLink :to="{ name: 'register' }" class="nav-link">Register</RouterLink>
        <RouterLink :to="{ name: 'login' }" class="nav-link">Login</RouterLink>
      </div>
    </nav>
  </header>
  
  <RouterView />
</template> -->


<!-- <template>
  <header>
    
      <nav>

        <div>
          <RouterLink :to="{name : 'home'}" class="nav-link">Home</RouterLink>

        </div> -->
        <!-- <div v-if="authStore.user" class="flex items-center space-x-6">
        <p class="text-sm text-slate-300">
          Welcome back {{ authStore.user.name }}
        </p>
        <RouterLink :to="{ name: 'create' }" class="nav-link">
          New Post
        </RouterLink>

        <form @submit.prevent="authStore.logout">
          <button class="nav-link">Logout</button>
        </form>
      </div> -->
      <!-- <div v-if="authStore.user" class="flex items-center space-x-6">
         <p class="text-sm text-slate-300">
           Welcome back, {{ authStore.user.name }}
         </p>
         
         <RouterLink :to="{ name: 'create' }" class="nav-link">
           New Post
         </RouterLink>
 
         <RouterLink v-if="authStore.user.role === 'admin'" :to="{ name: 'createUser' }" class="nav-link">
           Create User
         </RouterLink>
         
         <form @submit.prevent="authStore.logout">
           <button class="nav-link">Logout</button>
         </form>
       </div>
        <div v-else class="space-x-6">
          <RouterLink :to="{name : 'register'}" class="nav-link">Register</RouterLink>
          <RouterLink :to="{name : 'login'}" class="nav-link">Login</RouterLink>
        </div>

      </nav>
  </header>
  <RouterView />
</template> -->

 <!-- <script setup>
 import { RouterLink, RouterView } from 'vue-router';
 import { useAuthStore } from './stores/auth';
 
 const authStore = useAuthStore();
 
 </script>
 
 <template>
   <header>
     <nav>
       <div>
         <RouterLink :to="{ name: 'home' }" class="nav-link">Home</RouterLink>
       </div>
       
       <div v-if="authStore.user" class="flex items-center space-x-6">
         <p class="text-sm text-slate-300">
           Welcome back, {{ authStore.user.name }}
         </p>
         
         <RouterLink :to="{ name: 'create' }" class="nav-link">
           New Post
         </RouterLink>
 
         <RouterLink v-if="authStore.user.role === 'admin'" :to="{ name: 'createUser' }" class="nav-link">
           Create User
         </RouterLink>
         
         <form @submit.prevent="authStore.logout">
           <button class="nav-link">Logout</button>
         </form>
       </div>
       
       <div v-else class="space-x-6">
         <RouterLink :to="{ name: 'register' }" class="nav-link">Register</RouterLink>
         <RouterLink :to="{ name: 'login' }" class="nav-link">Login</RouterLink>
       </div>
     </nav>
   </header>
   
   <RouterView />
 </template>
  -->