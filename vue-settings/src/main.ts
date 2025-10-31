import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router";

import PrimeVue from "primevue/config";
import DynamicDialog from "primevue/dynamicdialog";
import DialogService from "primevue/dialogservice";
import Button from "primevue/button";
import { VueQueryPlugin } from "@tanstack/vue-query";

import "primevue/resources/themes/lara-light-blue/theme.css";
import "primevue/resources/primevue.min.css";
import "primeicons/primeicons.css";

import "tailwindcss/tailwind.css";
import "./style.css";

const app = createApp(App);

app.use(router);
app.use(PrimeVue);
app.use(DialogService);
app.component("DynamicDialog", DynamicDialog);
app.component("Button", Button);
app.use(VueQueryPlugin);

app.mount("#app");
