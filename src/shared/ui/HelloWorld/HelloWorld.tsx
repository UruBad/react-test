import styles from './HelloWorld.module.css';

interface HelloWorldProps {
  title: string;
  description?: string;
}

export default function HelloWorld({ title, description }: HelloWorldProps) {
  return (
    <section className={styles.hello}>
      <h1>{title}</h1>
      {description ? <p className={styles.description}>{description}</p> : null}
    </section>
  );
}
