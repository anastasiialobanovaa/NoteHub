// components/NoteView/NoteView.tsx
"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNote } from "@/lib/api/clientApi";
import type { Note } from "@/types/note";
import NoteForm from "@/components/NoteForm/NoteForm";
import css from "./NoteView.module.css";

interface NoteViewProps {
  note: Note;
  /** Called after the note is deleted (close the modal / go back to the list) */
  onDeleted: () => void;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function NoteView({ note, onDeleted }: NoteViewProps) {
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      queryClient.removeQueries({ queryKey: ["note", note.id] });
      onDeleted();
    },
  });

  if (isEditing) {
    return (
      <div>
        <h2 className={css.formTitle}>Edit note</h2>
        <p className={css.formSubtitle}>
          Update the details and save your changes.
        </p>
        <NoteForm
          note={note}
          onCancel={() => setIsEditing(false)}
          onSuccess={() => setIsEditing(false)}
        />
      </div>
    );
  }

  const wasUpdated = note.updatedAt && note.updatedAt !== note.createdAt;

  return (
    <article className={css.note}>
      <span className={css.tag}>{note.tag}</span>
      <h2 className={css.title}>{note.title}</h2>
      <p className={css.date}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
        {formatDate(note.createdAt)}
        {wasUpdated && (
          <span className={css.updated}>
            · edited {formatDate(note.updatedAt)}
          </span>
        )}
      </p>

      {note.content && <p className={css.content}>{note.content}</p>}

      {deleteMutation.isError && (
        <p className={css.error}>Could not delete the note. Please try again.</p>
      )}

      <div className={css.actions}>
        <button
          type="button"
          className={css.deleteButton}
          onClick={() => deleteMutation.mutate(note.id)}
          disabled={deleteMutation.isPending}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 6h18" />
            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
            <path d="M19 6l-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6" />
            <path d="M10 11v6M14 11v6" />
          </svg>
          {deleteMutation.isPending ? "Deleting..." : "Delete"}
        </button>
        <button
          type="button"
          className={css.editButton}
          onClick={() => setIsEditing(true)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
          Edit
        </button>
      </div>
    </article>
  );
}
