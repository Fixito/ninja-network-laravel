import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2, User } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

import Layout from '@/layouts/layout';

interface Ninja {
    id: string;
    name: string;
    skill: number;
    bio: string;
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

                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label
                                    className={`text-sm font-medium ${
                                        ninja.skill > 70
                                            ? 'text-emerald-600 dark:text-emerald-400'
                                            : ninja.skill > 50
                                              ? 'text-blue-600 dark:text-blue-400'
                                              : 'text-gray-600 dark:text-gray-400'
                                    }`}
                                >
                                    Niveau de compétence
                                </label>
                                <span
                                    className={`text-sm font-semibold ${
                                        ninja.skill > 70
                                            ? 'text-emerald-600 dark:text-emerald-400'
                                            : ninja.skill > 50
                                              ? 'text-blue-600 dark:text-blue-400'
                                              : 'text-gray-600 dark:text-gray-400'
                                    }`}
                                >
                                    {ninja.skill}/100
                                </span>
                            </div>
                            <Progress
                                value={ninja.skill}
                                className={`h-3 ${
                                    ninja.skill > 70 ? '[&>div]:bg-emerald-500' : ninja.skill > 50 ? '[&>div]:bg-blue-500' : '[&>div]:bg-gray-500'
                                }`}
                            />
                            <div className="mt-1 flex justify-end">
                                <span
                                    className={`text-xs font-medium ${
                                        ninja.skill > 70
                                            ? 'text-emerald-600 dark:text-emerald-400'
                                            : ninja.skill > 50
                                              ? 'text-blue-600 dark:text-blue-400'
                                              : 'text-gray-600 dark:text-gray-400'
                                    }`}
                                >
                                    {ninja.skill > 70 ? 'Expert' : ninja.skill > 50 ? 'Intermédiaire' : 'Débutant'}
                                </span>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-muted-foreground">Biographie</label>
                            <p className="mt-1 text-base leading-relaxed">{ninja.bio}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </Layout>
    );
}
