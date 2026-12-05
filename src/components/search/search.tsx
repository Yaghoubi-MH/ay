"use client";

import Button from "@/components/button/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/combobox/combobox";
import { useRouter, useSearchParams } from "next/navigation";
import { type FormEvent, useMemo, useState } from "react";

const SUGGESTION_LIMIT = 8;

interface Props {
  tags: string[];
}

export default function Search({ tags }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("tag") ?? "");
  const [open, setOpen] = useState(false);
  const suggestions = useMemo(() => {
    const normalized = query.trim();
    if (!normalized) {
      return [];
    }

    const startsWith: string[] = [];
    const includes: string[] = [];

    for (const tag of tags) {
      if (tag.startsWith(normalized)) {
        startsWith.push(tag);
      } else if (tag.includes(normalized)) {
        includes.push(tag);
      }
      if (startsWith.length >= SUGGESTION_LIMIT) {
        break;
      }
    }

    return [...startsWith, ...includes].slice(0, SUGGESTION_LIMIT);
  }, [query, tags]);

  // useEffect(() => {
  //   setQuery(searchParams.get("tag") ?? "");
  // }, [searchParams]);

  function search(tag: string) {
    const nextTag = tag.trim();
    const params = new URLSearchParams(searchParams.toString());

    if (nextTag) {
      params.set("tag", nextTag);
    } else {
      params.delete("tag");
    }

    params.delete("page");
    const queryString = params.toString();
    router.push(queryString ? `/?${queryString}` : "/");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    search(query);
  }

  return (
    <form onSubmit={handleSubmit} dir="rtl" className="flex w-full flex-row items-center gap-2">
      <div className="min-w-0 flex-1">
        <Combobox
          items={suggestions}
          open={open && query.trim().length > 0}
          onOpenChange={setOpen}
          inputValue={query}
          onInputValueChange={setQuery}
          onValueChange={(value) => {
            if (typeof value === "string") {
              setQuery(value);
            }
          }}
        >
          <ComboboxInput
            placeholder="جستجو بر اساس برچسب"
            aria-label="جستجو بر اساس برچسب"
            showTrigger={false}
            className="w-full"
          />
          <ComboboxContent>
            <ComboboxEmpty>برچسبی یافت نشد</ComboboxEmpty>
            <ComboboxList>
              {(tag: string) => (
                <ComboboxItem key={tag} value={tag}>
                  {tag}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
      <Button type="submit" className="shrink-0">
        جستجو
      </Button>
    </form>
  );
}
