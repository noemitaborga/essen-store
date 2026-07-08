import { Link } from "react-router-dom";
import styles from "./Nav.module.css";

const Nav = () => {
  return (
    <nav className={styles.navContainer}>
      <ul className={styles.navList}>
        <li>
          <Link to="/" className={styles.navLink}>
            Inicio
          </Link>
        </li>

        <li className={styles.dropdown}>
          <Link to="/productos" className={styles.navLink}>
            Productos ▼
          </Link>

          <ul className={styles.dropdownMenu}>
            <li><Link to="/productos/cacerolas">Cacerolas</Link></li>
            <li><Link to="/productos/sartenes">Sartenes</Link></li>
            <li><Link to="/productos/biferas">Biferas</Link></li>
            <li><Link to="/productos/wok">Wok</Link></li>
            <li><Link to="/productos/complementos">Complementos</Link></li>
          </ul>
        </li>

        <li>
          <Link to="/contacto" className={styles.navLink}>
            Contacto
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;