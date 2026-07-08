const Inicio = () => {
  return (
    <div>
      <img
        src="/banner1.jpg"
        alt="Banner Essen"
        style={{
          width: "100%",
          maxHeight: "500px",
          objectFit: "cover",
          display: "block",
        }}
      />

      <div style={{ padding: "30px", textAlign: "center" }}>
        <h1>Bienvenidos a Mi Tienda Essen</h1>

        <p>
          Descubrí la calidad de los productos Essen, promociones exclusivas y
          asesoramiento personalizado.
        </p>
      </div>
    </div>
  );
};

export default Inicio;