import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PieceView from "../../../components/PieceView";
import { exercises } from "../../../content/exercises";

const pieces = exercises.filter((e) => e.kind === "piece");

export function generateStaticParams() {
  return pieces.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/pieces/[id]">): Promise<Metadata> {
  const { id } = await params;
  const piece = pieces.find((p) => p.id === id);
  return { title: piece?.title ?? "Piece" };
}

export default async function PiecePage({ params }: PageProps<"/pieces/[id]">) {
  const { id } = await params;
  const piece = pieces.find((p) => p.id === id);
  if (!piece) notFound();
  return <PieceView ex={piece} />;
}
