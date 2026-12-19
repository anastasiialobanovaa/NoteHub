"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNote, updateNote } from "@/lib/api/clientApi";
import type { CreateNotePayload } from "@/lib/api/clientApi";
import type { Note, NoteTag } from "@/types/note";
import { useNoteDraftStore } from "@/lib/store/noteStore";
import css from "./NoteForm.module.css";

const TAGS: NoteTag[] = ["Todo", "Work", "Personal", "Meeting", "Shopping"];
const TITLE_MAX = 50;
const CONTENT_MAX = 500;

interface NoteFormProps {
  /** Pass a note to switch the form into edit mode */
  note?: Note;
  /** Called on Cancel (defaults to router.back()) */
  onCancel?: () => void;
  /** Called after a successful save */
  onSuccess?: (note: Note) => void;
}

export default function NoteForm({ note, onCancel, onSuccess }: NoteFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { draft, setDraft, clearDraft } = useNoteDraftStore();
  const isEdit = Boolean(note);

  // in create mode values live in the draft (zustand + localStorage),
  // in edit mode they live in local state
  const [editValues, setEditValues] = useState<CreateNotePayload>({
    title: note?.title ?? "",
    content: note?.content ?? "",
    tag: note?.tag ?? "Todo",
  });
  const values = isEdit ? editValues : draft;
  const setValues = (next: CreateNotePayload) =>
    isEdit ? setEditValues(next) : setDraft(next);

  const [submitted, setSubmitted] = useState(false);
  const titleError =
    values.title.trim().length === 0
      ? "Title is required."
      : values.title.trim().length < 3
        ? "Title must be at least 3 characters."
        : "";

  const mutation = useMutation({
    mutationFn: (payload: CreateNotePayload) =>
      note ? updateNote(note.id, payload) : createNote(payload),
    onSuccess: (saved) => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      if (note) {
        queryClient.setQueryData(["note", note.id], saved);
      } else {
        clearDraft();
      }
      if (onSuccess) {
        onSuccess(saved);
      } else {
        router.push("/notes/filter/all");
      }
    },
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (titleError) return;
    mutation.mutate({
      title: values.title.trim(),
      content: values.content,
      tag: values.tag,
    });
  };

  const handleCancel = onCancel ?? (() => router.back());

  return (
    <form className={css.form} onSubmit={handleSubmit} noValidate>
      <div className={css.formGroup}>
        <label htmlFor="title" className={css.label}>
          Title
        </label>
        <input
          id="title"
          type="text"
          name="title"
          className={`${css.input} ${submitted && titleError ? css.invalid : ""}`}
          placeholder="Give your note a title"
          value={values.title}
          onChange={handleChange}
          maxLength={TITLE_MAX}
          autoFocus
          aria-invalid={submitted && Boolean(titleError)}
        />
        <div className={css.meta}>
          <span className={css.error}>{submitted ? titleError : ""}</span>
          <span className={css.counter}>
            {values.title.length}/{TITLE_MAX}
          </span>
        </div>
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content" className={css.label}>
          Content
        </label>
        <textarea
          id="content"
          name="content"
          rows={7}
          className={css.textarea}
          placeholder="Write the details..."
          value={values.content}
          onChange={handleChange}
          maxLength={CONTENT_MAX}
        />
        <div className={css.meta}>
          <span />
          <span className={css.counter}>
            {values.content.length}/{CONTENT_MAX}
          </span>
        </div>
      </div>

      <fieldset className={css.formGroup}>
        <legend className={css.label}>Tag</legend>
        <div className={css.tags}>
          {TAGS.map((t) => (
            <label key={t} className={css.tagOption}>
              <input
                type="radio"
                name="tag"
                value={t}
                checked={values.tag === t}
                onChange={handleChange}
                className={css.tagInput}
              />
              <span className={css.tagPill}>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {mutation.isError && (
        <p className={css.formError}>Could not save the note. Please try again.</p>
      )}

      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={handleCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className={css.submitButton}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}
