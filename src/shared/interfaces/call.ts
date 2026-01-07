import { UserInterface } from "./user";

export interface CallInterface {
  id: string;
  name: string;
  description?: string;
  servicePrice: number;
  status: "ABERTO" | "EM_ATENDIMENTO" | "ENCERRADO";
  client: UserInterface;
  technician: UserInterface;
}
