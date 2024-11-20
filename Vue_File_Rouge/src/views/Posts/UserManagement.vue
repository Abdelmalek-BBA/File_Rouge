<!-- <template>
  <div>
    <h1>User Management</h1>

    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td>
            <select v-model="user.role" @change="updateUserRole(user)">
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="user">user</option>
            </select>
          </td>
          <td>
            <button @click="deleteUser(user.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';
import Cookies from 'js-cookie';
import { useRouter } from 'vue-router';

const users = ref([]);
const authStore = useAuthStore();
const router = useRouter();

onMounted(async () => {
  try {
    const token = Cookies.get('token');
    if (!token) {
      router.push({ name: 'Login' });
      return;
    }

    const response = await fetch("/api/users", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    users.value = data;
  } catch (error) {
    console.error('Error fetching users:', error);
  }
});

const deleteUser = async (userId) => {
  if (confirm('Are you sure you want to delete this user?')) {
    await fetch(`/api/users/${userId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${authStore.token}`,
      },
    });
    users.value = users.value.filter(user => user.id !== userId);
  }
};

// Function to update the user's role
const updateUserRole = async (user) => {
  const token = Cookies.get('token');
  if (!token) return;

  const response = await fetch(`/api/users/${user.id}`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ role: user.role }), // Send only the role to update
  });

  if (!response.ok) {
    console.error('Failed to update user role:', await response.text());
  }
};
</script> -->
<template>
  <div>
    <h1>User Management</h1>

    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td>
            <select v-model="user.role" @change="updateUserRole(user)">
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="user">User</option>
            </select>
          </td>
          <td>
            <button @click="deleteUser(user.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';
import Cookies from 'js-cookie';
import { useRouter } from 'vue-router';

const users = ref([]);
const authStore = useAuthStore();
const router = useRouter();

onMounted(async () => {
  try {
    const token = Cookies.get('token');
    if (!token) {
      router.push({ name: 'login' });
      return;
    }

    const response = await fetch("/api/users", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    users.value = data;
  } catch (error) {
    console.error('Error fetching users:', error);
  }
});

const deleteUser = async (userId) => {
  if (confirm('Are you sure you want to delete this user?')) {
    const token = Cookies.get('token');
    await fetch(`/api/users/${userId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    users.value = users.value.filter(user => user.id !== userId);
  }
};

// Function to update the user's role
const updateUserRole = async (user) => {
  const token = Cookies.get('token');
  if (!token) return;

  try {
    const response = await fetch(`/api/users/${user.id}/role`, {
  method: 'PUT',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ role: user.role }), // Only sending the role field
});

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Failed to update user role:', errorText);
      alert('Error updating role: ' + errorText);
    } else {
      alert('User role updated successfully');
    }
  } catch (error) {
    console.error('Error updating user role:', error);
    alert('An error occurred while updating the user role.');
  }
};
</script>
