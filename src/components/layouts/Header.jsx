import Nav from "./Nav";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import styles from "./Header.module.css"; 
import Config from "../../assets/icons/Config";
import Cart from "../../assets/icons/Cart";
import BarraBusqueda from "../search/BarraBusqueda"

const Header = () => {
  const { obtenerCantidadTotal } = useCart();
  const { user, logout } = useAuth();
  const totalItems = obtenerCantidadTotal();

  const capitalizarNombre = (string) => {
    if (!string) return "";
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  };

  const obtenerNombreMostrado = () => {
    if (user?.nombre) {
      const primerNombre = user.nombre.split(" ")[0];
      return capitalizarNombre(primerNombre);
    }
    if (user?.email) {
      const usuarioEmail = user.email.split("@")[0].split(".")[0].split("-")[0];
      return capitalizarNombre(usuarioEmail);
    }
    return "Usuario";
  };

  return (
    <div className={styles.headerWrapper}>
      <header className={styles.headerContainer}>
        <div className={styles.brandSection}>
         <img src="/logo.png" alt="Logo" className={styles.logo} />
          <Link to="/" className={styles.brandLogo}>
             Mi tienda Essen
          </Link>
        </div>

        <div className={styles.centerSection}>
          <Nav />
        </div>
         
        <div className={styles.rightSection}>
          <BarraBusqueda />
          <ul className={styles.authList}>
            {user ? (
              <>
                <li>
                  <span className={styles.saludoRegular}>
                   Hola, {obtenerNombreMostrado()}
                  </span>
                </li>
                {user.rol === "admin" && (
                  <li>
                    <Link to="/dashboard" className={styles.btnPanelAdmin}>
                      <Config />
                    </Link>
                  </li>
                )}
                <li>
                  <button onClick={logout} className={styles.btnLogout}>
                    Desloguearse
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link to="/login" className={styles.loginLink}>
                  Ingresar
                </Link>
              </li>
            )}
          </ul>

          <Link to="/carrito" className={styles.carritoLink}>
            <div className={styles.carritoIconWrapper}>
              <span className={styles.iconEmoji}> <Cart /> </span>
              {totalItems > 0 && (
                <span className={styles.badge}>{totalItems}</span>
              )}
            </div>
          </Link>
        </div>
      </header>
    </div>
  );
};;

export default Header;
