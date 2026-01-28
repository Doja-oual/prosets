'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@auth0/nextjs-auth0/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import apiClient from '@/lib/api-client';
import { formatPrice, formatDate } from '@/lib/utils';
import Link from 'next/link';
import { Download, Package, ShoppingBag } from 'lucide-react';

export default function DashboardPage() {
  const { user, isLoading } = useUser();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await apiClient.get('/api/orders');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (orderId: string) => {
    try {
      const response = await apiClient.get(`/api/orders/${orderId}/download`);
      window.open(response.data.downloadUrl, '_blank');
    } catch (error) {
      console.error('Error generating download link:', error);
    }
  };

  if (isLoading || loading) {
    return <div className="container py-8">Chargement...</div>;
  }

  if (!user) {
    return (
      <div className="container py-8 text-center">
        <p className="mb-4">Vous devez être connecté pour accéder au dashboard</p>
        <Button asChild>
          <Link href="/api/auth/login">Se connecter</Link>
        </Button>
      </div>
    );
  }

  const paidOrders = orders.filter((o: any) => o.status === 'PAID');
  const totalSpent = paidOrders.reduce((sum: number, o: any) => sum + Number(o.totalAmount), 0);

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Mon Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Achats</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{paidOrders.length}</div>
            <p className="text-xs text-muted-foreground">
              Actifs achetés
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Montant Total</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPrice(totalSpent)}</div>
            <p className="text-xs text-muted-foreground">
              Dépensé sur la plateforme
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Téléchargements</CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {paidOrders.reduce((sum: number, o: any) => sum + o.downloadCount, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              Fichiers téléchargés
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Orders */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">Tous</TabsTrigger>
          <TabsTrigger value="paid">Payés</TabsTrigger>
          <TabsTrigger value="pending">En attente</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {orders.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-muted-foreground mb-4">
                  Vous n'avez pas encore d'achats
                </p>
                <Button asChild>
                  <Link href="/marketplace">Explorer le Catalogue</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            orders.map((order: any) => (
              <Card key={order.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{order.asset.title}</CardTitle>
                      <CardDescription>
                        Commandé le {formatDate(order.createdAt)}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">
                        {formatPrice(Number(order.totalAmount))}
                      </p>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          order.status === 'PAID'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                {order.status === 'PAID' && (
                  <CardContent>
                    <Button onClick={() => handleDownload(order.id)}>
                      <Download className="mr-2 h-4 w-4" />
                      Télécharger
                    </Button>
                    <p className="text-xs text-muted-foreground mt-2">
                      Téléchargé {order.downloadCount} fois
                    </p>
                  </CardContent>
                )}
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="paid" className="space-y-4">
          {paidOrders.map((order: any) => (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{order.asset.title}</CardTitle>
                    <CardDescription>
                      Commandé le {formatDate(order.createdAt)}
                    </CardDescription>
                  </div>
                  <p className="text-2xl font-bold">
                    {formatPrice(Number(order.totalAmount))}
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <Button onClick={() => handleDownload(order.id)}>
                  <Download className="mr-2 h-4 w-4" />
                  Télécharger
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {orders
            .filter((o: any) => o.status === 'PENDING')
            .map((order: any) => (
              <Card key={order.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{order.asset.title}</CardTitle>
                      <CardDescription>
                        Commandé le {formatDate(order.createdAt)}
                      </CardDescription>
                    </div>
                    <p className="text-2xl font-bold">
                      {formatPrice(Number(order.totalAmount))}
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    En attente de paiement...
                  </p>
                </CardContent>
              </Card>
            ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
