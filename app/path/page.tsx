import type { Metadata } from "next";
import PathView from "../../components/PathView";

export const metadata: Metadata = { title: "Path" };

export default function PathPage() {
  return <PathView />;
}
