import { Fragment } from "react";

export function EdxBioLink() {
  return <a className="reading-link" href="https://www.edx.org/bio/abhyudai-singh-chauhan">edX</a>;
}

export function TextWithEdxBioLink({ text }: { text: string }) {
  return text.split(/(\bedX\b)/).map((part, index) => (
    <Fragment key={index}>{part === "edX" ? <EdxBioLink /> : part}</Fragment>
  ));
}
