import { Link } from '@inertiajs/react';
import { ArrowLeft, UserPlus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import Layout from '@/layouts/layout';

export default function CreateNinja() {
    return (
        <Layout>
            <div className="mx-auto max-w-2xl">
                <div className="mb-6">
                    <Link href={route('ninjas.index')} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="h-4 w-4" />
                        Retour aux ninjas
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <UserPlus className="h-5 w-5" />
                            Créer un nouveau ninja
                        </CardTitle>
                        <CardDescription>Ajoutez un nouveau ninja à votre réseau</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form action="" className="space-y-4">
                            <div className="grid w-full gap-2">
                                <Label htmlFor="name">Nom du ninja</Label>
                                <Input type="text" id="name" />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label htmlFor="skill">Niveau de compétence</Label>
                                <Input type="number" id="skill" />
                            </div>

                            <div className="mt-8 flex gap-2">
                                <Button type="submit" className="flex-1">
                                    Créer le ninja
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href={route('ninjas.index')}>Annuler</Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </Layout>
    );
}
