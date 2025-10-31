export default {
  title: "Components/LogoutButton",
};

export const Default = () => ({
  template: `
    <button class="flex items-center gap-2 px-4 py-2 text-red-600 border rounded-md hover:bg-red-100 transition">
      <i class="pi pi-sign-out"></i>
      <span>Sair</span>
    </button>
  `,
});
