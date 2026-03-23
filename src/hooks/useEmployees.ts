import { useEmployeeStore } from "../store/useEmployeeStore";
import { useEffect, useMemo, useState, useCallback } from "react";

const PAGE_SIZE = 10;

export const useEmployees = () => {
  const { employees, loadEmployees, isLoading, error } = useEmployeeStore();

  const [page, setPage] = useState(1);

  // Load once
  useEffect(() => {
    loadEmployees();
  }, []);

  // Memoized paginated data
  const data = useMemo(() => {
    return employees.slice(0, page * PAGE_SIZE);
  }, [employees, page]);

  // Check if more data exists
  const hasMore = data.length < employees.length;

  // Load more safely
  const loadMore = useCallback(() => {
    if (!hasMore || isLoading) return;
    setPage((prev) => prev + 1);
  }, [hasMore, isLoading]);

  // Reset pagination (useful after adding employee)
  const reset = useCallback(() => {
    setPage(1);
  }, []);

  return {
    data,
    isLoading,
    error,
    loadMore,
    hasMore,
    reset,
  };
};
