import { AstPreviewCell } from "./AstPreview";
import { assetItems } from "../pages/foundations/assets.data";

// Logo Icons Companies: 48×48 app icons.
export function AstCompanyIconsExample() {
  return (
    <>
      {assetItems("logo-icons-companies").map((item) => (
        <AstPreviewCell key={item.label} item={item} />
      ))}
    </>
  );
}
