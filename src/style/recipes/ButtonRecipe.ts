import { defineRecipe } from "@pandacss/dev";

export const buttonRecipe = defineRecipe({
  className: "button",
  description: "Recipe for the Button component",
  base: {
    fontFamily: "body",
    fontSize: "md",
    width: "195px",
    padding: "10px 32px",
    borderRadius: "100px",
    color: "secondary.text",
    backgroundColor: "primary.button",
    border: "none",
    cursor: "pointer",
    transition: "background-color 0.2s ease",
    _hover: { backgroundColor: "accent.button" },
    _active: { backgroundColor: "accent.button" },
    _focusVisible: {
      outline: "2px solid",
      outlineColor: "accent.text",
      outlineOffset: "3px",
    },
  },
});
