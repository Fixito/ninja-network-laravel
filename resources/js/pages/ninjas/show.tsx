import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2, User } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import Layout from '@/layouts/layout';

interface Ninja {
    id: string;
    name: string;
}

interface ShowProps {
    ninja: Ninja;
}

export default function Show({ ninja }: ShowProps) {
    return (
        <Layout>
            <Head title={ninja.name} />

            <div className="space-y-6">
                <div>
                    <Link href="/ninjas" className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="h-4 w-4" />
                        Retour aux ninjas
                    </Link>
                    <div className="flex items-center justify-between">
                        <h1 className="text-3xl font-semibold">Détails du Ninja</h1>
                        <div className="space-x-2">
                            <Button variant="outline" size="sm">
                                <Edit className="mr-2 h-4 w-4" />
                                Modifier
                            </Button>
                            <Button variant="outline" size="sm">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Supprimer
                            </Button>
                        </div>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5" />
                            {ninja.name}
                        </CardTitle>
                        <CardDescription>Informations détaillées sur ce ninja</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">ID du Ninja</label>
                            <p className="text-lg">{ninja.id}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </Layout>
    );
}
