"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface Tag {
  id: number | string;
  name: string;
}

interface TagSearchProps {
  onSearch?: (query: string) => void;
}

export default function TagSearch({ onSearch }: TagSearchProps) {
  const [tags, setTags] = useState<Tag[]>([]);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/subject/", { signal: controller.signal })
      .then((res) => res.json())
      .then((data: Tag[]) => setTags(data))
      .catch(() => {
        // aborted or failed: keep the list empty
      });

    return () => controller.abort();
  }, []);

  const term = query.trim().toLowerCase();
  const suggestions = tags.filter((tag) => tag.name.toLowerCase().includes(term));

  const submit = (value: string) => {
    setOpen(false);
    onSearch?.(value.trim());
  };

  const pick = (tag: Tag) => {
    setQuery(tag.name);
    submit(tag.name);
  };

  return (
    <div dir="rtl" className="relative w-full max-w-md">
      <div className="focus-within:border-primary flex items-center gap-2 rounded-xl border bg-background p-1">
        <Input
          value={query}
          placeholder="ابحث بالوسوم..."
          className="border-0 shadow-none focus-visible:ring-0"
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              submit(query);
            }
          }}
        />
        <Button type="button" onClick={() => submit(query)}>
          <Search />
          بحث
        </Button>
      </div>

      {open && suggestions.length > 0 && (
        <ul
          className="absolute top-full right-0 left-0 z-10 mt-1 max-h-60 overflow-auto rounded-xl border bg-popover shadow-md"
          onMouseDown={(e) => e.preventDefault()}
        >
          {suggestions.map((tag) => (
            <li key={tag.id}>
              <button
                type="button"
                className="w-full px-4 py-3 text-start text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                onClick={() => pick(tag)}
              >
                {tag.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
