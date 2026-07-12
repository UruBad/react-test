import HelloWorld from '@/shared/ui/HelloWorld';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.home}>
      <HelloWorld msg="Welcome to Your React + TypeScript App" />
    </div>
  );
}
