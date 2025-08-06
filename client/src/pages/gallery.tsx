import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Download, Images } from "lucide-react";

export default function Gallery() {
  // Gallery images data based on Sandro's career highlights from web-sourced information
  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
      alt: "Tango Performance - Early Career",
      title: "Primeras Actuaciones",
      description: "Los inicios de Sandro en los clubes de Buenos Aires, 1960s",
      year: "1960s",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
      alt: "Rosa Rosa Album Cover",
      title: '"Rosa, Rosa"',
      description: "El álbum que lo catapultó al estrellato, vendió 2 millones de copias",
      year: "1967",
    },
    {
      id: 3,
      src: "https://pixabay.com/get/g07114afbbb207c56b7a9028e4b41c26796bf806872a2afb8f666eb9f7bd5a481b673084c2fffb3132473c485900e21a32cdb7cb34baf92e7a5b7bef8e612146b_1280.jpg",
      alt: "Buenos Aires Street Scene",
      title: "Buenos Aires",
      description: "La ciudad que lo vio nacer y crecer como artista",
      year: "1940s-2010",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
      alt: "Concert Stage Performance",
      title: "Madison Square Garden",
      description: "Primer latinoamericano en actuar en este mítico venue, 1970",
      year: "1970",
    },
    {
      id: 5,
      src: "https://pixabay.com/get/gbfeb51ef2cd30dcada67d698a563d479e03e3633b9a65fa876e88a63dc693e46d32cff8d53cf27fbc71baba0618140b1b7bd3e21116fa880c0a322e6a3ef98e1_1280.jpg",
      alt: "Vinyl Records Collection",
      title: "52 Discos Oficiales",
      description: "Una discografía extensa que abarca décadas de música",
      year: "1964-2010",
    },
    {
      id: 6,
      src: "https://pixabay.com/get/g1ff729bd2daed445728c9b91f8f6fe43afd2bffcc01f68cf932eef9fed02ea09c4186b13033bf22d6f55f0ce9e20b3a1bed137724e8fcd9bf30cfad9662a5b9b_1280.jpg",
      alt: "Movie Career Poster",
      title: "Carrera Cinematográfica",
      description: "Protagonizó 11 películas, expandiendo su arte al cine",
      year: "1969-1980",
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600",
      alt: "Vintage Music Album",
      title: "Penumbras",
      description: "Uno de sus álbumes más recordados, con un sonido más maduro",
      year: "1970",
    },
    {
      id: 8,
      src: "https://pixabay.com/get/g151f87e986a1025eed79ca07f197cb795f92388beec32c406234a0fa10e9efef4363eb1415f427c0b27b406ed92f7cb98ae325c305c6d4db32ed4e3c10154568_1280.jpg",
      alt: "Classic Rock Album",
      title: "Dame fuego",
      description: "Álbum energético que demuestra su versatilidad musical",
      year: "1971",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-burgundy-600 to-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
            Galería de Recuerdos
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-4xl mx-auto">
            Una colección visual de los momentos más importantes en la carrera de Sandro de América.
          </p>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-burgundy-600 dark:text-gold-400 mb-6">
              Momentos Históricos del Gitano
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Desde sus primeras actuaciones en Buenos Aires hasta su consagración internacional, 
              revive los momentos que marcaron la historia del rock argentino.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-xl shadow-lg bg-gray-200 dark:bg-gray-700 aspect-square cursor-pointer"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-end">
                  <div className="p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="mb-2">
                      <span className="inline-block bg-burgundy-600 text-white px-2 py-1 rounded text-xs font-semibold">
                        {image.year}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mb-2">{image.title}</h3>
                    <p className="text-sm opacity-90">{image.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Gallery Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">50+</div>
              <div className="text-gray-600 dark:text-gray-300">Años de carrera</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">11</div>
              <div className="text-gray-600 dark:text-gray-300">Películas protagonizadas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">52</div>
              <div className="text-gray-600 dark:text-gray-300">Discos oficiales</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">22M</div>
              <div className="text-gray-600 dark:text-gray-300">Copias vendidas</div>
            </div>
          </div>

          {/* Timeline Highlights */}
          <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 mb-12">
            <h3 className="text-2xl font-display font-bold text-burgundy-600 dark:text-gold-400 mb-6 text-center">
              Hitos de su Carrera
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-burgundy-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">1967</span>
                </div>
                <h4 className="font-bold mb-2">"Rosa, Rosa"</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Su mayor éxito comercial, 2 millones de copias vendidas
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-gray-900 font-bold">1970</span>
                </div>
                <h4 className="font-bold mb-2">Madison Square Garden</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Primer latinoamericano en actuar en este venue
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-burgundy-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">2005</span>
                </div>
                <h4 className="font-bold mb-2">Latin Grammy</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Premio a la Excelencia Musical
                </p>
              </div>
            </div>
          </div>

          {/* Gallery Navigation */}
          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-burgundy-600 hover:bg-burgundy-700 text-white px-8 py-3 font-semibold">
                <Images className="w-5 h-5 mr-2" />
                Ver Más Fotos
              </Button>
              <Button
                variant="outline"
                className="border-2 border-burgundy-600 text-burgundy-600 dark:text-gold-400 dark:border-gold-400 hover:bg-burgundy-600 hover:text-white dark:hover:bg-gold-400 dark:hover:text-gray-900 px-8 py-3 font-semibold"
              >
                <Download className="w-5 h-5 mr-2" />
                Descargar Pack
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
