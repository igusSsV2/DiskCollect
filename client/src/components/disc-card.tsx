import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Info, Plus, Check } from "lucide-react";
import type { Disc } from "@shared/schema";

interface DiscCardProps {
  disc: Disc;
  isOwned?: boolean;
  isWishlist?: boolean;
}

export function DiscCard({ disc, isOwned = false, isWishlist = false }: DiscCardProps) {
  const [localOwned, setLocalOwned] = useState(isOwned);
  const [localWishlist, setLocalWishlist] = useState(isWishlist);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const toggleMutation = useMutation({
    mutationFn: async (data: { owned?: boolean; wishlist?: boolean }) => {
      await apiRequest("POST", "/api/my-collection/toggle", {
        discId: disc.id,
        ...data,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/my-collection"] });
      toast({
        title: "Colección actualizada",
        description: "Los cambios se guardaron correctamente",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "No se pudo actualizar la colección",
        variant: "destructive",
      });
    },
  });

  const handleToggleOwned = () => {
    const newOwned = !localOwned;
    setLocalOwned(newOwned);
    toggleMutation.mutate({ owned: newOwned });
  };

  const handleToggleWishlist = () => {
    const newWishlist = !localWishlist;
    setLocalWishlist(newWishlist);
    toggleMutation.mutate({ wishlist: newWishlist });
  };

  // Generate a gradient background based on the disc title
  const gradientClass = `bg-gradient-to-br ${
    disc.title.includes("Rosa")
      ? "from-burgundy-500 to-gold-500"
      : disc.title.includes("fuego")
      ? "from-gold-500 to-burgundy-500"
      : disc.title.includes("Penumbras")
      ? "from-burgundy-600 to-gold-400"
      : "from-burgundy-600 to-gold-600"
  }`;

  return (
    <Card className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
      <div className={`aspect-square ${gradientClass} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="absolute top-4 right-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleToggleWishlist}
            className="w-8 h-8 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all"
          >
            <Heart
              className={`w-4 h-4 ${
                localWishlist ? "fill-burgundy-600 text-burgundy-600" : "text-gray-400"
              }`}
            />
          </Button>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h3 className="font-display font-bold text-lg mb-2">{disc.title}</h3>
            <p className="text-sm opacity-90">{disc.year}</p>
          </div>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="mb-3">
          <h4 className="font-bold text-lg mb-1">{disc.title}</h4>
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">{disc.year}</p>
          {disc.trackCount && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
              {disc.trackCount} canciones
            </p>
          )}
          {disc.description && (
            <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2">
              {disc.description}
            </p>
          )}
        </div>
        
        <div className="flex gap-2">
          <Button
            onClick={handleToggleOwned}
            disabled={toggleMutation.isPending}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
              localOwned
                ? "bg-burgundy-600 hover:bg-burgundy-700 text-white"
                : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300"
            }`}
          >
            {localOwned ? (
              <>
                <Check className="w-4 h-4 mr-1" />
                En mi colección
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-1" />
                Tengo este disco
              </>
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="w-10 h-10 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg flex items-center justify-center"
          >
            <Info className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
