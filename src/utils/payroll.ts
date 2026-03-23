export const calculateTax = (salary: number) => salary * 0.1;

export const calculateNetSalary = (salary: number) => {
  return salary - calculateTax(salary);
};
