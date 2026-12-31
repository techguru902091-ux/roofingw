/**
 * Booking utilities — safe stub.
 *
 * Provides `getServices()` for the homepage. In the full project this would
 * query Supabase for active services, but here it returns the static service
 * list from the data module so the page renders correctly without a database.
 */

import { SERVICES } from "@/data/services";

export type Service = {
  id: string;
  name: string;
  description: string;
  price: string;
  icon: string;
  active: boolean;
};

/**
 * Returns all services. Public pages filter by `active` on the caller side.
 * Returns an empty array if the data module is unavailable.
 */
export async function getServices(): Promise<Service[]> {
  try {
    return SERVICES as unknown as Service[];
  } catch {
    return [];
  }
}

export default getServices;
