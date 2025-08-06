import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Users, Music, FileCheck, Settings, Trash2, Check, X } from "lucide-react";
import type { User, DiscRequest, Disc } from "@shared/schema";

export default function AdminDashboard() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<"users" | "requests" | "discs">("users");

  // Redirect if not authenticated or not admin
  useEffect(() => {
    if (!isLoading && (!isAuthenticated || (user && (user as any).role !== "admin"))) {
      toast({
        title: "Access Denied",
        description: "You need admin privileges to access this page.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
    }
  }, [isAuthenticated, isLoading, user, toast]);

  // Fetch all users
  const { data: users = [], isLoading: usersLoading } = useQuery<User[]>({
    queryKey: ["/api/admin/users"],
    enabled: (user as any)?.role === "admin",
  });

  // Fetch all disc requests
  const { data: discRequests = [], isLoading: requestsLoading } = useQuery<(DiscRequest & { requester: User })[]>({
    queryKey: ["/api/admin/disc-requests"],
    enabled: (user as any)?.role === "admin",
  });

  // Fetch all discs
  const { data: discs = [], isLoading: discsLoading } = useQuery<Disc[]>({
    queryKey: ["/api/admin/discs"],
    enabled: (user as any)?.role === "admin",
  });

  // Update user role mutation
  const updateUserRoleMutation = useMutation({
    mutationFn: async ({ userId, role, isActive }: { userId: string; role: string; isActive: boolean }) => {
      await apiRequest(`/api/admin/users/${userId}`, "PUT", { role, isActive });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({
        title: "Success",
        description: "User role updated successfully",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "Session expired. Please log in again.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update user role",
        variant: "destructive",
      });
    },
  });

  // Review disc request mutation
  const reviewDiscRequestMutation = useMutation({
    mutationFn: async ({ requestId, status, adminNotes }: { requestId: string; status: string; adminNotes?: string }) => {
      await apiRequest(`/api/admin/disc-requests/${requestId}`, "PUT", { status, adminNotes });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/disc-requests"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/discs"] });
      toast({
        title: "Success",
        description: "Disc request reviewed successfully",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "Session expired. Please log in again.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to review disc request",
        variant: "destructive",
      });
    },
  });

  // Delete disc request mutation
  const deleteDiscRequestMutation = useMutation({
    mutationFn: async (requestId: string) => {
      await apiRequest(`/api/admin/disc-requests/${requestId}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/disc-requests"] });
      toast({
        title: "Success",
        description: "Disc request deleted successfully",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "Session expired. Please log in again.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to delete disc request",
        variant: "destructive",
      });
    },
  });

  // Delete disc mutation
  const deleteDiscMutation = useMutation({
    mutationFn: async (discId: string) => {
      await apiRequest(`/api/admin/discs/${discId}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/discs"] });
      toast({
        title: "Success",
        description: "Disc deleted successfully",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "Session expired. Please log in again.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to delete disc",
        variant: "destructive",
      });
    },
  });

  if (isLoading || (user && (user as any).role !== "admin")) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Checking access permissions...</p>
        </div>
      </div>
    );
  }

  const handleUserRoleUpdate = (userId: string, newRole: string, currentIsActive: boolean | null) => {
    updateUserRoleMutation.mutate({
      userId,
      role: newRole,
      isActive: currentIsActive ?? true,
    });
  };

  const handleUserStatusToggle = (userId: string, currentRole: string | null, newIsActive: boolean) => {
    updateUserRoleMutation.mutate({
      userId,
      role: currentRole ?? "user",
      isActive: newIsActive,
    });
  };

  const handleRequestReview = (requestId: string, status: "approved" | "rejected", adminNotes?: string) => {
    reviewDiscRequestMutation.mutate({
      requestId,
      status,
      adminNotes,
    });
  };

  const pendingRequests = discRequests.filter((r: DiscRequest) => r.status === "pending");
  const reviewedRequests = discRequests.filter((r: DiscRequest) => r.status !== "pending");

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 dark:from-gray-950 dark:to-gray-900">
      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage users, permissions, and the Sandro de América collection
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-4 mb-8">
          <Button
            variant={activeTab === "users" ? "default" : "outline"}
            onClick={() => setActiveTab("users")}
            className="flex items-center space-x-2"
          >
            <Users className="h-4 w-4" />
            <span>Users ({users.length})</span>
          </Button>
          <Button
            variant={activeTab === "requests" ? "default" : "outline"}
            onClick={() => setActiveTab("requests")}
            className="flex items-center space-x-2"
          >
            <FileCheck className="h-4 w-4" />
            <span>Disc Requests ({pendingRequests.length} pending)</span>
          </Button>
          <Button
            variant={activeTab === "discs" ? "default" : "outline"}
            onClick={() => setActiveTab("discs")}
            className="flex items-center space-x-2"
          >
            <Music className="h-4 w-4" />
            <span>Master Catalog ({discs.length})</span>
          </Button>
        </div>

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              User Management
            </h2>
            {usersLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600 mx-auto"></div>
              </div>
            ) : (
              <div className="grid gap-4">
                {users.map((u: User) => (
                  <Card key={u.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          {u.profileImageUrl && (
                            <img
                              src={u.profileImageUrl}
                              alt={`${u.firstName || ''} ${u.lastName || ''}`}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                          )}
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white">
                              {u.firstName} {u.lastName}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{u.email}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant={u.role === "admin" ? "destructive" : "secondary"}>
                                {u.role}
                              </Badge>
                              <Badge variant={u.isActive ? "default" : "outline"}>
                                {u.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Select
                            value={u.role || "user"}
                            onValueChange={(value) => handleUserRoleUpdate(u.id, value, u.isActive)}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="user">User</SelectItem>
                              <SelectItem value="admin">Admin</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button
                            variant={u.isActive ? "destructive" : "default"}
                            size="sm"
                            onClick={() => handleUserStatusToggle(u.id, u.role, !u.isActive)}
                          >
                            {u.isActive ? "Deactivate" : "Activate"}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Disc Requests Tab */}
        {activeTab === "requests" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Disc Requests Management
            </h2>
            
            {/* Pending Requests */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Pending Requests ({pendingRequests.length})
              </h3>
              {requestsLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600 mx-auto"></div>
                </div>
              ) : pendingRequests.length === 0 ? (
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur">
                  <CardContent className="p-6 text-center">
                    <p className="text-gray-600 dark:text-gray-400">No pending requests</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {pendingRequests.map((request: DiscRequest & { requester: User }) => (
                    <Card key={request.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{request.title}</CardTitle>
                          <Badge variant="outline">Pending</Badge>
                        </div>
                        <CardDescription>
                          Requested by {request.requester.firstName} {request.requester.lastName}
                          {request.year && ` • ${request.year}`}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {request.description && (
                          <p className="text-gray-600 dark:text-gray-400 mb-4">{request.description}</p>
                        )}
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            onClick={() => handleRequestReview(request.id, "approved")}
                            disabled={reviewDiscRequestMutation.isPending}
                          >
                            <Check className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleRequestReview(request.id, "rejected", "Request denied by admin")}
                            disabled={reviewDiscRequestMutation.isPending}
                          >
                            <X className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => deleteDiscRequestMutation.mutate(request.id)}
                            disabled={deleteDiscRequestMutation.isPending}
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            Delete
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Reviewed Requests */}
            {reviewedRequests.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Reviewed Requests ({reviewedRequests.length})
                </h3>
                <div className="grid gap-4">
                  {reviewedRequests.slice(0, 10).map((request: DiscRequest & { requester: User }) => (
                    <Card key={request.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{request.title}</CardTitle>
                          <Badge variant={request.status === "approved" ? "default" : "destructive"}>
                            {request.status}
                          </Badge>
                        </div>
                        <CardDescription>
                          Requested by {request.requester.firstName} {request.requester.lastName}
                          {request.year && ` • ${request.year}`}
                        </CardDescription>
                      </CardHeader>
                      {request.adminNotes && (
                        <CardContent>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            <strong>Admin Notes:</strong> {request.adminNotes}
                          </p>
                        </CardContent>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Discs Tab */}
        {activeTab === "discs" && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Master Disc Catalog
            </h2>
            {discsLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600 mx-auto"></div>
              </div>
            ) : (
              <div className="grid gap-4">
                {discs.map((disc: Disc) => (
                  <Card key={disc.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{disc.title}</CardTitle>
                        <div className="flex items-center space-x-2">
                          <Badge variant={disc.isApproved ? "default" : "secondary"}>
                            {disc.isApproved ? "Approved" : "Pending"}
                          </Badge>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => deleteDiscMutation.mutate(disc.id)}
                            disabled={deleteDiscMutation.isPending}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <CardDescription>
                        {disc.year} • {disc.trackCount} tracks
                      </CardDescription>
                    </CardHeader>
                    {disc.description && (
                      <CardContent>
                        <p className="text-gray-600 dark:text-gray-400">{disc.description}</p>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}