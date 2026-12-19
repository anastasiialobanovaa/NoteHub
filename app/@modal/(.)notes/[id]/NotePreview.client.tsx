"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { fetchNoteById } from "@/lib/api/clientApi";
import Modal from "@/components/Modal/Modal";
import NoteView from "@/components/NoteView/NoteView";
import css from "./NotePreview.module.css";

const NotePreviewClient = () => {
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

  const closeModal = () => router.back();

  return (
    <Modal onClose={closeModal}>
      {isLoading && <p className={css.status}>Loading, please wait...</p>}
      {!isLoading && (isError || !note) && (
        <p className={css.status}>Something went wrong.</p>
      )}
      {note && <NoteView note={note} onDeleted={closeModal} />}
    </Modal>
  );
};

export default NotePreviewClient;
