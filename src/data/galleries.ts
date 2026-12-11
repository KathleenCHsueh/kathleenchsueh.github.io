const independentWorksPath = "/independent-works";
const veggieEscapePath = "/veggie-escape";

const independentWork = (file: string) => `${independentWorksPath}/${file}`;
const veggieEscape = (file: string) => `${veggieEscapePath}/${file}`;

export const woolGallery = [
  "image1.png",
  "image2.png",
  "image3.png",
  "image4.png",
  "image5.png",
  "image6.png",
  "image7.png",
  "image8.png",
].map(independentWork);

export const designGallery = [
  "image9.png",
  "image10.png",
  "image11.png",
  "image12.png",
  "image13.png",
].map(independentWork);

export const veggieEscapeMedia = {
  hero: veggieEscape("image1.png"),
  horizontal: veggieEscape("horizontal.png"),
  trailer: veggieEscape("trailer.m4v"),
  storyboards: [veggieEscape("image8.png"), veggieEscape("image9.png")],
};
