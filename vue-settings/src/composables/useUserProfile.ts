import { useQuery } from "@tanstack/vue-query";

const fetchUserProfile = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
  if (!res.ok) throw new Error("Erro ao buscar o perfil do usuário");
  return res.json();
};

export function useUserProfile() {
  return useQuery({
    queryKey: ["userProfile"],
    queryFn: fetchUserProfile,
  });
}
