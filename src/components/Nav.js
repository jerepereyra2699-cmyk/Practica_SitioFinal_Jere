import Link from "next/link";

export default function Nav() {
  return (
    <nav>
      <ul>
        <li><Link href="/">Inicio</Link></li>
        <li><Link href="/servicios">Servicios</Link></li>
        <li><Link href="/barberos">Barberos</Link></li>
        <li><Link href="/galeria">Galeria</Link></li>
        <li><Link href="/contacto">Contacto</Link></li>

        <li>
            <input type="text" placeholder="Buscar" className="busqueda"></input>
        </li>

      </ul>
    </nav>
  );
}
