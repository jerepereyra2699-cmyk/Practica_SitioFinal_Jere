export const metadata = {
    title: "JP Barber Shop :: Servicios"

};



export default function Servicios() {

    return (

    <section className="servicios">
      <h2 className="servicios-tit">NUESTROS SERVICIOS</h2>
      <p className="servicios-desc">
        Ofrecemos los mejores servicios para que luzcas y tengas tu mejor
        versión
      </p>

      <div className="servicios-caja">
        <div className="servicio-tarjeta">
          <img
            src="/Imagenes/Servicios/CorteClasico.jpg"
            width="150"
            alt="Corte clasico"
            className="servicio-img"
          />
          <div className="servicio-info">
            <div className="servicio-arriba">
              <span className="servicio-icono"
                ><i className="fa-solid fa-scissors"></i
              ></span>
              <h3 className="servicio-nombre">Corte Clásico</h3>
            </div>
            <p className="servicio-descripcion">
              Corte tradicional con tijera, adaptado a tu estilo.
            </p>
          </div>
        </div>

        <div className="servicio-tarjeta">
          <img
            src="/Imagenes/Servicios/Barba.jpg"
            width="150"
            alt="Barba"
            className="servicio-img"
          />
          <div className="servicio-info">
            <div className="servicio-arriba">
              <span className="servicio-icono"
                ><i className="fa-solid fa-face-smile"></i
              ></span>
              <h3 className="servicio-nombre">Barba</h3>
            </div>
            <p className="servicio-descripcion">
              Arreglo y diseño de barba con toalla caliente y productos premium.
            </p>
          </div>
        </div>

        <div className="servicio-tarjeta">
          <img
            src="/Imagenes/Servicios/Cejas.jpg"
            width="150"
            alt="Cejas"
            className="servicio-img"
          />
          <div className="servicio-info">
            <div className="servicio-arriba">
              <span className="servicio-icono"
                ><i className="fa-solid fa-eye"></i
              ></span>
              <h3 className="servicio-nombre">Cejas</h3>
            </div>
            <p className="servicio-descripcion">
              Perfilado y diseño de cejas para un look prolijo y definido.
            </p>
          </div>
        </div>

        <div className="servicio-tarjeta">
          <img
            src="/Imagenes/Servicios/Combo.jpg"
            width="150"
            height="100"
            alt="Combo"
            className="servicio-img"
          />
          <div className="servicio-info">
            <div className="servicio-arriba">
              <span className="servicio-icono"
                ><i className="fa-solid fa-star"></i
              ></span>
              <h3 className="servicio-nombre">Combo</h3>
            </div>
            <p className="servicio-descripcion">
              Corte + barba al mejor precio. La opción más completa del local.
            </p>
          </div>
        </div>

        <div className="servicio-tarjeta dif">
          <img
            src="/Imagenes/Servicios/Tintura.jpg"
            width="150"
            alt="Tintura"
            className="servicio-img"
          />
          <div className="servicio-info">
            <div className="servicio-arriba">
              <span className="servicio-icono"
                ><i className="fa-solid fa-fill-drip"></i
              ></span>
              <h3 className="servicio-nombre">Tintura</h3>
            </div>
            <p className="servicio-descripcion">
              Coloración profesional con productos de primera calidad.
            </p>
          </div>
        </div>
      </div>
    </section>
    
     );
}