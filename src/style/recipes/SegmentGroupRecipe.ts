import { segmentGroupAnatomy } from "@ark-ui/react/anatomy";
import { defineSlotRecipe } from "@pandacss/dev";

export const segmentGroupRecipe = defineSlotRecipe({
  className: "segmentGroup",
  description: "Recipe for the Segment Group component",
  slots: segmentGroupAnatomy.keys(),
  staticCss: ["*"],
  base: {
    root: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "4em",
      "&[data-orientation=vertical]": {
        flexDirection: "column",
        gap: "40px",
      },
    },
    indicator: {},
    item: {
      fontFamily: "body",
      color: "primary.text",
      cursor: "pointer",
      _checked: {
        color: "accent.text",
      },
      _hover: {
        color: "accent.text",
      },
    },
    itemText: {},
    itemControl: {},
  },
  variants: {
    size: {
      xl: {
        item: {
          fontSize: "lllg",
        },
      },
      lg: {
        item: {
          fontSize: "lg",
        },
      },
      md: {
        item: {
          fontSize: "xmd",
        },
      },
    },
  },
});
