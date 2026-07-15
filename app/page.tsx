import type { Metadata } from "next";
import { DemoApp } from "./DemoApp";

export const metadata: Metadata = {
  title: "Synop — Find it. Track it. Bring it back.",
  description:
    "Try Synop, a private personal inventory app for organizing belongings, tracking loans, and bringing everything home.",
};

export default function Home() {
  return <DemoApp />;
}
