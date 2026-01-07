export interface UserInterface {
  id: string;
  name: string;
  email: string;
  availability: string[];
  role: "ADMIN" | "TECNICO" | "CLIENTE";
  createdAt: string;
  updatedAt: string;
}
