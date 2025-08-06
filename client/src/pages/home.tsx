import { useQuery } from "@tanstack/react-query";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { DiscCard } from "@/components/disc-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";
import { Disc, Users, Heart, Star } from "lucide-react";

export default function Home() {
  const { user } = useAuth();

  const { data: discs, isLoading: discsLoading } = useQuery({
    queryKey: ["/api/discs"],
  });

  const { data: collectionData, isLoading: collectionLoading } = useQuery({
    queryKey: ["/api/my-collection"],
  });

  const collection = collectionData?.collection || [];
  const stats = collectionData?.stats || { owned: 0, wishlist: 0, total: 0 };

  const getUserDiscStatus = (discId: string) => {
    const userDisc = collection.find((item: any) => item.disc.id === discId);
    return {
      owned: userDisc?.owned || false,
      wishlist: userDisc?.wishlist || false,
    };
  };

  if (discsLoading || collectionLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-burgundy-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">Cargando tu colección...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />

      {/* Welcome Section */}
      <section className="py-12 bg-gradient-to-r from-burgundy-600 to-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              ¡Bienvenido, {user?.firstName}!
            </h1>
            <p className="text-xl md:text-2xl opacity-90">
              Continúa explorando la música del Gitano de América
            </p>
          </div>
        </div>
      </section>

      {/* Collection Stats */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">
                  {stats.owned}
                </div>
                <div className="flex items-center justify-center text-gray-600 dark:text-gray-300">
                  <Disc className="w-4 h-4 mr-1" />
                  Discos en mi colección
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">
                  {stats.total}
                </div>
                <div className="flex items-center justify-center text-gray-600 dark:text-gray-300">
                  <Star className="w-4 h-4 mr-1" />
                  Total en catálogo
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">
                  {stats.wishlist}
                </div>
                <div className="flex items-center justify-center text-gray-600 dark:text-gray-300">
                  <Heart className="w-4 h-4 mr-1" />
                  En mi lista de deseos
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">
                  1,247
                </div>
                <div className="flex items-center justify-center text-gray-600 dark:text-gray-300">
                  <Users className="w-4 h-4 mr-1" />
                  Coleccionistas activos
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Featured Albums */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
                Álbumes Destacados
              </h2>
              <Link href="/coleccion">
                <Button variant="outline" className="border-burgundy-600 text-burgundy-600 dark:text-gold-400 dark:border-gold-400">
                  Ver todos los álbumes
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {discs?.slice(0, 4).map((disc: any) => {
                const status = getUserDiscStatus(disc.id);
                return (
                  <DiscCard
                    key={disc.id}
                    disc={disc}
                    isOwned={status.owned}
                    isWishlist={status.wishlist}
                  />
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Explora la Biografía
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Conoce la vida y carrera del pionero del rock argentino
                </p>
                <Link href="/biografia">
                  <Button className="w-full bg-burgundy-600 hover:bg-burgundy-700 text-white">
                    Leer Biografía
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Galería de Fotos
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Revive los momentos más importantes de su carrera
                </p>
                <Link href="/galeria">
                  <Button className="w-full bg-gold-500 hover:bg-gold-600 text-gray-900">
                    Ver Galería
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Comunidad
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Conecta con otros fanáticos y coleccionistas
                </p>
                <Link href="/comunidad">
                  <Button className="w-full bg-burgundy-600 hover:bg-burgundy-700 text-white">
                    Unirme a la Comunidad
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
