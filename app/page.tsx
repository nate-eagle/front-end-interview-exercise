"use client";

import { useActionState } from "react";
import { searchBooks, type SearchState } from "./actions";

export default function Home() {
  const [result, action, isPending] = useActionState<SearchState | null, FormData>(
    searchBooks,
    null
  );

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Book Search</h1>

      <form action={action} className="flex gap-2 mb-8">
        <input
          name="query"
          type="text"
          placeholder="Search for books..."
          className="flex-1 border border-gray-300 rounded px-3 py-2"
        />
        <button
          type="submit"
          disabled={isPending}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {isPending ? "Searching…" : "Search"}
        </button>
      </form>

      {result?.error && (
        <p className="text-red-600 mb-4">{result.error}</p>
      )}

      {result && !result.error && (
        <>
          <p className="text-gray-500 mb-4">
            {result.numFound.toLocaleString()} results for &ldquo;{result.query}&rdquo;
          </p>
          <ul className="space-y-4">
            {result.books.map((book) => (
              <li key={book.key} className="border border-gray-200 rounded p-4">
                <h2 className="font-semibold">{book.title}</h2>
                {book.author_name && (
                  <p className="text-gray-600 text-sm">{book.author_name.join(", ")}</p>
                )}
                {book.first_publish_year && (
                  <p className="text-gray-400 text-sm">{book.first_publish_year}</p>
                )}
              </li>
            ))}
          </ul>
          {result.books.length === 0 && (
            <p className="text-gray-500">No books found.</p>
          )}
        </>
      )}
    </main>
  );
}
