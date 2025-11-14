import { useQuery } from "@tanstack/react-query";
import { Advocate } from "@/app/types/advocate";

interface AdvocatesResponse {
  data: Advocate[];
}

const fetchAdvocates = async (): Promise<Advocate[]> => {
  const response = await fetch("/api/advocates");

  if (!response.ok) {
    throw new Error("Failed to fetch advocates");
  }

  const json: AdvocatesResponse = await response.json();
  return json.data;
};

export const useAdvocates = () => {
  return useQuery({
    queryKey: ["advocates"],
    queryFn: fetchAdvocates,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};
