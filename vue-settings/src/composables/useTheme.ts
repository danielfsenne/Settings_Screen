import { ref, watch } from "vue";

const savedTheme = localStorage.getItem("theme") || "light";
export const theme = ref(savedTheme);

watch(theme, (newTheme) => {
  localStorage.setItem("theme", newTheme);

  if (newTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
});

if (theme.value === "dark") {
  document.documentElement.classList.add("dark");
} else {
  document.documentElement.classList.remove("dark");
}

export function useTheme() {
  return { theme };
}
