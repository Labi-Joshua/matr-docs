import { AstPreviewCell } from "./AstPreview";
import { assetItems } from "../pages/foundations/assets.data";

// Brand Logos: each logo is drawn at its own size inside a 180×48 cell.
export function AstBrandLogosExample() {
  return (
    <>
      {assetItems("brand-logos").map((item) => (
        <AstPreviewCell key={item.label} item={item} />
      ))}
    </>
  );
}
