import { AstPreviewCell } from "./AstPreview";
import { assetItems } from "../pages/foundations/assets.data";

// File Format Icon: a document icon with a coloured format badge.
export function AstFileFormatExample() {
  return (
    <>
      {assetItems("file-format-icon").map((item) => (
        <AstPreviewCell key={item.label} item={item} />
      ))}
    </>
  );
}
