# Puzzlethon

# Table of Contents

1. [Hunt Guide](#hunt-guide)
    1. [Creating the hunt](#creating-the-hunt)
        1. [Copying this repository](#copying-this-repository)
        3. [Adding puzzles](#adding-puzzles)
        4. [Hunt structure](#hunt-structure)
        5. [Final Checks](#final-checks)
    2. [Administering the hunt](#administering-the-hunt)
        1. [Navigation](#navigation)
        2. [Hinting and Errata](#hinting-and-errata)
        3. [Team management](#team-management)

# Hunt Guide
## Creating the hunt
### Copying this repository
I recommend duplicating this repository for each hunt. 

1. Create a bare clone of this repostiory.
    ```
    git clone --bare https://github.com/qiaochloe/bph-site.git
    ```
2. Create a new repository on GitHub. You will get an URL for this repository.
3. Mirror-push to the new repository.
    ```
    cd bph-site.git
    git push --mirror https://github.com/Brown-Puzzle-Club/NEW_REPOSITORY.git
    ```
4. Remove the temporary repository.
    ```
    cd ..
    rm -rf bph-site.git
    ```
5. Clone the new repository to your local machine.
    ```
    git clone https://github.com/Brown-Puzzle-Club/NEW_REPOSITORY.git
    ```

6. Add the original repository as a remote branch `public`.
    ```
    git remote add public https://github.com/qiaochloe/bph-site.git
    ```

7. To get changes from the original repository, run
    ```
    git fetch public
    ```

8. To merge changes from the original repository, run
    ```
    git merge public/main
    ```

There is more information on the [GitHub docs](https://docs.github.com/en/repositories/creating-and-managing-repositories/duplicating-a-repository).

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

3. There are several steps to creating a puzzle page with varying levels of customizability.
    1. After adding the puzzle to the puzzle table, you can automatically access the default look of the puzzle. This is useful for checking that the database is working correctly.
    
        Eg. `https://localhost:3000/puzzle/sudoku51`

    2. To customize the puzzle page, create a folder in `src/app/(hunt)/puzzle/`. The folder must be named after the puzzle slug. Copy the contents of the `src/app/(hunt)/puzzle/example` folder. **Hard-code the puzzle id, the puzzle body, the solution body, and the copy text inside of data.tsx.** If you do not want to include a copy button, set `copyText = null`. The puzzle page, hint page, solution page, and copy button for this particular puzzle will be automatically updated. You can view the pages at:

        1. Puzzle: `https://localhost:3000/puzzle/sudoku51/`
        2. Solution: `https://localhost:3000/puzzle/sudoku51/solution`
        3. Hint: `https://localhost:3000/puzzle/sudoku51/hint`

    3. To completely customize the puzzle page, throw out the default components and edit `page.tsx` directly.

### Hunt Structure
All of the customizable features of the hunt structure is in `hunt.config.ts`. To change how puzzles are unlocked, edit `getNextPuzzleMap` in `hunt.config.ts`. To change how many hints a team gets, edit `getTotalHints`.

### Final Checks
Make sure that `hint.config.ts` is correct. 

Before registration starts,
1. Set `REGISTRATION_START_TIME` and `REGISTRATION_END_TIME`
2. Set `HUNT_START_TIME` and `HUNT_END_TIME`

Before the hunt starts,
5. Set `NUMBER_OF_GUESSES_PER_PUZZLE`
6. Set `INITIAL_PUZZLES`, `getNextPuzzleMap`, and `checkFinishHunt`
7. Set `getTotalHints`
3. Remove the dynamic puzzles in `src/app/(hunt)/puzzle/[slug]`
4. Remove the example puzzle in `src/app/(hunt)/puzzle/example`.

## Administering the Hunt
### Navigation
For admins, there is an `admin` section and a `hunt` section with different navbars. You can navigate using the navbar or the command palette (`Cmd-K` or `Ctrl-K`). This works reliably on Chrome, but you might need to refresh on Safari or other browsers. 

### Hinting and Errata
This can be managed in the `admin` section under `admin/hints` and `admin/errata`.

### Team Management
Team password resets can be made in `teams/username`. Please don't change them directly in the Drizzle database. It won't work correctly because passwords need to be hashed.