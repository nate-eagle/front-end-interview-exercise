"use server";

export type Book = {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  number_of_pages_median?: number;
  subject?: string[];
};

export type SearchState = {
  books: Book[];
  numFound: number;
  query: string;
  error?: string;
};

export async function searchBooks(
  _prevState: SearchState | null,
  formData: FormData
): Promise<SearchState> {
  const query = (formData.get("query") as string)?.trim();

  if (!query) {
    return { books: [], numFound: 0, query: "" };
  }

  try {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20&fields=key,title,author_name,first_publish_year,cover_i,number_of_pages_median,subject`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    return {
      books: data.docs ?? [],
      numFound: data.numFound ?? 0,
      query,
    };
  } catch (err) {
    return {
      books: [],
      numFound: 0,
      query,
      error: err instanceof Error ? err.message : "Something went wrong",
    };
  }
}
