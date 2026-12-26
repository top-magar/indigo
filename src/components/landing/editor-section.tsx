import { EditorShowcase } from "./editor-showcase";

export function EditorSection() {
  return (
    <section id="editor" className="il-band scroll-mt-20">
      <span className="il-band-line" aria-hidden />
      <span className="il-plus il-plus-tl" aria-hidden />
      <span className="il-plus il-plus-tr" aria-hidden />
      <div className="il-shell il-section">
        <div className="il-editor-band il-reveal">
          <EditorShowcase />
        </div>
      </div>
    </section>
  );
}
