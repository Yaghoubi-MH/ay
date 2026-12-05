export interface Imam {
  id: number;
  name: string;
}

export interface Book {
  id: number;
  name: string;
}

export interface Footnote {
  id: number;
  expression: string;
  explanation: string;
}

export interface Narration {
  id: number;
  imam: Imam;
  book: Book;
  is_bookmarked: boolean;
  status: string | null;
  receiver_narration: string | null;
  footnotes: Footnote[];
  bookmarks: [];
  name: string;
  narrator: string;
  content: string;
  book_vol_no: number;
  book_page_no: number;
  book_narraion_no: number;
}

export interface NarrationListResponse {
  page: string;
  last: number;
  number_of_records: number;
  results: Narration[];
}
