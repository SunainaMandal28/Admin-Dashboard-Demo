'use client'
import { authenticate } from '@/lib/actions'
import styles from './loginform.module.css'

const LoginForm = () =>{

  return (
    <div className={styles.container}>
      <form action={authenticate} className={styles.form}>
        <h1>Login</h1>
        <input type="text" placeholder="username" name="username" />
        <input type="password" placeholder="password" name="password" />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};
export default LoginForm
