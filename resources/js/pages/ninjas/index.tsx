import { Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useEffect } from 'react';
import { toast } from 'sonner';

import LaravelPagination from '@/components/laravel-pagination';
import NinjaCard from '@/components/ninja-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import Layout from '@/layouts/layout';

import { type PaginatedNinjas } from '@/types/ninja';

interface Props {
    ninjas: PaginatedNinjas;
    flash?: {
        success?: string;
        error?: string;
    };
}

export default function Index({ ninjas, flash }: Props) {
    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
    }, [flash]);

    return (
        <Layout>
            <div className="flex min-h-[calc(100dvh-4rem)] flex-col space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold">Ninjas disponibles</h1>
                        <p className="text-sm text-muted-foreground">Découvrez tous les ninjas de votre réseau</p>
                    </div>
                    <Button asChild size="sm">
                        <Link href={route('ninjas.create')} className="inline-flex items-center gap-2">
                            <Plus className="h-4 w-4" />
                            Créer un ninja
                        </Link>
                    </Button>
                </div>

                <div className="flex flex-1 flex-col">
                    <div className="grid flex-1 auto-rows-[11rem] gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {ninjas.data.map((ninja) => (
                            <NinjaCard key={ninja.id} ninja={ninja} />
                        ))}
                    </div>

                    {ninjas.data.length === 0 && (
                        <div className="flex flex-1 items-center justify-center">
                            <Card className="py-8 text-center">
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
                        </div>
                    )}
                </div>

                {ninjas.total > ninjas.per_page && (
                    <div className="mt-auto space-y-2 pb-4">
                        <div className="text-center text-xs text-muted-foreground">
                            Affichage de {ninjas.from} à {ninjas.to} sur {ninjas.total} ninjas
                        </div>
                        <LaravelPagination links={ninjas.links} />
                    </div>
                )}
            </div>
        </Layout>
    );
}
