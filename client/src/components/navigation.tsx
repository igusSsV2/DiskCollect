import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const { isAuthenticated, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  const navLinks = isAuthenticated
    ? [
        { href: "/", label: "Inicio" },
        { href: "/biografia", label: "Biografía" },
        { href: "/coleccion", label: "Mi Colección" },
        { href: "/galeria", label: "Galería" },
        { href: "/comunidad", label: "Comunidad" },
        { href: "/perfil", label: "Perfil" },
        ...((user as any)?.role === "admin" ? [{ href: "/admin", label: "Admin" }] : []),
      ]
    : [
        { href: "/", label: "Inicio" },
        { href: "/biografia", label: "Biografía" },
        { href: "/galeria", label: "Galería" },
      ];

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-lg sticky top-0 z-50 border-b-2 border-gold-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <h1 className="text-2xl font-display font-bold text-burgundy-600 dark:text-gold-400 cursor-pointer">
                Sandro de América
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className={`px-3 py-2 font-medium cursor-pointer transition-colors ${
                      isActive(link.href)
                        ? "text-burgundy-600 dark:text-gold-400"
                        : "text-gray-700 dark:text-gray-300 hover:text-burgundy-600 dark:hover:text-gold-400"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                {(user as any)?.profileImageUrl ? (
                  <img
                    src={(user as any).profileImageUrl}
                    alt={(user as any).firstName || "Usuario"}
                    className="w-8 h-8 rounded-full object-cover border-2 border-gold-400"
                  />
                ) : (
                  <div className="w-8 h-8 bg-burgundy-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {(user as any)?.firstName?.[0] || "U"}
                  </div>
                )}
                <a
                  href="/api/logout"
                  className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Cerrar Sesión
                </a>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <a
                  href="/api/login"
                  className="bg-burgundy-600 hover:bg-burgundy-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Iniciar Sesión
                </a>
              </div>
            )}

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200 dark:border-gray-700">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className={`block px-3 py-2 rounded-md text-base font-medium cursor-pointer transition-colors ${
                      isActive(link.href)
                        ? "text-burgundy-600 dark:text-gold-400 bg-burgundy-50 dark:bg-burgundy-900"
                        : "text-gray-700 dark:text-gray-300 hover:text-burgundy-600 dark:hover:text-gold-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
