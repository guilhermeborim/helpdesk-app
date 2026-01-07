import { z } from "zod";

export const techScheme = z.object({
  name: z
    .string({ error: "Nome é obrigatório" })
    .min(4, { error: "Mínimo de 4 caracteres" }),
  email: z.email({ error: "Formato de E-mail inválido" }),
  password: z
    .string({ error: "Senha é obrigatória" })
    .min(6, { error: "Mínimo de 6 caracteres" }),
  role: z.enum(["TECNICO"]).default("TECNICO").optional(),
});

export type TechFormData = z.infer<typeof techScheme>;
