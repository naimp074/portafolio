/**
 * Lista de proyectos del portafolio.
 * Edita aquí para agregar, quitar o modificar proyectos.
 */
export const projects = [
  {
    title: 'Sistema de Hoteles',
    desc: 'Sistema completo de reservas hoteleras. Los usuarios pueden iniciar sesión y reservar hoteles. El administrador tiene acceso completo a todas las reservas y gestiona el sistema desde su panel de control.',
    images: ['/sistema para hoteles .png', '/admin panel de hoteles.png'],
    features: ['Inicio de sesión de usuarios', 'Reserva de hoteles', 'Panel de administración', 'Gestión completa'],
    link: 'https://hotelsintax.netlify.app/'
  },
  {
    title: 'Página de Películas',
    desc: 'Aplicación web frontend para explorar y visualizar películas. Interfaz moderna y responsive que permite navegar por un catálogo completo de películas.',
    image: '/pagina de peliculas.png',
    features: ['Frontend', 'Catálogo de películas', 'Interfaz moderna', 'Responsive'],
    link: 'https://pixelmovies3d.netlify.app/'
  },
  {
    title: 'Tienda de Ropa',
    desc: 'Frontend de una tienda de ropa moderna con diseño atractivo. Interfaz intuitiva para explorar productos, categorías y realizar compras online.',
    image: '/tienda de ropa.png',
    features: ['Frontend', 'E-commerce', 'Diseño moderno', 'Catálogo de productos'],
    link: 'https://nextgen-grupo2.netlify.app/'
  },
  {
    title: 'Sistema de Barbería',
    desc: 'Sistema completo de gestión para barberías. Permite agregar cortes mientras se realizan, gestionar barberos, editar precios y agregar nuevos cortes. Incluye gráficos estadísticos y está optimizado para celulares y computadoras.',
    image: '/pagina de peluqueria.png',
    features: ['Gestión de cortes', 'Agregar barberos', 'Editar precios', 'Gráficos estadísticos', 'Responsive'],
    sold: true
  },
  {
    title: 'Sistema de Ferretería',
    desc: 'Sistema completo de gestión con panel de administración y gestión de empleados',
    image: '/sistema para ferreteria.png',
    features: ['Panel de administración', 'Gestión de empleados', 'Sistema completo'],
    sold: true
  },
  {
    title: 'Sistema de Forrajería',
    desc: 'Sistema de gestión para negocio de forrajes y alimentos para animales. Control de inventario, ventas y administración del local.',
    image: '/sistema para forrajeria .png',
    features: ['Gestión de inventario', 'Control de ventas', 'Panel de administración', 'Sistema completo'],
    inProgress: true
  }
]
