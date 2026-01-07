import { z } from "zod";

export const loginScheme = z.object({
  email: z.email({ error: "Formato de E-mail inválido" }),
  password: z
    .string({ error: "Senha é obrigatória" })
    .min(6, { error: "Mínimo de 6 caracteres" }),
});

export type LoginFormData = z.infer<typeof loginScheme>;
