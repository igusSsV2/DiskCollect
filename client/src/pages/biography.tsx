import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Timeline } from "@/components/timeline";

export default function Biography() {
  // Real biography data based on web-sourced information about Sandro de América
  const timelineEvents = [
    {
      year: "1945",
      title: "Nacimiento en Buenos Aires",
      description: "Nace Roberto Julio Sánchez en Buenos Aires, hijo de Irma Nydia Ocampo y Vicente Sánchez. Crece en Valentín Alsina, un suburbio del sur de Buenos Aires.",
    },
    {
      year: "1960",
      title: "Primeros Pasos Musicales",
      description: "Forma su primera banda 'Blue Trio' (Trío Azul), marcando el inicio de su carrera musical. Aprende a tocar guitarra y descubre sus raíces gitanas.",
    },
    {
      year: "1963",
      title: "Los de Fuego",
      description: "Forma la banda 'Los de Fuego' (Those of Fire) y graba su primer sencillo '¿Llamas a esto amor?', comenzando su camino hacia el estrellato.",
    },
    {
      year: "1964",
      title: "Presentando a Sandro",
      description: "Lanza su primer álbum 'Presentando a Sandro', estableciéndose como uno de los primeros artistas en cantar rock en español en América Latina.",
    },
    {
      year: "1967",
      title: "Rosa, Rosa - El Gran Éxito",
      description: "Lanza 'Rosa, Rosa', su mayor éxito comercial que vende 2 millones de copias y lo catapulta al estrellato internacional. Es comparado con Elvis Presley.",
      isHighlight: true,
    },
    {
      year: "1969",
      title: "Quiero llenarme de ti",
      description: "Protagoniza la película del mismo nombre, expandiendo su carrera al cine. Este álbum consolida su estatus como estrella del rock en español.",
    },
    {
      year: "1970",
      title: "Madison Square Garden",
      description: "Se convierte en el primer artista latinoamericano en actuar en el Madison Square Garden de Nueva York, un hito histórico para la música latina.",
      isHighlight: true,
    },
    {
      year: "1970-1980",
      title: "Década Dorada",
      description: "Lanza álbumes icónicos como 'Penumbras' (1970), 'Dame fuego' (1971), 'Porque yo te amo' (1972) y 'Tengo' (1973), consolidando su legado.",
    },
    {
      year: "1976",
      title: "Director Cinematográfico",
      description: "Dirige su única película 'Tú me enloqueces', demostrando su versatilidad artística. En total protagonizó 11 películas durante su carrera.",
    },
    {
      year: "1990",
      title: "Reconocimiento como Pionero",
      description: "Otros artistas lanzan el álbum tributo 'Padre del rock en castellano', reconociendo su papel fundamental en el desarrollo del rock en español.",
    },
    {
      year: "1993",
      title: "Regreso Triunfal",
      description: "Realiza su comeback en el Teatro Gran Rex con 18 conciertos consecutivos con entradas agotadas, demostrando que su popularidad se mantiene intacta.",
    },
    {
      year: "1998",
      title: "Problemas de Salud",
      description: "Hace público su diagnóstico de enfisema debido a su historia de fumador empedernido, pero continúa su carrera musical.",
    },
    {
      year: "2005",
      title: "Latin Grammy Lifetime Achievement",
      description: "Recibe el Premio a la Excelencia Musical de los Latin Grammy por su contribución invaluable a la música latina y su influencia en generaciones.",
      isHighlight: true,
    },
    {
      year: "2009",
      title: "Trasplante de Corazón-Pulmón",
      description: "El 20 de noviembre se somete a un exitoso trasplante de corazón-pulmón en Mendoza, mostrando su lucha por seguir viviendo.",
    },
    {
      year: "2010",
      title: "Partida del Gitano",
      description: "El 4 de enero muere por complicaciones 45 días después de la cirugía. Su muerte conmueve a toda América Latina, dejando un legado imborrable.",
      isHighlight: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-burgundy-600 to-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
            La Leyenda de Sandro
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto">
            Roberto Julio Sánchez (1945-2010), conocido como Sandro de América, 
            fue el pionero del rock argentino y una de las figuras más influyentes de la música latinoamericana.
          </p>
        </div>
      </section>

      {/* Biography Content */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-burgundy-600 dark:text-gold-400 mb-6">
              El Gitano que Revolucionó la Música
            </h2>
            <div className="max-w-4xl mx-auto text-lg text-gray-600 dark:text-gray-300 space-y-4">
              <p>
                Sandro de América, cuyo nombre real era Roberto Julio Sánchez, nació el 19 de agosto de 1945 
                en Buenos Aires, Argentina. Criado en Valentín Alsina, un barrio del sur de la capital argentina, 
                Sandro desarrolló desde temprana edad una pasión por la música que lo llevaría a convertirse en 
                una de las figuras más icónicas del rock latinoamericano.
              </p>
              <p>
                Conocido como "El Gitano" por sus raíces romaníes (su abuelo era gitano), Sandro fue pionero 
                en cantar rock en español, abriendo el camino para toda una generación de artistas latinos. 
                Su estilo único combinaba elementos del rock and roll con baladas románticas, creando un sonido 
                distintivo que lo distinguía de sus contemporáneos.
              </p>
              <p>
                A lo largo de su carrera, Sandro lanzó 52 discos oficiales, vendió entre 8 y 22 millones de 
                copias según diferentes fuentes, y se convirtió en el primer artista latinoamericano en actuar 
                en el Madison Square Garden en 1970. Su influencia trasciende la música, habiendo protagonizado 
                11 películas y dirigido una, expandiendo su arte al séptimo arte.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <Timeline events={timelineEvents} />

          {/* Legacy Section */}
          <div className="mt-20 text-center">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-burgundy-600 dark:text-gold-400 mb-6">
              Su Legado Perdura
            </h3>
            <div className="max-w-4xl mx-auto text-lg text-gray-600 dark:text-gray-300 space-y-4">
              <p>
                El impacto de Sandro en la música latinoamericana es incalculable. Sus canciones han sido 
                versionadas por artistas internacionales como Shirley Bassey, Liza Minnelli y Julio Iglesias. 
                "Tengo" fue clasificada como la canción #15 entre las 100 mejores del rock argentino por MTV y Rolling Stone.
              </p>
              <p>
                Más allá de los números y reconocimientos, Sandro representa el espíritu rebelde y apasionado 
                del rock argentino. Su música sigue siendo relevante hoy en día, inspirando a nuevas generaciones 
                de músicos y manteniendo viva la llama del rock en español que él ayudó a encender hace más de medio siglo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
