// components/NoteList/NoteList.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNote } from "@/lib/api/clientApi";
import type { Note } from "@/types/note";
import css from "./NoteList.module.css";

interface NoteListProps {
  notes: Note[];
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function NoteList({ notes }: NoteListProps) {
  const queryClient = useQueryClient();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  const handleDelete = (id: string) => {
    setOpenMenuId(null);
    mutation.mutate(id);
  };

  // close the "..." menu on any click and on Escape
  useEffect(() => {
    if (!openMenuId) return;
    const close = () => setOpenMenuId(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenuId]);

  return (
    <ul className={css.list}>
      {notes.map((note) => (
        <li key={note.id} className={css.listItem}>
          <div className={css.header}>
            <h2 className={css.title}>
              {/* the link is stretched over the whole card via ::after */}
              <Link href={`/notes/${note.id}`} className={css.cardLink}>
                {note.title}
              </Link>
            </h2>

            <div className={css.menuWrap}>
              <button
                type="button"
                className={css.moreButton}
                aria-label="Note actions"
                aria-haspopup="menu"
                aria-expanded={openMenuId === note.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenuId((id) => (id === note.id ? null : note.id));
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="5" cy="12" r="1.6" />
                  <circle cx="12" cy="12" r="1.6" />
                  <circle cx="19" cy="12" r="1.6" />
                </svg>
              </button>

              {openMenuId === note.id && (
                <div className={css.menu} role="menu">
                  <Link
                    href={`/notes/${note.id}`}
                    className={css.menuItem}
                    role="menuitem"
                  >
                    Open
                  </Link>
                  <button
                    type="button"
                    className={`${css.menuItem} ${css.menuItemDanger}`}
                    role="menuitem"
                    onClick={() => handleDelete(note.id)}
                    disabled={mutation.isPending}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className={css.content}>{note.content}</p>

          <div className={css.footer}>
            <span className={css.tag}>{note.tag}</span>
            <span className={css.date}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
              </svg>
              {formatDate(note.createdAt)}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
