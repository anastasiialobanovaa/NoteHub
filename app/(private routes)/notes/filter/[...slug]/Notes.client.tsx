"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import { fetchNotes } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";
import NoteList from "@/components/NoteList/NoteList";
import SearchBox from "@/components/SearchBox/SearchBox";
import Pagination from "@/components/Pagination/Pagination";
import Loader from "@/components/Loader/Loader";
import ErrorMessage from "@/components/ErrorMessage/ErrorMessage";
import css from "./NotesPage.module.css";

type Props = {
  tag: string;
};

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 5) return "Good night";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

const NotesClient = ({ tag }: Props) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const user = useAuthStore((state) => state.user);

  const { data, isFetching, isError } = useQuery({
    queryKey: ["notes", page, search, tag],
    queryFn: () => fetchNotes({ page, search, tag }),
    refetchOnMount: false,
    placeholderData: keepPreviousData,
  });

  const updateSearchQuery = useDebouncedCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, 300);

  const name = user?.username || "there";
  const notesCount = data?.notes.length ?? 0;
  const subtitle = !data
    ? ""
    : data.totalPages > 1
      ? `Page ${page} of ${data.totalPages}`
      : `${notesCount} ${notesCount === 1 ? "note" : "notes"}`;

  return (
    <div className={css.app}>
      <div className={css.hero}>
        <h1 className={css.greeting} suppressHydrationWarning>
          {getGreeting()}, {name}
        </h1>
        <p className={css.subtitle}>{subtitle}</p>
      </div>

      <header className={css.toolbar}>
        <SearchBox onSearch={updateSearchQuery} />

        <Link href="/notes/action/create" className={css.button}>
          Create note +
        </Link>
      </header>

      {isFetching && <Loader />}

      {isError && <ErrorMessage />}

      {!isFetching && !isError && data && data.notes.length > 0 && (
        <NoteList notes={data.notes} />
      )}

      {!isFetching && !isError && data && data.notes.length === 0 && (
        <div className={css.empty}>
          <p className={css.emptyTitle}>No notes here yet</p>
          <p className={css.emptyText}>
            Create your first note and it will show up here.
          </p>
        </div>
      )}

      {data && data.totalPages > 1 && (
        <div className={css.paginationWrap}>
          <Pagination
            currentPage={page}
            totalPages={data.totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
};

export default NotesClient;
