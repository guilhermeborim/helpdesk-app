import { z } from "zod";

export const serviceScheme = z.object({
  name: z
    .string({ error: "Nome é obrigatório" })
    .min(1, { error: "Nome é obrigatório" }),
  price: z
    .string({ error: "Preço é obrigatório" })
    .min(1, { error: "Preço é obrigatório" }),
});

export type ServiceFormData = z.infer<typeof serviceScheme>;
