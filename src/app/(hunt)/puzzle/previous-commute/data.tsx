import type { JSX } from "react";
/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "previous-commute";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mx-auto mb-6 max-w-4xl text-center">
        <i>
          These schools have changed a lot since 2020. How did students get to
          school before then?
        </i>
      </div>

      <div className="mx-auto mb-6 max-w-4xl text-center">
        <a href="https://www.google.com/maps/dir/3+Ann+St,+Montgomery,+AL+36107/Percy+Julian+High+School,+225+Ann+St,+Montgomery,+AL+36107/@32.3794876,-86.2752307,17z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x888e81f27612ec03:0x199571a5a1dd9ca4!2m2!1d-86.2730779!2d32.380462!1m5!1m1!1s0x888e81ee65370bd1:0x479855ad9099268c!2m2!1d-86.2720375!2d32.3785912!3e0?entry=ttu&g_ep=EgoyMDI0MTExOS4yIKXMDSoASAFQAw%3D%3D">
          <u>Link 1</u>
        </a>
        .
      </div>

      <div className="mx-auto mb-6 max-w-4xl text-center">
        <a href="https://www.google.com/maps/dir/15+Blatchley+Ave,+New+Haven,+CT+06513/Family+Academy+of+Multilingual+Exploration,+Blatchley+Avenue,+New+Haven,+CT/@41.3062331,-72.9041255,16z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x89e7d77fdf1e329f:0xa6a647fc060f818f!2m2!1d-72.898566!2d41.3031345!1m5!1m1!1s0x89e7d9d62468d879:0x75333d9d060e6aca!2m2!1d-72.8991214!2d41.3091626!3e0?entry=ttu&g_ep=EgoyMDI0MTExOS4yIKXMDSoASAFQAw%3D%3D">
          <u>Link 2</u>
        </a>
        .
      </div>

      <div className="mx-auto mb-6 max-w-4xl text-center">
        <a href="https://www.google.com/maps/dir/11+Leland+St,+Framingham,+MA+01702/Harmony+Grove+Elementary,+Leland+Street,+Framingham,+MA/@42.2706748,-71.4075897,16z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x89e3883d5ef9e4ad:0x2e0f85b31d386e12!2m2!1d-71.4065645!2d42.269533!1m5!1m1!1s0x89e389d45388d2f5:0x11dbe06c5d41a68c!2m2!1d-71.3983151!2d42.2709796!3e0?entry=ttu&g_ep=EgoyMDI0MTExOS4yIKXMDSoASAFQAw%3D%3D">
          <u>Link 3</u>
        </a>
        .
      </div>

      <div className="mx-auto mb-6 max-w-4xl text-center">
        <a href="https://www.google.com/maps/dir/7+King+Street,+Alexandria,+VA/Alexandria+City+High+School,+King+Street,+Alexandria,+VA/@38.8133791,-77.0830814,14z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x89b7b0f60121e503:0x39c6f68e5019dc94!2m2!1d-77.0398684!2d38.8042885!1m5!1m1!1s0x89b7b16bf0aeee9b:0x3a3a4904a5c9502b!2m2!1d-77.0850952!2d38.8241589!3e0?entry=ttu&g_ep=EgoyMDI0MTExOS4yIKXMDSoASAFQAw%3D%3D">
          <u>Link 4</u>
        </a>
        .
      </div>

      <div className="mx-auto mb-6 max-w-4xl text-center">
        <a href="https://www.google.com/maps/dir/9+Duke+Street,+Alexandria,+VA/Carter+G.+Woodson+High+School,+9525+Main+St,+Fairfax,+VA+22031/@38.8168501,-77.2419324,12z/data=!4m19!4m18!1m10!1m1!1s0x89b7b058db10c193:0x9c02cab1ec1f7120!2m2!1d-77.0404929!2d38.8020582!3m4!1m2!1d-77.1497115!2d38.8196087!3s0x89b7b3009a57636b:0x346bc9566ff1a26!1m5!1m1!1s0x89b64c2f0d94dee9:0x8244404f80333ba4!2m2!1d-77.2761375!2d38.8406522!3e0?entry=ttu&g_ep=EgoyMDI0MTExOS4yIKXMDSoASAFQAw%3D%3D">
          <u>Link 5</u>
        </a>
        .
      </div>

      <div className="mx-auto mb-6 max-w-4xl text-center">
        <a href="https://www.google.com/maps/dir/16+University+Ave+NE,+Minneapolis,+MN/Las+Estrellas+Dual+Language+School,+University+Avenue+Northeast,+Minneapolis,+MN/@44.9933887,-93.2719321,14.74z/data=!4m14!4m13!1m5!1m1!1s0x52b32d792b8901ed:0x2a8bd1c86949dcc9!2m2!1d-93.2569502!2d44.9884218!1m5!1m1!1s0x52b32d8daba76db3:0x33018f5359c5eef8!2m2!1d-93.2619481!2d44.9994649!3e0?entry=ttu&g_ep=EgoyMDI0MTExOS4yIKXMDSoASAFQAw%3D%3D">
          <u>Link 6</u>
        </a>
        .
      </div>
    </div>
  );
}

/**
 * The `SolutionBody` renders in the solution page.
 * If there are no solutions available, return null.
 */
export function SolutionBody(): JSX.Element | null {
  return (
    <div className="text-center hover:underline">
      <a href="https://docs.google.com/document/d/1PhUGXcpOX1GKu7sJTuiwkgysO4GHxeJ7RrKetsMabj8/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = null;
