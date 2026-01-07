import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { UserInterface } from "../interfaces/user";

interface SetSessionParams {
  userData: UserInterface;
  token: string;
}

export interface UserStore {
  userData: UserInterface | null;
  token: string | null;

  setSession: (sessionData: SetSessionParams) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      userData: null,
      token: null,

      logout: () => set({ userData: null, token: null }),
      setSession: (sessionData) => {
        set({ ...sessionData });
      },
    }),
    {
      name: "helpdesk-auth",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
