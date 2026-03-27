import { Container } from "../Container/Container";
import { Logo } from "../Logo/Logo";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Logo />
      </Container>
    </header>
  );
}
