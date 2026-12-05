import NarrationCard from "@/components/narration/narration-card";
import NarrationPagination from "@/components/narration/narration-pagination";
import Search from "@/components/search/search";
import { getNarrations } from "@/services/narration.service";
import { getTags } from "@/services/tag.service";
import { Suspense } from "react";

interface Props {
  searchParams: Promise<{ page?: string; tag?: string }>;
}

async function NarrationList({ page, tag }: { page: number; tag: string }) {
  const data = await getNarrations(page, tag);

  if (data.results.length === 0) {
    return <p className="text-sm text-text-gray">حدیثی برای این برچسب یافت نشد</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      {data.results.map((narration) => (
        <NarrationCard key={narration.id} narration={narration} />
      ))}
      <NarrationPagination currentPage={page} lastPage={data.last} tag={tag} />
    </div>
  );

  // return <p className="text-sm text-text-gray">خطا در دریافت احادیث</p>;
}

export default async function HomePage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const tag = params.tag?.trim() ?? "";
  const tags = await getTags().catch(() => []);

  return (
    <div className="flex flex-col gap-4 p-4">
      <Suspense fallback={null}>
        <Search tags={tags} />
      </Suspense>
      <NarrationList page={page} tag={tag} />
    </div>
  );
}
