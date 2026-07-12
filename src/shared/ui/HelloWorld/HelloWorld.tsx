import styles from './HelloWorld.module.css';

interface HelloWorldProps {
  msg: string;
}

export default function HelloWorld({ msg }: HelloWorldProps) {
  return (
    <div className={styles.hello}>
      <h1>{msg}</h1>
      <p>
        For a guide and recipes on how to configure / customize this project,
        <br />
        check out the
        {' '}
        <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
          Vite documentation
        </a>
        .
      </p>
      <h3>Installed Plugins</h3>
      <ul>
        <li>
          <a
            href="https://github.com/vitejs/vite-plugin-react/tree/main/packages/plugin-react"
            target="_blank"
            rel="noopener noreferrer"
          >
            @vitejs/plugin-react
          </a>
        </li>
        <li>
          <a href="https://reactrouter.com" target="_blank" rel="noopener noreferrer">
            react-router
          </a>
        </li>
        <li>
          <a href="https://www.typescriptlang.org" target="_blank" rel="noopener noreferrer">
            typescript
          </a>
        </li>
      </ul>
      <h3>Essential Links</h3>
      <ul>
        <li>
          <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
            Core Docs
          </a>
        </li>
        <li>
          <a href="https://react.dev/community" target="_blank" rel="noopener noreferrer">
            Community
          </a>
        </li>
        <li>
          <a href="https://twitter.com/reactjs" target="_blank" rel="noopener noreferrer">
            Twitter
          </a>
        </li>
      </ul>
      <h3>Ecosystem</h3>
      <ul>
        <li>
          <a href="https://reactrouter.com" target="_blank" rel="noopener noreferrer">
            react-router
          </a>
        </li>
        <li>
          <a href="https://redux.js.org" target="_blank" rel="noopener noreferrer">
            redux
          </a>
        </li>
        <li>
          <a
            href="https://github.com/facebook/react/tree/main/packages/react-devtools"
            target="_blank"
            rel="noopener noreferrer"
          >
            react-devtools
          </a>
        </li>
        <li>
          <a href="https://github.com/vitejs/awesome-vite" target="_blank" rel="noopener noreferrer">
            awesome-vite
          </a>
        </li>
      </ul>
    </div>
  );
}
