import { AstPreviewCell } from "./AstPreview";
import { assetItems } from "../pages/foundations/assets.data";

// Country Flags: 48×48 rectangular flags.
export function AstFlagsExample() {
  return (
    <>
      {assetItems("country-flags").map((item) => (
        <AstPreviewCell key={item.label} item={item} />
      ))}
    </>
  );
}
