import { serviceRequests, type InsertServiceRequest } from "@db/schema";
import { getDb } from "./connection";

export async function createServiceRequest(data: InsertServiceRequest) {
  const [result] = await getDb()
    .insert(serviceRequests)
    .values(data)
    .$returningId();

  return result.id;
}
