<script setup>
import { useAuthStore } from "@/stores/auth";
import { usePostsStore } from "@/stores/posts";
import { storeToRefs } from "pinia";
import { onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import Cookies from "js-cookie"; // Importing cookies to fetch token

const router = useRouter();
const route = useRoute();
const { user } = storeToRefs(useAuthStore());
const { errors, updatePost, getPost } = usePostsStore();

const post = ref(null);

const formData = reactive({
  title: "",
  description: "",
  image: null, // For handling image file upload
});

// Handle file input change for image uploads
const onFileChange = (event) => {
  formData.image = event.target.files[0]; // Assign the file to formData.image
};

// Fetch post and initialize form data
onMounted(async () => {
  try {
    post.value = await getPost(route.params.id);

    // Check if post is found and if the user is authorized to edit the post
    if (!post.value || user.value.id !== post.value.user_id) {
      router.push({ name: "home" });
    } else {
      // Populate form with existing post data
      formData.title = post.value.title;
      formData.description = post.value.description;
    }
  } catch (error) {
    console.error("Error fetching post:", error);
    router.push({ name: "home" });
  }
});

// Submit form data to update the post
// async function submitUpdate() {
//   if (!post.value || !post.value.id) {
//     console.error("Post is undefined or missing ID");
//     return;
//   }

//   const token = Cookies.get('token');
  

//   // Create FormData object to handle file uploads
//   const formPayload = new FormData();
//   formPayload.append('title', formData.title);
//   formPayload.append('description', formData.description);

//   // Append image file if available
//   if (formData.image) {
//     formPayload.append('image', formData.image);
//   }

//   try {
//     console.log(post.value.id);
//     console.log(formPayload);
//     console.log(formData.title);
//     console.log(formData.description);

    
//     const res = await fetch(`/api/posts/${post.value.id}`, {
//       method: "PUT",
//       headers: {
//         Authorization: `Bearer ${token}`,
//         'Content-Type': 'multipart/form-data',

//       },

//       body: formData, // Send form data including the file
//     });

//     const data = await res.json();

//     if (res.ok) {
//       // Post updated successfully, navigate to home or any desired route
//       router.push({ name: "home" });
//       this.errors = {}; // Clear errors on success
//     } else if (res.status === 422) {
//       // Handle validation errors
//       this.errors = data.errors;
//     } else {
//       throw new Error(data.message || 'Unexpected error');
//     }
//   } catch (error) {
//     console.error("Error updating post:", error);
//     this.errors = { general: 'Error updating post. Please try again.' };
//   }
// }
async function submitUpdate() {
  if (!post.value || !post.value.id) {
    console.error("Post is undefined or missing ID");
    return;
  }

  const token = Cookies.get('token');

  // Create FormData object to handle file uploads
  const formPayload = new FormData();
  formPayload.append('title', formData.title);
  formPayload.append('description', formData.description);

  // Append image file if available
  if (formData.image) {
    formPayload.append('image', formData.image);
  }

  try {
    console.log(post.value.id);
    console.log(formPayload);
    console.log(formData.title);
    console.log(formData.description);

    const res = await fetch(`/api/posts/${post.value.id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        // 'Content-Type' should not be set when using FormData, since the browser will automatically set the correct boundary
      },
      body: JSON.stringify({ title: formData.title , description : formData.description , image : formData.image}),

      // body: formData, // Send form data including the file
    });

    const data = await res.json();

    if (res.ok) {
      // Post updated successfully, navigate to home or any desired route
      router.push({ name: "home" });
      errors.value = {}; // Clear errors on success
    } else if (res.status === 422) {
      // Handle validation errors
      errors.value = data.errors;
    } else {
      throw new Error(data.message || 'Unexpected error');
    }
  } catch (error) {
    console.error("Error updating post:", error);
    errors.value = { general: 'Error updating post. Please try again.' };
  }
}
</script>

<template>
  <main>
    <h1 class="title">Update your post</h1>

    <form @submit.prevent="submitUpdate" enctype="multipart/form-data" class="w-1/2 mx-auto space-y-6">
      <div>
        <input type="text" placeholder="Post Title" v-model="formData.title" />
        <p v-if="errors.title" class="error">{{ errors.title[0] }}</p>
      </div>
      <div>
        <textarea
          rows="6"
          placeholder="Post Content"
          v-model="formData.description"
        ></textarea>
        <p v-if="errors.description" class="error">{{ errors.description[0] }}</p>
      </div>
      <div>
        <input
          type="text"accept="image/*"
           @change="onFileChange"

          placeholder="Image URL (optional)"
          v-model="formData.image"
        />
        <p v-if="errors.image" class="error">{{ errors.image[0] }}</p>
      </div>
      <!-- <div>
        <input type="file" @change="onFileChange" accept="image/*" />

        <p v-if="errors.image" class="error">{{ errors.image[0] }}</p>
      </div> -->

      <button class="primary-btn">Update</button>
    </form>
  </main>
</template>

<style scoped>
.error {
  color: red;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}
</style>
