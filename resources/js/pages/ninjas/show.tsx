import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Building, MapPin, Trash2, User } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';

import Layout from '@/layouts/layout';

import { type Ninja } from '@/types/ninja';

interface ShowProps {
    ninja: Ninja;
}

export default function Show({ ninja }: ShowProps) {
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const { id, name, skill, bio, dojo } = ninja;
    const { name: dojoName, location: dojoLocation, description: dojoDescription } = dojo || {};

    const handleDelete = () => {
        setIsDeleting(true);

        router.delete(route('ninjas.destroy', id), {
            onError: () => {
                toast.error('Erreur lors de la suppression du ninja');
                setIsDeleting(false);
                setIsDeleteDialogOpen(false);
            },
        });
    };

    return (
        <Layout>
            <Head title={name} />

            <div className="space-y-6">
                <div>
                    <Link
                        href={route('ninjas.index')}
                        className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Retour aux ninjas
                    </Link>
                    <div className="flex items-center justify-between">
                        <h1 className="text-3xl font-semibold">Détails du Ninja</h1>
                        <div className="space-x-2">
                            {/* <Button variant="outline" size="sm">
                                <Edit className="mr-2 h-4 w-4" />
                                Modifier
                            </Button> */}
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setIsDeleteDialogOpen(true)}
                                className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950 dark:hover:text-red-300"
                            >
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
                            {name}
                        </CardTitle>
                        <CardDescription>Informations détaillées sur ce ninja</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-muted-foreground">ID du Ninja</label>
                            <p className="text-lg">{id}</p>
                        </div>

                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label
                                    className={`text-sm font-medium ${
                                        skill > 70
                                            ? 'text-emerald-600 dark:text-emerald-400'
                                            : skill > 50
                                              ? 'text-blue-600 dark:text-blue-400'
                                              : 'text-gray-600 dark:text-gray-400'
                                    }`}
                                >
                                    Niveau de compétence
                                </label>
                                <span
                                    className={`text-sm font-semibold ${
                                        skill > 70
                                            ? 'text-emerald-600 dark:text-emerald-400'
                                            : skill > 50
                                              ? 'text-blue-600 dark:text-blue-400'
                                              : 'text-gray-600 dark:text-gray-400'
                                    }`}
                                >
                                    {skill}/100
                                </span>
                            </div>
                            <Progress
                                value={skill}
                                className={`h-3 ${
                                    skill > 70 ? '[&>div]:bg-emerald-500' : skill > 50 ? '[&>div]:bg-blue-500' : '[&>div]:bg-gray-500'
                                }`}
                            />
                            <div className="mt-1 flex justify-end">
                                <span
                                    className={`text-xs font-medium ${
                                        skill > 70
                                            ? 'text-emerald-600 dark:text-emerald-400'
                                            : skill > 50
                                              ? 'text-blue-600 dark:text-blue-400'
                                              : 'text-gray-600 dark:text-gray-400'
                                    }`}
                                >
                                    {skill > 70 ? 'Expert' : skill > 50 ? 'Intermédiaire' : 'Débutant'}
                                </span>
                            </div>
                        </div>

                        {bio && (
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Biographie</label>
                                <p className="mt-1 text-base leading-relaxed">{bio}</p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Section Dojo */}
                {dojo && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Building className="h-5 w-5" />
                                Dojo d'appartenance
                            </CardTitle>
                            <CardDescription>Informations sur le dojo de {name}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Nom du Dojo</label>
                                <p className="text-lg font-semibold">{dojoName}</p>
                            </div>

                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    Localisation
                                </label>
                                <p className="text-base">{dojoLocation}</p>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Description</label>
                                <p className="mt-1 text-base leading-relaxed">{dojoDescription}</p>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Supprimer le ninja</DialogTitle>
                        <DialogDescription>
                            Êtes-vous sûr de vouloir supprimer <span className="font-semibold">{name}</span> ? Cette action est irréversible.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} disabled={isDeleting}>
                            Annuler
                        </Button>
                        <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
                            <Trash2 className="mr-2 h-4 w-4" />
                            {isDeleting ? 'Suppression...' : 'Supprimer'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </Layout>
    );
}
