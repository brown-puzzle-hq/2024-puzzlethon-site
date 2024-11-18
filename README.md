# Puzzlethon
## General
### Navigation
For admins, there is an `admin` section and a `hunt` section with different navbars. You can navigate using the navbar or the command palette (`Cmd-K` or `Ctrl-K`). 

## Tech Team
### Adding puzzles
1. Get the puzzle name, the slug, and the answer. This is up to the puzzle-writer. The slug must be unique.

    ```
    Puzzle name: "Sudoku #51"
    Slug: "sudoku51"
    Answer: "IMMEDIATE"
    ```

2. Update the puzzle table on Drizzle.
    
    To get to Drizzle, run `pnpm run db:push` and
    go to `https://local.drizzle.studio/`. The `name` column is the name, the `id` column is the slug, and the `answer` column is the answer.

    ```
    {
        id: "sudoku51",
        name: "Sudoku #51",
        answer: "IMMEDIATE"
    }
    ```

3. There are several ways to create the puzzle page.
    1. After adding the puzzle to the puzzle table, you can automatically access the default page.
    
        Eg. `https://puzzlethon.brownpuzzle.club/puzzle/sudoku51`

    2. To customize the puzzle page, create a folder in `src/app/(hunt)/puzzle/`. The folder must be named after the puzzle slug. Create a file called `page.tsx` in the folder.

        ```
        .
        ├── [slug]
        │   └── page.tsx
        ├── actions.tsx
        ├── components
        │   ├── DefaultPuzzlePage.tsx
        │   ├── ErratumDialog.tsx
        │   ├── GuessForm.tsx
        │   ├── HintForm.tsx
        │   ├── PreviousGuessTable.tsx
        │   └── PreviousHintTable.tsx
        ├── page.tsx
        └── sudoku51
            └── page.tsx
        ```

        Inside of `page.tsx`, put this:

        ```jsx
        import DefaultPuzzlePage from "../components/DefaultPuzzlePage";

        export function PuzzleBody() {
        return <p>This is a custom page.</p>;
        }

        export default async function Home() {
        let slug = "sudoku51"
        return <DefaultPuzzlePage puzzleId={slug} puzzleBody={PuzzleBody()} />;
        }
        ```

        You can edit the `PuzzleBody` to flavor text, images, interactive components, etc.

    3. To completely customize the puzzle page, throw out `DefaultPuzzlePage` and put all of the implementation in `page.tsx`.

## Changing the puzzle unlock structure
Edit `getNextPuzzleMap` in `hunt.config.js`. It is very important that this happens before the hunt starts.