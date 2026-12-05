import { Card, CardContent, CardHeader } from "@/components/card/card";
import { type Narration } from "@/types/narration";
import NarrationContent from "./narration-content";

interface Props {
  narration: Narration;
}

export default function NarrationCard({ narration }: Props) {
  const { imam, book, narrator, content, book_vol_no, book_page_no } = narration;

  return (
    <Card dir="rtl" className="w-full px-0 pt-0 font-bold">
      <CardHeader className="gap-1 overflow-hidden rounded-t-[inherit] p-0 pb-2">
        <p className="bg-background-neutral p-sm text-caption text-text-gray">
          {imam.name} می فرمایند:
        </p>
        <p className="mt-md px-sm text-sm font-bold text-text-neutral">
          {book.name} - جلد {book_vol_no} - صفحه {book_page_no}
        </p>
        <p className="border-b p-sm pb-3 text-sm leading-loose text-text-narrator">{narrator}</p>
      </CardHeader>
      <CardContent>
        <NarrationContent content={content} footnotes={narration.footnotes} />
      </CardContent>
    </Card>
  );
}
