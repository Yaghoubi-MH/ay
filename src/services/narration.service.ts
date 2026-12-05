import { authApi } from "@/lib/api";
import { type NarrationListResponse } from "@/types/narration";

export async function getNarrations(page: number, tag?: string): Promise<NarrationListResponse> {
  const client = await authApi();
  const params = new URLSearchParams({ page: String(page) });

  if (tag) {
    params.set("subjects_search", tag);
  }

  return client.get<NarrationListResponse>(`/api/narration2/?${params.toString()}`);
}
