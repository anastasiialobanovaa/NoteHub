import type { Metadata } from "next";
import NoteForm from "@/components/NoteForm/NoteForm";
import css from "./CreateNote.module.css";

export const metadata: Metadata = {
  title: "Create note | NoteHub",
  description: "Create a new note in NoteHub — add a title, content and tag.",
  openGraph: {
    title: "Create note | NoteHub",
    description: "Create a new note in NoteHub — add a title, content and tag.",
    url: "https://08-zustand-ochre-three.vercel.app/notes/action/create",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "NoteHub",
      },
    ],
  },
};

const CreateNote = () => {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <div className={css.card}>
          <h1 className={css.title}>New note</h1>
          <p className={css.subtitle}>Capture a thought, task or reminder.</p>
          <NoteForm />
        </div>
      </div>
    </main>
  );
};

export default CreateNote;
