import { SegmentGroup } from "@ark-ui/react";
import { segmentGroup } from "@styled-system/recipes";
import { navItems, type NavValue } from "@/config/navigation";

type NavSegmentsProps = {
  active: NavValue | null;
  onSelect: (value: NavValue) => void;
  orientation: "horizontal" | "vertical";
  size: "md" | "lg" | "xl";
};

const NavSegments = ({
  active,
  onSelect,
  orientation,
  size,
}: NavSegmentsProps) => {
  const classes = segmentGroup({ size });

  return (
    <nav>
      <SegmentGroup.Root
        className={classes.root}
        orientation={orientation}
        value={active}
        onValueChange={({ value }) => value && onSelect(value as NavValue)}
      >
        <SegmentGroup.Indicator className={classes.indicator} />
        {navItems.map(({ label, value }) => (
          <SegmentGroup.Item
            key={value}
            className={classes.item}
            value={value}
            onClick={() => value === active && onSelect(value)}
          >
            <SegmentGroup.ItemText className={classes.itemText}>
              {label}
            </SegmentGroup.ItemText>
            <SegmentGroup.ItemControl className={classes.itemControl} />
            <SegmentGroup.ItemHiddenInput />
          </SegmentGroup.Item>
        ))}
      </SegmentGroup.Root>
    </nav>
  );
};

export default NavSegments;
