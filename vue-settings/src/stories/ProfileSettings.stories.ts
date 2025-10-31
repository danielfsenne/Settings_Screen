import ProfileSettings from "../pages/ProfileSettings.vue";

export default {
  title: "Pages/ProfileSettings",
  component: ProfileSettings,
};

export const Default = () => ({
  components: { ProfileSettings },
  template: `<div class="p-8 bg-gray-50 min-h-screen"><ProfileSettings /></div>`,
});
