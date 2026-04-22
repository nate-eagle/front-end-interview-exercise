# Frontend Interview Exercise

A Next.js + Tailwind app that searches for books using the [Open Library API](https://openlibrary.org/developers/api). The app is functional but minimal — your job is to improve it.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and try searching for some books.

## The exercise

The core search functionality is already wired up via a Next.js server action (`app/actions.ts`). The UI works but is intentionally bare-bones. We'd like to see you improve it.

Some things you might consider (in no particular order):

- **Book covers** — the API returns a `cover_i` field. Covers can be loaded from:
  `https://covers.openlibrary.org/b/id/{cover_i}-M.jpg`
  (Next.js `<Image>` is already configured to allow this domain.)
- **Loading state** — the `isPending` flag from `useActionState` is available but barely used
- **Empty and error states** — what should the UI show before a search, when there are no results, or when something goes wrong?
- **Result layout** — a flat list works, but there may be better ways to present the data
- **Search UX** — are there improvements to the search interaction you'd make?

Feel free to restructure files, add components, or change anything you like. There are no wrong answers — we're interested in your instincts and how you think through tradeoffs.

## API reference

The `Book` type (from `app/actions.ts`) has the following fields:

| Field | Type | Notes |
|---|---|---|
| `key` | `string` | Unique identifier, e.g. `/works/OL12345W` |
| `title` | `string` | Book title |
| `author_name` | `string[]` | List of author names |
| `first_publish_year` | `number` | Year first published |
| `cover_i` | `number` | Cover image ID (see above) |
| `number_of_pages_median` | `number` | Median page count across editions |
| `subject` | `string[]` | List of subjects/genres |
