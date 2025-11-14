import { Advocate } from "@/app/types/advocate";

/**
 * Custom global filter function for advocate search
 * Searches across multiple fields including name, city, degree, experience, and specialties
 */
export const globalAdvocateFilter = (
  row: { original: Advocate },
  _columnId: string,
  filterValue: string
): boolean => {
  const advocate = row.original;
  const term = filterValue.toLowerCase().trim();

  if (!term) return true;

  const searchableFields = [
    advocate.firstName.toLowerCase(),
    advocate.lastName.toLowerCase(),
    advocate.city.toLowerCase(),
    advocate.degree.toLowerCase(),
    advocate.yearsOfExperience.toString(),
    ...advocate.specialties.map((s) => s.toLowerCase()),
  ];

  return searchableFields.some((field) => field.includes(term));
};
