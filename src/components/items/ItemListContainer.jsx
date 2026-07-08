import ItemList from './ItemList';
import estilos from './ItemListContainer.module.css';
import { useProductos } from '../../context/ProductosContext';
import { useParams } from "react-router-dom";

const ItemListContainer = () => {
  const { productos, cargando, paginaActual, totalPaginas, cargarPagina } = useProductos();
  const { categoria } = useParams();

const productosFiltrados = categoria
  ? productos.filter(
      (producto) =>
        producto.categoria &&
        producto.categoria.toLowerCase() === categoria.toLowerCase()
    )
  : productos;

  if (cargando && productos.length === 0) {
    return (
      <div className={estilos.estadoWrapper}>
        <div className={estilos.spinner} aria-label="Cargando" />
        <p className={estilos.estadoTexto}>Cargando productos...</p>
      </div>
    );
  }

  return (
    <main className={estilos.contenedor}>
      <header className={estilos.encabezado}>
        <h1 className={estilos.titulo}>Catálogo Essen</h1>
      </header>

      <ItemList productos={productosFiltrados} />

      
      <div className={estilos.paginacion}>
        <button 
          className={estilos.btnNav} 
          disabled={paginaActual === 1 || cargando}
          onClick={() => cargarPagina(paginaActual - 1)}
        >
          ←
        </button>

        <div className={estilos.numeros}>
          {[...Array(totalPaginas)].map((_, index) => (
            <button
              key={index + 1}
              className={`${estilos.btnNumero} ${paginaActual === index + 1 ? estilos.activo : ''}`}
              onClick={() => cargarPagina(index + 1)}
              disabled={cargando}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <button 
          className={estilos.btnNav} 
          disabled={paginaActual === totalPaginas || cargando}
          onClick={() => cargarPagina(paginaActual + 1)}
        >
          →
        </button>
      </div>
    </main>
  );
};

export default ItemListContainer;
