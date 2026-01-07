import { z } from "zod";

export const callScheme = z.object({
  name: z
    .string({ error: "Título é obrigatório" })
    .min(1, { error: "Título é obrigatório" }),
  description: z
    .string({ error: "Descrição é obrigatório" })
    .min(1, { error: "Descrição é obrigatório" }),
  clientId: z.string({ error: "Cliente é obrigatório" }),
  serviceId: z
    .string({ error: "Serviço é obrigatório" })
    .min(1, { error: "Selecione uma categoria" }),
});

export type CallFormData = z.infer<typeof callScheme>;
