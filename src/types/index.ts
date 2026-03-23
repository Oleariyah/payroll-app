export type Employee = {
  id: string;
  name: string;
  salary: number;
  image?: string | null;
};

export type RootStackParamList = {
  Home: undefined;
  AddEmployee: undefined;
  Payslip: { employee: Employee };
};
