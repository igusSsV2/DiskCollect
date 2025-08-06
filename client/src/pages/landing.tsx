import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Play, Disc, ChevronDown } from "lucide-react";

export default function Landing() {
  const scrollToNext = () => {
    const nextSection = document.querySelector("#biografia");
    nextSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(139, 21, 56, 0.7), rgba(26, 26, 26, 0.8)), url('https://images.unsplash.com/photo-1589909202802-8f4aadce1849?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`,
          }}
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
              El Gitano de América
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
              Descubre y colecciona la discografía completa de Sandro de América, 
              el pionero del rock argentino. Conecta con otros fanáticos y comparte tu pasión por su música.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/api/login">
                <Button
                  size="lg"
                  className="bg-gold-500 hover:bg-gold-600 text-gray-900 px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105"
                >
                  <Disc className="w-5 h-5 mr-2" />
                  Explorar Colección
                </Button>
              </a>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold transition-all"
                onClick={() => {
                  // Play sample of "Rosa, Rosa"
                  window.open("https://www.youtube.com/results?search_query=sandro+rosa+rosa+original", "_blank");
                }}
              >
                <Play className="w-5 h-5 mr-2" />
                Escuchar "Rosa, Rosa"
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button onClick={scrollToNext}>
            <ChevronDown className="w-8 h-8 text-white" />
          </button>
        </div>
      </section>

      {/* Biography Preview Section */}
      <section id="biografia" className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-burgundy-600 dark:text-gold-400 mb-4">
              El Pionero del Rock Argentino
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Roberto Julio Sánchez (1945-2010), conocido como Sandro de América, 
              fue el pionero del rock argentino y una de las figuras más influyentes de la música latinoamericana.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Career highlights */}
            <div className="text-center">
              <div className="w-16 h-16 bg-burgundy-100 dark:bg-burgundy-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-burgundy-600 dark:text-gold-400">52</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Discos Oficiales</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Una extensa discografía que abarca décadas de música
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-burgundy-100 dark:bg-burgundy-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-burgundy-600 dark:text-gold-400">11</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Películas</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Expandió su arte al cine con múltiples protagonicos
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gold-100 dark:bg-gold-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-burgundy-600 dark:text-gold-400">1970</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Madison Square Garden</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Primer latinoamericano en actuar en este mítico venue
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gold-100 dark:bg-gold-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-burgundy-600 dark:text-gold-400">2005</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Latin Grammy</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Premio a la Excelencia Musical por su contribución
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <a href="/api/login">
              <Button
                size="lg"
                className="bg-burgundy-600 hover:bg-burgundy-700 text-white px-8 py-3"
              >
                Únete a la Comunidad
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
