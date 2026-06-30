export default function Home() {
  return (
    <>
      <section className="hero">
        <img src="../Imagenes/Index-img/barberia.jpg" alt="Barbería" className="hero-img" />

        <div className="hero-texto">
          <p className="subtitulo">Más que un corte, un estilo de vida.</p>

          <h2>
            TU ESTILO <br />
            EMPIEZA ACÁ
          </h2>

          <p className="descripcion">
            En JP Barber Shop combinamos experiencia, precisión y pasión para que
            salgas siempre con tu mejor versión.
          </p>

          <a href="#" className="boton"> Reservar Turno </a>
        </div>
      </section>

      <section className="eleccion">
        <p className="porque-sub">¿POR QUÉ ELEGIRNOS?</p>
        <h2 className="porque-tit">LO QUE NOS HACE DIFERENTES...</h2>
        <div className="dividir"></div>
        <div className="tarjetas">
          <div className="porque-tarjetas">
            <div><i className="fa-solid fa-hand-holding-heart icono"></i></div>
            <h3 className="porque-tarjeta-titulo">EXPERIENCIA</h3>
            <p className="porque-tarj-descri">
              Más de 5 años perfeccionando cada corte. Nuestros barberos dominan
              las técnicas clásicas y las tendencias modernas.
            </p>
          </div>
          <div className="porque-tarjetas">
            <div><i className="fa-solid fa-address-book icono"></i></div>
            <h3 className="porque-tarjeta-titulo">ATENCIÓN PERSONALIZADA</h3>
            <p className="porque-tarj-descri">
              Cada cliente es único. Escuchamos lo que buscás y lo llevamos a la
              realidad con dedicación y detalle.
            </p>
          </div>
          <div className="porque-tarjetas">
            <div><i className="fa-solid fa-couch icono"></i></div>
            <h3 className="porque-tarjeta-titulo">AMBIENTE</h3>
            <p className="porque-tarj-descri">
              Un espacio donde te sentís cómodo desde que entrás. Música, buena
              onda y una elección de bebidas para la espera.
            </p>
          </div>
        </div>
      </section>

     
    </>
  );
}
