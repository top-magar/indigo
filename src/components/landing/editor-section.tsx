import { LandingBand } from "./band";
import { EditorStudio } from "./previews";

export function EditorSection() {
  return (
    <LandingBand id="editor">
      <div className="il-reveal max-w-2xl">
        <p className="il-kicker">01 / Editor</p>
        <h2 className="il-heading mt-4">Design the shop your customers will browse.</h2>
        <p className="il-copy mt-4">
          Switch sections, try Ivory, Indigo, or Night, and preview phone or desktop before anyone else sees the page. This is a shop tool, not a coding surface.
        </p>
      </div>
      <div className="il-reveal mt-10">
        <EditorStudio />
      </div>
    </LandingBand>
  );
}
