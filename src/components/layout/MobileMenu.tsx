import { useCallback, useState } from "react";
import { css, cx } from "@styled-system/css";
import ContactDetails from "@/components/contact/ContactDetails";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import Wordmark from "@/components/ui/Wordmark";
import type { NavValue } from "@/config/navigation";
import { useModalBehavior } from "@/hooks/useModalBehavior";
import NavSegments from "./NavSegments";

type MobileMenuProps = {
  active: NavValue | null;
  onSelect: (value: NavValue) => void;
};

const iconButton = css({
  background: "none",
  border: "none",
  cursor: "pointer",
  padding: "8px",
});

const MobileMenu = ({ active, onSelect }: MobileMenuProps) => {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useModalBehavior(open, close);

  const select = (value: NavValue) => {
    close();
    onSelect(value);
  };

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={iconButton}
      >
        <MenuIcon />
      </button>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        inert={!open}
        className={css({
          position: "fixed",
          inset: 0,
          height: "100dvh",
          overflowY: "auto",
          backgroundColor: "background.dark",
          zIndex: 200,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: "min(210px, 22dvh)",
          paddingBottom: "48px",
          transition:
            "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.45s",
          _motionReduce: { transition: "none" },
        })}
        style={{
          transform: open ? "translateX(0%)" : "translateX(100%)",
          visibility: open ? "visible" : "hidden",
        }}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={close}
          className={cx(
            iconButton,
            css({ position: "absolute", top: "18px", right: "24px" }),
          )}
        >
          <CloseIcon />
        </button>
        <NavSegments
          active={active}
          onSelect={select}
          orientation="vertical"
          size="xl"
        />
        <div
          className={css({
            marginTop: "auto",
            paddingTop: "64px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          })}
        >
          <Wordmark as="p" />
          <ContactDetails
            className={css({
              alignSelf: "start",
              fontSize: "md",
              lineHeight: "41px",
              marginTop: "56px",
            })}
          />
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
