"use client";

import React from "react";
import { useTheme } from "./ThemeProvider";

export default function ThemeGate({
  victorian,
  tsushima,
}: {
  victorian: React.ReactNode;
  tsushima: React.ReactNode;
}) {
  const { theme } = useTheme();
  return <>{theme === "tsushima" ? tsushima : victorian}</>;
}
