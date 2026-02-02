"use client";

import { authenticate } from "@/lib/actions";
import styles from "./loginform.module.css";

export default function LoginForm() {
  return (
    <form action={authenticate} className={styles.form}>
      <input name="username" />
      <input name="password" type="password" />
      <button>Login</button>
    </form>
  );
}
