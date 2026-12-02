import { ogImage, ogSize } from "./og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Adebayo Obikoya, backend and product engineer";

export default function Image() {
  return ogImage({
    kicker: "Backend Engineer · Product Engineer",
    title: "Adebayo Obikoya",
    line: "I build the systems products run on, and I care whether the product is worth building.",
  });
}
