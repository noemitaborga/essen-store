import styles from "./Contacto.module.css";

const Contacto = () => {
  return (
    <div className={styles.container}>
      <h1>Contacto</h1>

      <p>
        Si tenés consultas sobre nuestros productos Essen o necesitás
        asesoramiento, podés comunicarte con nosotros.
      </p>

      <h3>📍 Dirección</h3>
      <p>Adrogué, Buenos Aires, Argentina</p>

      <h3>📱 WhatsApp</h3>
      <p>11 6203-1383</p>

      <h3>📧 Correo electrónico</h3>
      <p>mitiendaessen@gmail.com</p>

      <h3>🕒 Horarios de atención</h3>
      <p>Lunes a Viernes de 9:00 a 18:00 hs.</p>
    </div>
  );
};

export default Contacto;