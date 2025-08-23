import { Link } from '@inertiajs/react';
import { Plus, User } from 'lucide-react';

import LaravelPagination from '@/components/laravel-pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import Layout from '@/layouts/layout';

interface Ninja {
    id: string;
    name: string;
    skill: number;
}

interface PaginatedNinjas {
    data: Ninja[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
    next_page_url?: string;
    prev_page_url?: string;
    links: {
        url?: string;
        label: string;
        active: boolean;
    }[];
}

interface Props {
    ninjas: PaginatedNinjas;
}

export default function Index({ ninjas }: Props) {
    return (
        <Layout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-semibold">Ninjas disponibles</h1>
                        <p className="text-muted-foreground">Découvrez tous les ninjas de votre réseau</p>
                    </div>
                    <Button asChild>
                        <Link href={route('ninjas.create')} className="inline-flex items-center gap-2">
                            <Plus className="h-4 w-4" />
                            Créer un ninja
                        </Link>
                    </Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {ninjas.data.map(({ id, name, skill }) => {
                        const isHighlighted = skill && skill > 70;

                        return (
                            <Card
                                key={id}
                                className={`transition-all hover:shadow-md ${
                                    isHighlighted
                                        ? 'border-emerald-300 bg-emerald-50 ring-1 ring-emerald-200/50 dark:border-emerald-700 dark:bg-emerald-950/40 dark:ring-emerald-800/50'
                                        : ''
                                }`}
                            >
                                <CardHeader className="pb-3">
                                    <CardTitle className="flex items-center gap-2">
                                        <User className="h-5 w-5" />
                                        {name}
                                    </CardTitle>
                                </CardHeader>

                                <CardContent>
                                    <Button variant="outline" size="sm" asChild className="w-full">
                                        <Link href={route('ninjas.show', id)}>Voir les détails</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {ninjas.data.length === 0 && (
                    <Card className="py-12 text-center">
                        <CardHeader>
                            <CardTitle>Aucun ninja trouvé</CardTitle>
                            <CardDescription>Commencez par créer votre premier ninja !</CardDescription>
                        </CardHeader>

                        <CardContent>
                            <Button asChild>
                                <Link href={route('ninjas.create')} className="inline-flex items-center gap-2">
                                    <Plus className="h-4 w-4" />
                                    Créer un ninja
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {ninjas.total > ninjas.per_page && (
                    <div className="space-y-4">
                        <div className="text-center text-sm text-muted-foreground">
                            Affichage de {ninjas.from} à {ninjas.to} sur {ninjas.total} ninjas
                        </div>
                        <LaravelPagination links={ninjas.links} />
                    </div>
                )}
            </div>
        </Layout>
    );
}
