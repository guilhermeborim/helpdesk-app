export interface UpdateCallHttpParams {
  id: string;
  name: string | null;
  description: string | null;
  status: "ABERTO" | "EM_ATENDIMENTO" | "ENCERRADO";
}
