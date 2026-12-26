import { LandingBand } from "./band";
import { EditorStudio } from "./previews";

export function EditorSection() {
  return (
    <LandingBand id="editor">
      <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="il-reveal">
          <p className="il-kicker">01 / Editor</p>
          <h2 className="il-heading mt-4">Design the shop your customers will browse.</h2>
          <p className="il-copy mt-4">
            Move a hero, drop in a product grid, and preview phone or desktop before anyone else sees the page. This is a shop tool, not a coding surface.
          </p>
          <ul className="mt-6 flex flex-col gap-2 text-sm text-[var(--il-body)]">
            <li>Start from a layout, then make it yours.</li>
            <li>Keep header, footer, and pages consistent.</li>
            <li>Publish when the storefront looks right.</li>
          </ul>
        </div>
        <div className="il-reveal">
          <EditorStudio />
        </div>
      </div>
    </LandingBand>
  );
}
