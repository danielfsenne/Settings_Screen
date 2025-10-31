<template>
  <div
    :class="[ 
      'flex flex-col md:flex-row h-screen font-sans',
      isDark ? 'bg-[#181818] text-white' : 'bg-white text-gray-900'
    ]"
  >
    <header
      v-if="isSubpage && isMobile"
      role="banner"
      :class="[ 
        'flex items-center gap-3 p-4 border-b',
        isDark ? 'bg-[#181818] border-[#262626]' : 'bg-white border-gray-200'
      ]"
    >
      <button
        @click="goBack"
        aria-label="Voltar para configurações"
        class="focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
        :class="isDark ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'"
      >
        <i class="pi pi-arrow-left text-lg" aria-hidden="true"></i>
      </button>

      <h2 id="section-title" class="text-lg font-semibold capitalize">
        {{ currentSectionTitle }}
      </h2>

      <div class="ml-auto">
        <ThemeToggle v-model:isDark="isDark" aria-label="Alternar tema" />
      </div>
    </header>

    <aside
      v-if="!isSubpage || !isMobile"
      role="navigation"
      aria-label="Menu de configurações"
      :class="[ 
        'w-full md:w-72 p-6 md:h-full flex md:flex-col justify-between border-r',
        isDark ? 'bg-[#181818] border-[#262626]' : 'bg-white border-gray-200'
      ]"
    >
      <div>
        <ul class="space-y-3" role="menu">
          <li v-for="item in sidebarItems" :key="item.path" role="none">
            <RouterLink
              :to="item.path"
              role="menuitem"
              :aria-current="route.path === item.path ? 'page' : undefined"
              class="flex items-center gap-3 py-2 px-3 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              :class="[ 
                isDark
                  ? 'text-gray-400 hover:text-white hover:bg-[#222]'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100',
                route.path === item.path
                  ? (isDark
                      ? '!text-white bg-[#2a2a2a] font-semibold'
                      : '!text-gray-900 bg-gray-200 font-semibold')
                  : ''
              ]"
            >
              <i :class="['pi', item.icon, 'text-lg']" aria-hidden="true"></i>
              <span>{{ item.label }}</span>
            </RouterLink>
          </li>
        </ul>

        <button
          @click="openLogoutDialog"
          aria-haspopup="dialog"
          aria-controls="logout-dialog"
          aria-label="Sair da conta"
          class="flex items-center gap-3 py-2 px-3 rounded-xl mt-5 w-full text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500"
          :class="[ 
            isDark
              ? 'text-red-500 hover:text-red-400 hover:bg-[#222]'
              : 'text-red-600 hover:text-red-500 hover:bg-gray-100'
          ]"
        >
          <i class="pi pi-sign-out text-lg" aria-hidden="true"></i>
          <span>Sair</span>
        </button>
      </div>

      <div class="hidden md:flex flex-col gap-2 mt-8">
        <ThemeToggle v-model:isDark="isDark" aria-label="Alternar tema" />
      </div>
    </aside>

    <main
      role="main"
      tabindex="-1"
      aria-labelledby="section-title"
      :class="[ 
        'flex-1 overflow-y-auto p-6 md:p-10 focus:outline-none',
        isDark ? 'bg-[#181818] text-white' : 'bg-white text-gray-900'
      ]"
    >
      <section
        v-if="isSubpage"
        :class="[ 
          'max-w-2xl mx-auto rounded-2xl border p-6 md:p-8 shadow-[0_0_25px_rgba(0,0,0,0.3)]',
          isDark
            ? 'bg-[#181818] border-[#262626] text-white'
            : 'bg-white border-gray-200 text-gray-900'
        ]"
      >
        <RouterView />
      </section>

      <section
        v-else
        :class="[ 
          'max-w-2xl mx-auto rounded-2xl border p-6 md:p-8 shadow-[0_0_25px_rgba(0,0,0,0.3)]',
          isDark ? 'bg-[#181818] border-[#262626]' : 'bg-white border-gray-200'
        ]"
      >
        <h1 class="text-2xl font-semibold mb-4">Configurações</h1>
        <p :class="isDark ? 'text-gray-400' : 'text-gray-700'">
          Escolha uma das opções ao lado para personalizar sua conta.
        </p>
      </section>
    </main>

    <DynamicDialog id="logout-dialog" role="dialog" aria-modal="true" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useDialog } from "primevue/usedialog";
import DynamicDialog from "primevue/dynamicdialog";
import ThemeToggle from "../components/ThemeToggle.vue";
import ConfirmLogout from "../components/ConfirmLogout.vue";

const route = useRoute();
const router = useRouter();
const dialog = useDialog();

const isMobile = ref(window.innerWidth < 768);
const isDark = ref(false);

const isSubpage = computed(() => route.path !== "/settings");

const currentSectionTitle = computed(() => {
  const map: Record<string, string> = {
    "/settings/privacy": "Privacidade",
    "/settings/account": "Conta",
    "/settings/profile": "Perfil",
  };
  return map[route.path] || "Configurações";
});

const handleResize = () => (isMobile.value = window.innerWidth < 768);
onMounted(() => window.addEventListener("resize", handleResize));
onBeforeUnmount(() => window.removeEventListener("resize", handleResize));

const goBack = () => router.push("/settings");

function openLogoutDialog() {
  dialog.open(ConfirmLogout, {
    header: "Confirmação",
    style: { width: "400px" },
    modal: true,
    closable: true,
  });
}

watch(isDark, (val) => {
  document.documentElement.classList.toggle("dark", val);
});

const sidebarItems = [
  { path: "/settings/privacy", label: "Privacidade", icon: "pi-lock" },
  { path: "/settings/account", label: "Conta", icon: "pi-cog" },
  { path: "/settings/profile", label: "Perfil", icon: "pi-user" },
];
</script>

<style scoped>
main::-webkit-scrollbar {
  width: 6px;
}
main::-webkit-scrollbar-thumb {
  background-color: #2a2a2a;
  border-radius: 10px;
}

:deep(body) {
  font-family: "Inter", system-ui, sans-serif;
}
</style>
