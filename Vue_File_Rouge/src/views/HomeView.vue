<template>
  <main class="container mx-auto px-4 py-8 max-w-7xl">
    <h1 class="text-4xl font-bold text-center text-gray-800 mb-8">Latest Posts</h1>

    <!-- Search Input -->
    <div class="mb-8 flex justify-center">
      <div class="relative w-full max-w-xl">
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="Search by title or location" 
          class="w-full px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200"
        />
        <svg class="absolute right-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="post in filteredPosts"
        :key="post.id"
        class="bg-white rounded-lg shadow-md overflow-hidden transition duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-xl"
      >
        <!-- Post Image -->
        <img
          v-if="post.image_url"
          :src="post.image_url"
          :alt="post.title"
          class="w-full h-48 object-cover"
        />

        <div class="p-6">
          <!-- Post Title -->
          <h2 class="font-bold text-xl mb-2 text-gray-800 line-clamp-2">{{ post.title }}</h2>

          <!-- Post Price -->
          <p class="text-lg text-green-600 font-semibold mb-2">
            ${{ post.price.toLocaleString() }}
          </p>

          <!-- Post Location -->
          <p class="text-sm text-gray-600 mb-2 flex items-center">
            <svg class="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            {{ post.location }}
          </p>

          <!-- Post Status -->
          <p class="text-sm mb-4 flex items-center" :class="{
            'text-green-600': post.status === 'active',
            'text-yellow-500': post.status === 'inactive',
            'text-red-600': post.status === 'sold'
          }">
            <svg class="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            {{ post.status }}
          </p>

          <!-- Read More Button -->
          <RouterLink
            :to="{ name: 'show', params: { id: post.id } }"
            class="block w-full text-center bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition duration-200"
          >
            Read More
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- No Posts Fallback -->
    <div v-if="filteredPosts.length === 0" class="text-center mt-12">
      <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <h2 class="mt-2 text-lg font-medium text-gray-900">No posts found</h2>
      <p class="mt-1 text-sm text-gray-500">Please check back later!</p>
    </div>
  </main>
</template>

<script setup>
import { usePostsStore } from "@/stores/posts";
import { onMounted, ref, computed } from "vue";

const { getAllPosts } = usePostsStore();
const posts = ref([]);
const searchQuery = ref('');

// Fetch posts on component mount
onMounted(async () => {
  posts.value = await getAllPosts();
});

// Computed property for filtering posts based on search query
const filteredPosts = computed(() => {
  const query = searchQuery.value.toLowerCase();
  return posts.value.filter(post => 
    post.title.toLowerCase().includes(query) ||
    post.location.toLowerCase().includes(query)
  );
});
</script>