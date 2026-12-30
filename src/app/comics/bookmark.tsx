"use client";
import { useActionState } from "react";
import { updateBookmark } from "./actions";
import styles from "./comics.module.css";

export default function Bookmark({ slug, saved }: { slug: string; saved: boolean }) {
  const [message, action, pending] = useActionState(updateBookmark, "");
  return <form action={action}>
    <input type="hidden" name="series" value={slug} />
    <button className={styles.button} disabled={pending} name="intent" value={saved ? "remove" : "save"}>
      {pending ? "Saving…" : saved ? "Remove bookmark" : "Bookmark series"}
    </button>
    {message && <p className={styles.description} role="status">{message}</p>}
  </form>;
}
