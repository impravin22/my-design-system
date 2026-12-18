import type { ComponentDoc } from "../lib/component-doc";

export const imageFrameApi = {
  name: "ImageFrame",
  slug: "image-frame",
  description: "A picture held to a shape, so the page does not jump while it loads. With a caption it is a figure. Other props go to the img, so set width, height and loading there.",
  props: [
    { name: "src", type: "string", required: true, description: "Address of the picture." },
    { name: "alt", type: "string", required: true, description: 'What the picture shows. Use "" when the words beside it already say so.' },
    { name: "ratio", type: '"square" | "portrait" | "landscape" | "wide"', defaultValue: '"landscape"', description: "The shape: 1 by 1, 4 by 5, 3 by 2 or 16 by 9. The picture is cropped to fill it." },
    { name: "caption", type: "ReactNode", description: "A line under the picture." },
    { name: "imageClassName", type: "string", description: "Classes for the picture itself. className goes to the frame, such as a width." },
  ],
} as const satisfies ComponentDoc;
