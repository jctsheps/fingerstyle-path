import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SessionView from "../../../components/SessionView";
import { getSession, sessions } from "../../../content/sessions";

export function generateStaticParams() {
  return sessions.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/lesson/[slug]">): Promise<Metadata> {
  const session = getSession((await params).slug);
  return { title: session ? `Week ${session.week}, session ${session.n}: ${session.title}` : "Lesson" };
}

export default async function LessonPage({ params }: PageProps<"/lesson/[slug]">) {
  const session = getSession((await params).slug);
  if (!session) notFound();
  return <SessionView session={session} />;
}
