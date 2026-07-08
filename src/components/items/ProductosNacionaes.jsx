import React, { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";

const ProductosNacionales = () => {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    const productosDB = collection(db, "productos-essen");
    getDocs(productosDB).then((resp) => {
      setProductos(
        resp.docs.map((doc) => {
          return { ...doc.data(), id: doc.id };
        })
      );
    });
  }, []);

  return (
    <div>
      <h1>Productos Nacionales</h1>
      <div className="lista-productos">
        {productos.map((prod) => (
          <div key={prod.id}>
            <img src={prod.imagen} alt={prod.title} style={{ width: "100px" }} />
            <h3>{prod.title}</h3>
            <p>{prod.descripción}</p>
            <p>precio: ${prod.precio}</p>
            <p>stock: {prod.stock} unidades</p>
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductosNacionales;

