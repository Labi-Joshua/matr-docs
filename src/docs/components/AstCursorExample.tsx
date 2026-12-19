import { AstPreviewCell } from "./AstPreview";
import { assetItems } from "../pages/foundations/assets.data";

// Cursor: arrow, pointer, grab and text cursors.
export function AstCursorExample() {
  return (
    <>
      {assetItems("cursor").map((item) => (
        <AstPreviewCell key={item.label} item={item} />
      ))}
    </>
  );
}
