/**
 * Formats a phone number into a readable format (XXX) XXX-XXXX
 * @param phoneNumber - The phone number as string, number, null, or undefined
 * @returns Formatted phone number string or empty string
 */
export const formatPhoneNumber = (
  phoneNumber: string | number | null | undefined
): string => {
  if (!phoneNumber) return "";

  const phoneStr = String(phoneNumber);
  const cleaned = phoneStr.replace(/\D/g, "");

  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }

  return phoneStr;
};
