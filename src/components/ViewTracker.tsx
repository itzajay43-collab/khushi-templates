"use client";

import { useEffect } from "react";

export default function ViewTracker({ id }: { id: number }) {
  useEffect(() => {
    fetch(`/api/templates/${id}?action=view`, { method: "PATCH" }).catch(() => {});
  }, [id]);
  return null;
}
