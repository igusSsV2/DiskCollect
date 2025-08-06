import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { DiscCard } from "@/components/disc-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Plus, Search, Filter } from "lucide-react";

export default function Collection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "owned" | "wishlist">("all");
  const [isRequestDialogOpen, setIsRequestDialogOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: discs, isLoading: discsLoading } = useQuery({
    queryKey: ["/api/discs"],
  });

  const { data: collectionData, isLoading: collectionLoading } = useQuery({
    queryKey: ["/api/my-collection"],
    retry: false,
  });

  const requestMutation = useMutation({
    mutationFn: async (data: { title: string; year?: number; description?: string }) => {
      await apiRequest("POST", "/api/disc-requests", data);
    },
    onSuccess: () => {
      toast({
        title: "Solicitud enviada",
        description: "Tu solicitud será revisada por los administradores",
      });
      setIsRequestDialogOpen(false);
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Sesión expirada",
          description: "Redirigiendo al login...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 1000);
        return;
      }
      toast({
        title: "Error",
        description: "No se pudo enviar la solicitud",
        variant: "destructive",
      });
    },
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

  const filteredDiscs = discs?.filter((disc: any) => {
    const matchesSearch = disc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         disc.year.toString().includes(searchQuery);
    
    if (filter === "all") return matchesSearch;
    
    const status = getUserDiscStatus(disc.id);
    if (filter === "owned") return matchesSearch && status.owned;
    if (filter === "wishlist") return matchesSearch && status.wishlist;
    
    return matchesSearch;
  });

  const handleRequestSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    requestMutation.mutate({
      title: formData.get("title") as string,
      year: formData.get("year") ? parseInt(formData.get("year") as string) : undefined,
      description: formData.get("description") as string,
    });
  };

  if (discsLoading || collectionLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-burgundy-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">Cargando colección...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />

      {/* Header */}
      <section className="py-12 bg-gradient-to-r from-burgundy-600 to-gold-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Tu Colección Personal
          </h1>
          <p className="text-xl opacity-90">
            Gestiona tu colección de discos de Sandro y descubre nuevos álbumes
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Collection Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">
                  {stats.owned}
                </div>
                <div className="text-gray-600 dark:text-gray-300">Discos en mi colección</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">
                  {stats.total}
                </div>
                <div className="text-gray-600 dark:text-gray-300">Total en catálogo</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">
                  {stats.wishlist}
                </div>
                <div className="text-gray-600 dark:text-gray-300">En mi lista de deseos</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-burgundy-600 dark:text-gold-400 mb-2">
                  {Math.round((stats.owned / stats.total) * 100) || 0}%
                </div>
                <div className="text-gray-600 dark:text-gray-300">Colección completada</div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar por título o año..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex gap-2">
              <Button
                variant={filter === "all" ? "default" : "outline"}
                onClick={() => setFilter("all")}
                className={filter === "all" ? "bg-burgundy-600 hover:bg-burgundy-700" : ""}
              >
                Todos
              </Button>
              <Button
                variant={filter === "owned" ? "default" : "outline"}
                onClick={() => setFilter("owned")}
                className={filter === "owned" ? "bg-burgundy-600 hover:bg-burgundy-700" : ""}
              >
                Mis Discos
              </Button>
              <Button
                variant={filter === "wishlist" ? "default" : "outline"}
                onClick={() => setFilter("wishlist")}
                className={filter === "wishlist" ? "bg-burgundy-600 hover:bg-burgundy-700" : ""}
              >
                Lista de Deseos
              </Button>
            </div>
          </div>

          {/* Albums Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {filteredDiscs?.map((disc: any) => {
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

          {filteredDiscs?.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                {searchQuery ? "No se encontraron discos que coincidan con tu búsqueda" : "No hay discos disponibles"}
              </p>
            </div>
          )}

          {/* Request New Disc */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    ¿No encuentras un disco?
                  </CardTitle>
                  <p className="text-gray-600 dark:text-gray-300">
                    Solicita que se agregue un disco faltante al catálogo
                  </p>
                </div>
                <Dialog open={isRequestDialogOpen} onOpenChange={setIsRequestDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-gold-500 hover:bg-gold-600 text-gray-900">
                      <Plus className="w-4 h-4 mr-2" />
                      Solicitar Disco
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Solicitar Nuevo Disco</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleRequestSubmit} className="space-y-4">
                      <div>
                        <Label htmlFor="title">Título del Disco *</Label>
                        <Input
                          id="title"
                          name="title"
                          placeholder="Ej: Rosa, Rosa"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="year">Año de Lanzamiento</Label>
                        <Input
                          id="year"
                          name="year"
                          type="number"
                          placeholder="Ej: 1967"
                          min="1960"
                          max={new Date().getFullYear()}
                        />
                      </div>
                      <div>
                        <Label htmlFor="description">Descripción</Label>
                        <Textarea
                          id="description"
                          name="description"
                          placeholder="Información adicional sobre el disco..."
                          rows={3}
                        />
                      </div>
                      <div className="flex gap-2 pt-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsRequestDialogOpen(false)}
                          className="flex-1"
                        >
                          Cancelar
                        </Button>
                        <Button
                          type="submit"
                          disabled={requestMutation.isPending}
                          className="flex-1 bg-burgundy-600 hover:bg-burgundy-700 text-white"
                        >
                          {requestMutation.isPending ? "Enviando..." : "Enviar Solicitud"}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Las solicitudes son revisadas por administradores
                </div>
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  Tiempo de respuesta: 24-48 horas
                </div>
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                  Disponible para todos una vez aprobado
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
