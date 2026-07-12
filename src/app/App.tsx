import { NavLink, Outlet } from 'react-router-dom';
import styles from './App.module.css';

export default function App() {
  return (
    <div id="app" className={styles.app}>
      <nav className={styles.nav}>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? styles.active : undefined)}
          end
        >
          Home
        </NavLink>
        {' | '}
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? styles.active : undefined)}
        >
          About
        </NavLink>
        {' | '}
        <NavLink
          to="/products"
          className={({ isActive }) => (isActive ? styles.active : undefined)}
        >
          Products
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
}
