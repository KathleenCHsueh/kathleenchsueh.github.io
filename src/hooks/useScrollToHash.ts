import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToElement } from "@/lib/scroll";

export const useScrollToHash = (id: string) => {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash !== `#${id}`) return;
    const timeout = setTimeout(() => scrollToElement(id), 0);
    return () => clearTimeout(timeout);
  }, [hash, key, id]);
};
