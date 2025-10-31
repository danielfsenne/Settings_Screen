import { createRouter, createWebHistory } from "vue-router";
import SettingsView from "../pages/SettingsView.vue";
import AccountSettings from "../pages/AccountSettings.vue";
import PrivacySettings from "../pages/PrivacySettings.vue";
import ProfileSettings from "../pages/ProfileSettings.vue";

const routes = [
  {
    path: "/settings",
    component: SettingsView,
    children: [
      { path: "account", component: AccountSettings },
      { path: "privacy", component: PrivacySettings },
      { path: "profile", component: ProfileSettings },
    ],
  },
  { path: "/:pathMatch(.*)*", redirect: "/settings" },
];


export const router = createRouter({
  history: createWebHistory(),
  routes,
});