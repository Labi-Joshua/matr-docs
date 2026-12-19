import { AstPreviewCell } from "./AstPreview";
import { assetItems } from "../pages/foundations/assets.data";

// Star Rating: the yellow and primary stars.
export function AstStarRatingExample() {
  return (
    <>
      {assetItems("star-rating").map((item) => (
        <AstPreviewCell key={item.label} item={item} />
      ))}
    </>
  );
}
