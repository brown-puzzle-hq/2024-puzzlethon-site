"use client";
import {
  TOCContext,
  useTOCContextValues,
  TOCSection,
  TableOfContents,
} from "./TableOfContents";

export default function Page() {
  const values = useTOCContextValues();
  return (
    <TOCContext.Provider value={values}>
      <div className="flex h-full w-screen">
        <TableOfContents />
        <div className="flex w-full px-4 md:w-2/3 lg:w-1/2">
          <article className="prose w-full max-w-none">
            <h1>Wrapup</h1>
            <TOCSection sectionId={0} tocTitle="Overview">
              <h2>Overview</h2>
            </TOCSection>
            <TOCSection sectionId={1} tocTitle="Leaderboard">
              <h2>Leaderboard</h2>
            </TOCSection>
            <TOCSection sectionId={2} tocTitle="Stats">
              <h2>Stats</h2>
            </TOCSection>
            <TOCSection sectionId={4} tocTitle="Hunt experience">
              <h2>Hunt experience</h2>
            </TOCSection>
            <TOCSection sectionId={5} tocTitle="Puzzles">
              <h2>Puzzles</h2>
            </TOCSection>
            <TOCSection sectionId={6} tocTitle="Tech">
              <h2>Tech</h2>
            </TOCSection>
            <TOCSection sectionId={7} tocTitle="What's next?">
              <h2>What's next?</h2>
            </TOCSection>
          </article>
        </div>
      </div>
    </TOCContext.Provider>
  );
}
