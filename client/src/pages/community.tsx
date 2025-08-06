import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ChatInterface } from "@/components/chat-interface";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Search, MessageCircle, Disc, Heart, Users } from "lucide-react";
import type { User } from "@shared/schema";

export default function Community() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeUser, setActiveUser] = useState<User | null>(null);
  const { user: currentUser, isAuthenticated } = useAuth();
  const { toast } = useToast();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      toast({
        title: "Acceso restringido",
        description: "Debes iniciar sesión para acceder a la comunidad",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 1000);
    }
  }, [isAuthenticated, toast]);

  const { data: searchResults, isLoading: searchLoading } = useQuery({
    queryKey: ["/api/users/search", { q: searchQuery }],
    enabled: !!searchQuery && searchQuery.length > 2,
    retry: false,
  });

  // Mock community users for demonstration (in production this would come from API)
  const communityUsers = [
    {
      id: "user1",
      firstName: "Carlos",
      lastName: "Mendoza",
      email: "carlos@example.com",
      city: "Buenos Aires",
      country: "Argentina",
      favoriteAlbum: "Rosa, Rosa",
      bio: "Coleccionista desde 1975. Mi álbum favorito es 'Rosa, Rosa'. Siempre dispuesto a intercambiar historias sobre los conciertos de Sandro.",
      profileImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "user2",
      firstName: "María",
      lastName: "Rodríguez",
      email: "maria@example.com",
      city: "Córdoba",
      country: "Argentina",
      favoriteAlbum: "Penumbras",
      bio: "Fanática de la primera hora. Tengo vinilos originales de los años 60s y 70s. Me encanta compartir anécdotas de los conciertos a los que asistí.",
      profileImageUrl: "https://pixabay.com/get/g90580e4625b54249feec05c0d31c69e852ce63a286294510e0b9b0dad6af7be5137f8f04f17165f57b1180607c8cf53928369b5a1e1e5a3a8c8c4f584a699d52_1280.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "user3",
      firstName: "Diego",
      lastName: "Santos",
      email: "diego@example.com",
      city: "Rosario",
      country: "Argentina",
      favoriteAlbum: "Dame fuego",
      bio: "Nuevo en la colección pero muy entusiasta. Busco conseguir ediciones originales y aprender más sobre la historia de cada álbum.",
      profileImageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  const handleUserSelect = (user: User) => {
    setActiveUser(user);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search functionality would be implemented here
  };

  const displayUsers = searchQuery.length > 2 ? searchResults || [] : communityUsers;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-burgundy-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">Verificando acceso...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />

      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-r from-burgundy-600 to-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Comunidad de Fanáticos
          </h1>
          <p className="text-xl opacity-90">
            Conecta con otros coleccionistas, intercambia historias y descubre nuevas perspectivas sobre la música de Sandro
          </p>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-8 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-burgundy-600 dark:text-gold-400 mb-1">1,247</div>
              <div className="text-gray-600 dark:text-gray-300 text-sm flex items-center justify-center">
                <Users className="w-4 h-4 mr-1" />
                Miembros activos
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-burgundy-600 dark:text-gold-400 mb-1">89</div>
              <div className="text-gray-600 dark:text-gray-300 text-sm flex items-center justify-center">
                <MessageCircle className="w-4 h-4 mr-1" />
                Conversaciones hoy
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-burgundy-600 dark:text-gold-400 mb-1">156</div>
              <div className="text-gray-600 dark:text-gray-300 text-sm flex items-center justify-center">
                <Disc className="w-4 h-4 mr-1" />
                Discos compartidos
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-burgundy-600 dark:text-gold-400 mb-1">52</div>
              <div className="text-gray-600 dark:text-gray-300 text-sm flex items-center justify-center">
                <Heart className="w-4 h-4 mr-1" />
                Países representados
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* User Search & Profiles */}
            <div className="lg:col-span-2">
              {/* Search Bar */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                    Buscar Coleccionistas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSearch} className="flex gap-4 mb-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        type="text"
                        placeholder="Buscar por nombre, ubicación o álbum favorito..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="bg-burgundy-600 hover:bg-burgundy-700 text-white"
                      disabled={searchLoading}
                    >
                      <Search className="w-4 h-4" />
                    </Button>
                  </form>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
                      Buenos Aires
                    </span>
                    <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
                      Rosa, Rosa
                    </span>
                    <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm">
                      100+ discos
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* User Profiles */}
              <div className="space-y-4">
                {displayUsers.length === 0 && searchQuery.length > 2 ? (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <p className="text-gray-500 dark:text-gray-400">
                        No se encontraron usuarios que coincidan con tu búsqueda
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  displayUsers.map((user) => (
                    <Card key={user.id} className="hover:shadow-xl transition-all cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          {user.profileImageUrl ? (
                            <img
                              src={user.profileImageUrl}
                              alt={`${user.firstName} ${user.lastName}`}
                              className="w-16 h-16 rounded-full object-cover border-2 border-gold-400"
                            />
                          ) : (
                            <div className="w-16 h-16 bg-burgundy-600 rounded-full flex items-center justify-center text-white font-bold text-lg border-2 border-gold-400">
                              {user.firstName?.[0]}{user.lastName?.[0]}
                            </div>
                          )}
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                                {user.firstName} {user.lastName}
                              </h4>
                              <span className="text-sm text-gray-500 dark:text-gray-400">
                                {user.city}, {user.country}
                              </span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                              {user.bio || "Fanático de Sandro de América"}
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400">
                                <span>
                                  <Disc className="w-4 h-4 inline mr-1" />
                                  {Math.floor(Math.random() * 50) + 10} discos
                                </span>
                                <span>
                                  <Heart className="w-4 h-4 inline mr-1" />
                                  Álbum favorito: {user.favoriteAlbum || "Rosa, Rosa"}
                                </span>
                              </div>
                              <Button
                                onClick={() => handleUserSelect(user)}
                                className="bg-burgundy-600 hover:bg-burgundy-700 text-white text-sm"
                              >
                                <MessageCircle className="w-4 h-4 mr-1" />
                                Chatear
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>

            {/* Chat Interface */}
            <div className="lg:col-span-1">
              <ChatInterface activeUser={activeUser} onUserSelect={handleUserSelect} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
