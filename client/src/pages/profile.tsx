import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Camera, Save, User } from "lucide-react";

export default function Profile() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    city: "",
    country: "",
    favoriteAlbum: "",
    bio: "",
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      toast({
        title: "Acceso restringido",
        description: "Debes iniciar sesión para acceder a tu perfil",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 1000);
    }
  }, [isAuthenticated, toast]);

  // Initialize form with user data
  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        city: user.city || "",
        country: user.country || "",
        favoriteAlbum: user.favoriteAlbum || "",
        bio: user.bio || "",
      });
    }
  }, [user]);

  const updateProfileMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      await apiRequest("PUT", "/api/profile", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: "Perfil actualizado",
        description: "Tus cambios se guardaron correctamente",
      });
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
        description: "No se pudo actualizar el perfil",
        variant: "destructive",
      });
    },
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileMutation.mutate(formData);
  };

  const memberSince = user?.createdAt 
    ? new Date(user.createdAt).getFullYear()
    : new Date().getFullYear();

  // Sandro's discography for favorite album selection
  const sandroAlbums = [
    "Rosa, Rosa",
    "Quiero llenarme de ti",
    "Penumbras", 
    "Dame fuego",
    "Porque yo te amo",
    "Tengo",
  ];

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
            Tu Perfil de Coleccionista
          </h1>
          <p className="text-xl opacity-90">
            Gestiona tu información personal y personaliza tu experiencia de colección
          </p>
        </div>
      </section>

      {/* Profile Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl font-display font-bold text-burgundy-600 dark:text-gold-400">
                Información Personal
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Picture Section */}
                <div className="text-center">
                  <div className="relative inline-block mb-4">
                    {user?.profileImageUrl ? (
                      <img
                        src={user.profileImageUrl}
                        alt="Mi Foto de Perfil"
                        className="w-32 h-32 rounded-full object-cover border-4 border-gold-400 shadow-lg"
                      />
                    ) : (
                      <div className="w-32 h-32 bg-burgundy-600 rounded-full flex items-center justify-center border-4 border-gold-400 shadow-lg">
                        <User className="w-16 h-16 text-white" />
                      </div>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute bottom-0 right-0 w-10 h-10 bg-burgundy-600 hover:bg-burgundy-700 text-white rounded-full shadow-lg"
                    >
                      <Camera className="w-4 h-4" />
                    </Button>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {user?.firstName} {user?.lastName}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Miembro desde {memberSince}
                  </p>
                </div>

                {/* Profile Information */}
                <div className="md:col-span-2">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Nombre
                        </Label>
                        <Input
                          id="firstName"
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Apellido
                        </Label>
                        <Input
                          id="lastName"
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          className="mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="mt-1"
                        disabled
                      />
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        El email no se puede modificar
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Ciudad
                        </Label>
                        <Input
                          id="city"
                          type="text"
                          placeholder="Buenos Aires"
                          value={formData.city}
                          onChange={(e) => handleInputChange("city", e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="country" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          País
                        </Label>
                        <Select
                          value={formData.country}
                          onValueChange={(value) => handleInputChange("country", value)}
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Selecciona un país" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Argentina">Argentina</SelectItem>
                            <SelectItem value="Chile">Chile</SelectItem>
                            <SelectItem value="Uruguay">Uruguay</SelectItem>
                            <SelectItem value="Paraguay">Paraguay</SelectItem>
                            <SelectItem value="Brasil">Brasil</SelectItem>
                            <SelectItem value="Peru">Perú</SelectItem>
                            <SelectItem value="Colombia">Colombia</SelectItem>
                            <SelectItem value="Venezuela">Venezuela</SelectItem>
                            <SelectItem value="Mexico">México</SelectItem>
                            <SelectItem value="España">España</SelectItem>
                            <SelectItem value="Estados Unidos">Estados Unidos</SelectItem>
                            <SelectItem value="Otro">Otro</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="favoriteAlbum" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Álbum Favorito de Sandro
                      </Label>
                      <Select
                        value={formData.favoriteAlbum}
                        onValueChange={(value) => handleInputChange("favoriteAlbum", value)}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Selecciona tu álbum favorito" />
                        </SelectTrigger>
                        <SelectContent>
                          {sandroAlbums.map((album) => (
                            <SelectItem key={album} value={album}>
                              {album}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="bio" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Biografía Personal
                      </Label>
                      <Textarea
                        id="bio"
                        rows={4}
                        placeholder="Cuéntanos sobre tu pasión por la música de Sandro..."
                        value={formData.bio}
                        onChange={(e) => handleInputChange("bio", e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    <div className="flex justify-end gap-4 pt-6">
                      <Button
                        type="button"
                        variant="outline"
                        className="px-6 py-3"
                        onClick={() => {
                          // Reset form to original values
                          if (user) {
                            setFormData({
                              firstName: user.firstName || "",
                              lastName: user.lastName || "",
                              email: user.email || "",
                              city: user.city || "",
                              country: user.country || "",
                              favoriteAlbum: user.favoriteAlbum || "",
                              bio: user.bio || "",
                            });
                          }
                        }}
                      >
                        Cancelar
                      </Button>
                      <Button
                        type="submit"
                        disabled={updateProfileMutation.isPending}
                        className="px-6 py-3 bg-burgundy-600 hover:bg-burgundy-700 text-white font-semibold"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        {updateProfileMutation.isPending ? "Guardando..." : "Guardar Cambios"}
                      </Button>
                    </div>
                  </form>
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
