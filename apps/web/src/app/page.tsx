import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ShoppingBag, Package, TrendingUp, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl mb-6">
            Marketplace d'Actifs Numériques
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Découvrez et achetez des modèles 3D, templates Notion et code snippets de haute qualité créés par des professionnels.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/marketplace">Explorer le Catalogue</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/sell">Commencer à Vendre</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Pourquoi Choisir Notre Marketplace ?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Sécurisé</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Paiements sécurisés via Stripe et accès aux fichiers protégé par des liens temporaires.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Package className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Qualité Premium</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Tous les actifs sont vérifiés pour garantir une qualité professionnelle.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Revenus Passifs</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Vendeurs, générez des revenus passifs en vendant vos créations numériques.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <ShoppingBag className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Accès Instantané</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Téléchargez vos achats immédiatement après le paiement validé.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Prêt à Commencer ?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Rejoignez des milliers de créateurs et acheteurs sur notre plateforme.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link href="/api/auth/login">Créer un Compte Gratuit</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
