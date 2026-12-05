import { authApi } from "@/lib/api";
import { type HadithOfDay } from "@/types/hadith-of-day";

export async function getHadithOfDay(): Promise<HadithOfDay> {
  const client = await authApi();
  return client.get<HadithOfDay>("/api/hadith-of-day/");
}
