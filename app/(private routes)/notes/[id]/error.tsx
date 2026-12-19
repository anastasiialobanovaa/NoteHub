// app/notes/[id]/error.tsx
"use client";

import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";

type ErrorProps = {
  error: Error;
};

export default function NoteDetailsError({ error }: ErrorProps) {
  return (
    <div style={{ maxWidth: 760, margin: "48px auto", padding: "0 16px" }}>
      <ErrorMessage message={`Could not fetch note details. ${error.message}`} />
    </div>
  );
}
