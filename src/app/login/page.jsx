import styles from "@/app/ui/login/login.module.css";
import Loginform from "../ui/login/loginform/loginform";

const Login = () => {
  return (
    <div className={styles.container}>
      <Loginform/>
    </div>
  );
};

export default Login;
