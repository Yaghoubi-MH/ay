"use client";

import { clearFlash } from "@/lib/flash";
import { showToast } from "@/lib/toaster";
import { type Flash } from "@/types/flash";
import { useEffect, useRef } from "react";

interface Props {
  flash: Flash;
}

export default function FlashToast({ flash }: Props) {
  const shown = useRef(false);
  useEffect(() => {
    if (!flash || shown.current) {
      return;
    }
    shown.current = true;

    showToast[flash.type](flash.message);
    clearFlash();
  }, [flash]);

  return null;
}
