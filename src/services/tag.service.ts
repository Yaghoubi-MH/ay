import { api } from "@/lib/api";

interface SubjectListResponse {
  subjects: string[];
}

export async function getTags(): Promise<string[]> {
  const data = await api.get<SubjectListResponse>("/api/subject/");
  const tags = data.subjects.map((tag) => tag.trim()).filter(Boolean);
  return [...new Set(tags)];
}
