import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "employees";

type Employee = {
  id: string;
  name: string;
  salary: number;
  image?: string | null;
};

type EmployeeStore = {
  employees: Employee[];
  isLoading: boolean;
  error: string | null;

  loadEmployees: () => Promise<void>;
  addEmployee: (emp: Employee) => Promise<void>;
  clearEmployees: () => Promise<void>;
};

export const useEmployeeStore = create<EmployeeStore>((set, get) => ({
  employees: [],
  isLoading: false,
  error: null,

  loadEmployees: async () => {
    try {
      set({ isLoading: true, error: null });

      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data) {
        set({ employees: JSON.parse(data) });
      }
    } catch (error) {
      set({ error: "Failed to load employees" });
    } finally {
      set({ isLoading: false });
    }
  },

  addEmployee: async (emp) => {
    try {
      const current = get().employees;
      const updated = [emp, ...current];

      // optimistic update
      set({ employees: updated });

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      set({ error: "Failed to add employee" });
    }
  },

  clearEmployees: async () => {
    try {
      set({ employees: [] });
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      set({ error: "Failed to clear employees" });
    }
  },
}));
