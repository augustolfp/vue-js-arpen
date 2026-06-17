import Vue from "vue";
import VueRouter from "vue-router";
import UserProfile from "../pages/UserProfile.vue";

Vue.use(VueRouter);

const router = new VueRouter({
  mode: "history",
  base: import.meta.env.BASE_URL,
  routes: [
    {
      path: "/",
      name: "profile",
      component: UserProfile,
    },
  ],
});

export default router;
