import Vue from "vue";
import Vuetify from "vuetify";
import "vuetify/dist/vuetify.min.css";
import "material-design-icons-iconfont/dist/material-design-icons.css";

import App from "./App.vue";
import router from "./router";

Vue.use(Vuetify, {
  iconfont: "md",
  theme: {
        primary: "#2934ff",
        info: "#2196F3",
        success: "#0EC658",
        okay: "#4CAF50",
        warning: "#FBB800",
        error: "#FF5252",
        danger: "#FF5252",
        dark: "#444141"
    }
});

new Vue({
  router,
  render: (h) => h(App),
}).$mount("#app");
