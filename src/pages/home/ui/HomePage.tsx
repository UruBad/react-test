import HelloWorld from '@/shared/ui/HelloWorld';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.home}>
      <HelloWorld
        title="react-test"
        description="React + TypeScript + Vite приложение с Feature-Sliced структурой."
      />
    </div>
  );
}
