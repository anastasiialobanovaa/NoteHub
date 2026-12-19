// app/notes/[id]/NoteDetails.client.tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import css from "./NoteDetails.module.css";
import { fetchNoteById } from "@/lib/api/clientApi";
import NoteView from "@/components/NoteView/NoteView";

const NoteDetailsClient = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  return (
    <main className={css.main}>
      <div className={css.container}>
        <Link href="/notes/filter/all" className={css.back}>
          ← All notes
        </Link>
        <div className={css.card}>
          {isLoading && <p className={css.status}>Loading, please wait...</p>}
          {!isLoading && (isError || !note) && (
            <p className={css.status}>Something went wrong.</p>
          )}
          {note && (
            <NoteView
              note={note}
              onDeleted={() => router.push("/notes/filter/all")}
            />
          )}
        </div>
      </div>
    </main>
  );
};

export default NoteDetailsClient;
