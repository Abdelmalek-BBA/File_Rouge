// import HomeView from "../views/HomeView.vue";
// import RegisterView from "../views/Auth/RegisterView.vue";
// import LoginView from "../views/Auth/LoginView.vue";
// import CreateView from "@/views/Posts/CreateView.vue";
// import ShowView from "@/views/Posts/ShowView.vue";
// import UpdateView from "@/views/Posts/UpdateView.vue";
// import CreateUserView from "@/views/Posts/CreateUserView.vue";
// import UserManagement from "@/views/Posts/UserManagement.vue";
// import PromotionPayment from '@/components/PromotionPayment.vue';
// import BookAppointment from '@/components/BookAppointment.vue';
// import notificationsView from "@/components/NotificationView.vue";
// import accorej from '@/components/accorej.vue';
// import { useAuthStore } from "@/stores/auth";

// import { createRouter, createWebHistory } from 'vue-router';

// const router = createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes: [
//     {
//       path: "/",
//       name: "home",
//       component: HomeView,
//     },
//     {
//       path: "/register",
//       name: "register",
//       component: RegisterView,
//       meta: { guest: true },
//     },
//     {
//       path: "/login",
//       name: "login",
//       component: LoginView,
//       meta: { guest: true },
//     },
//     {
//       path: "/create",
//       name: "create",
//       component: CreateView,
//       meta: { auth: true },
//     },
//     {
//       path: "/posts/:id",
//       name: "show",
//       component: ShowView,
//     },

    
//     {
//       path: "/posts/update/:id",
//       name: "UpdateView",
//       component: UpdateView,
//       meta: { auth: true },
//     },
//     {
//       path: "/create-user",
//       name: "createUser",
//       component: CreateUserView,
//       meta: { auth: true, admin: true },
//     },
//     {
//       path: '/admin/users',
//       name: 'UserManagement',
//       component: UserManagement,
//       meta: { auth: true, admin: true },
//     },
 
//       { path: '/promotion',
//          name: 'PromotionPayment',
//          component: PromotionPayment,
//          meta: { auth: true },
//          },

//         {
//           path: '/book-appointment/:id',
//           name: 'BookAppointment',
//           component: BookAppointment,
//           meta: { auth: true },
//         },
//          { path: '/accorej',
//           name: 'accorej',
//          component: accorej,
//           meta: { auth: true },
//          },
//          {
//           path: '/notificationsView',
//           name: 'notificationsView',
//           component:notificationsView ,
//           meta: { auth: true }
//         }, 
       
        

//   ],
// });

// router.beforeEach(async (to, from) => {
//   const authStore = useAuthStore();
//   await authStore.getUser();

//   if (authStore.user && to.meta.guest) {
//     return { name: "home" };
//   }

//   if (!authStore.user && to.meta.auth) {
//     return { name: "login" };
//   }
//   if (to.meta.admin && authStore.role !== "admin") {
//     return { name: "home" };
//   }
//   if(to.meta.admin && authStore.role !== "editor"){
//     return { name: "home" };
//   }
// });

// export default router;
import HomeView from "../views/HomeView.vue";
import RegisterView from "../views/Auth/RegisterView.vue";
import LoginView from "../views/Auth/LoginView.vue";
import CreateView from "@/views/Posts/CreateView.vue";
import ShowView from "@/views/Posts/ShowView.vue";
import UpdateView from "@/views/Posts/UpdateView.vue";
import CreateUserView from "@/views/Posts/CreateUserView.vue";
import UserManagement from "@/views/Posts/UserManagement.vue";
import PromotionPayment from '@/components/PromotionPayment.vue';
import BookAppointment from '@/components/BookAppointment.vue';
import notificationsView from "@/components/NotificationView.vue";
import accorej from '@/components/accorej.vue';
import { useAuthStore } from "@/stores/auth";

import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/register",
      name: "register",
      component: RegisterView,
      meta: { guest: true },
    },
    {
      path: "/login",
      name: "login",
      component: LoginView,
      meta: { guest: true },
    },
    {
      path: "/create",
      name: "create",
      component: CreateView,
      meta: { auth: true },
    },
    {
      path: "/posts/:id",
      name: "show",
      component: ShowView,
    },
    {
      path: "/posts/update/:id",
      name: "UpdateView",
      component: UpdateView,
      meta: { auth: true },
    },
    {
      path: "/create-user",
      name: "createUser",
      component: CreateUserView,
      meta: { auth: true, requiresRole: ["admin"] },
    },
    {
      path: "/admin/users",
      name: "UserManagement",
      component: UserManagement,
      meta: { auth: true, requiresRole: ["admin", "editor"] },
    },
    {
      path: '/promotion',
      name: 'PromotionPayment',
      component: PromotionPayment,
      meta: { auth: true },
    },
    {
      path: '/book-appointment/:id',
      name: 'BookAppointment',
      component: BookAppointment,
      meta: { auth: true },
    },
    {
      path: '/accorej',
      name: 'accorej',
      component: accorej,
      meta: { auth: true },
    },
    {
      path: '/notificationsView',
      name: 'notificationsView',
      component: notificationsView,
      meta: { auth: true }
    },
  ],
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();
  await authStore.getUser();

  // Redirect authenticated users away from guest-only pages
  if (authStore.user && to.meta.guest) {
    return { name: "home" };
  }

  // Redirect unauthenticated users to login for auth-only pages
  if (!authStore.user && to.meta.auth) {
    return { name: "login" };
  }

  // Role-based restriction for admin and editor
  if (to.meta.requiresRole && !to.meta.requiresRole.includes(authStore.role)) {
    return { name: "home" };
  }
});

export default router;
