'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import apiClient from '@/lib/api-client';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Filter } from 'lucide-react';

export default function MarketplacePage() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const searchParams = useSearchParams();
  const category = searchParams.get('category');

  useEffect(() => {
    fetchAssets();
  }, [category, search]);

  const fetchAssets = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (category) params.append('category', category);
      if (search) params.append('search', search);
      
      const response = await apiClient.get(`/api/assets?${params}`);
      setAssets(response.data.data);
    } catch (error) {
      console.error('Error fetching assets:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Marketplace</h1>
        <p className="text-muted-foreground mb-6">
          Découvrez des actifs numériques de qualité créés par des professionnels
        </p>

        {/* Search and Filter */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <Label htmlFor="search" className="sr-only">Rechercher</Label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Rechercher des actifs..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filtres
          </Button>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={!category ? 'default' : 'outline'}
            asChild
            size="sm"
          >
            <Link href="/marketplace">Tous</Link>
          </Button>
          <Button
            variant={category === 'MODEL_3D' ? 'default' : 'outline'}
            asChild
            size="sm"
          >
            <Link href="/marketplace?category=MODEL_3D">Modèles 3D</Link>
          </Button>
          <Button
            variant={category === 'CODE_SNIPPET' ? 'default' : 'outline'}
            asChild
            size="sm"
          >
            <Link href="/marketplace?category=CODE_SNIPPET">Code Snippets</Link>
          </Button>
          <Button
            variant={category === 'NOTION_TEMPLATE' ? 'default' : 'outline'}
            asChild
            size="sm"
          >
            <Link href="/marketplace?category=NOTION_TEMPLATE">Templates Notion</Link>
          </Button>
        </div>
      </div>

      {/* Assets Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <div className="h-48 bg-muted" />
              <CardHeader>
                <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : assets.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Aucun actif trouvé</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {assets.map((asset: any) => (
            <Card key={asset.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48 bg-muted">
                {asset.thumbnailUrl && (
                  <Image
                    src={asset.thumbnailUrl}
                    alt={asset.title}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              <CardHeader>
                <CardTitle className="line-clamp-1">{asset.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {asset.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">
                    {formatPrice(Number(asset.price))}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {asset.category}
                  </span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={`/marketplace/${asset.id}`}>Voir Détails</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
