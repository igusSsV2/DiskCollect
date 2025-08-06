import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-display font-bold text-gold-400 mb-4">
              Sandro de América
            </h3>
            <p className="text-gray-400 mb-4">
              La plataforma definitiva para coleccionistas y fanáticos del pionero del rock argentino.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/biografia">
                  <span className="text-gray-400 hover:text-gold-400 transition-colors cursor-pointer">
                    Biografía
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/coleccion">
                  <span className="text-gray-400 hover:text-gold-400 transition-colors cursor-pointer">
                    Mi Colección
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/galeria">
                  <span className="text-gray-400 hover:text-gold-400 transition-colors cursor-pointer">
                    Galería
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/comunidad">
                  <span className="text-gray-400 hover:text-gold-400 transition-colors cursor-pointer">
                    Comunidad
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Recursos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Guía del Coleccionista
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Historia del Rock Argentino
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Discografía Completa
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Eventos y Homenajes
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Soporte</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Centro de Ayuda
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Términos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Privacidad
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Sandro de América - Plataforma de Coleccionistas. Hecho con ❤️ para los fanáticos del Gitano.
          </p>
        </div>
      </div>
    </footer>
  );
}
