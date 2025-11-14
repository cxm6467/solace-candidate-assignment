import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AdvocateFormData } from "@/components/AddAdvocateModal";
import { Advocate } from "@/app/types/advocate";

interface CreateAdvocateResponse {
  data: Advocate;
}

/**
 * Creates a new advocate via the API
 * @param data - The advocate form data to submit
 * @returns The created advocate
 * @throws Error if the API request fails
 */
const createAdvocate = async (data: AdvocateFormData): Promise<Advocate> => {
  const response = await fetch("/api/advocates", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to create advocate");
  }

  const json: CreateAdvocateResponse = await response.json();
  return json.data;
};

/**
 * Hook for creating a new advocate with automatic cache invalidation
 * @returns TanStack Query mutation object for creating advocates
 */
export const useCreateAdvocate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAdvocate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["advocates"] });
    },
  });
};
