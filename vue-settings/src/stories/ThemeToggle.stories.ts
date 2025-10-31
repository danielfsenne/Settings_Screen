import ThemeToggle from "../components/ThemeToggle.vue";
import { ref, watch } from "vue";

export default {
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  argTypes: {
    isDark: { control: "boolean" },
  },
};

const Template = (args) => ({
  components: { ThemeToggle },
  setup() {
    const isDark = ref(args.isDark);

    watch(isDark, (val) => {
      if (val) document.documentElement.classList.add("dark");
      else document.documentElement.classList.remove("dark");
    });

    return { args, isDark };
  },
  template: `
    <div class="p-10 bg-gray-50 dark:bg-[#181818] min-h-screen flex items-center justify-center transition-colors duration-500">
      <ThemeToggle v-model:isDark="isDark" />
      <p class="ml-4 text-gray-900 dark:text-gray-100 text-lg">
        Tema atual: {{ isDark ? 'Escuro' : 'Claro' }}
      </p>
    </div>
  `,
});

export const Default = Template.bind({});
Default.args = { isDark: false };
