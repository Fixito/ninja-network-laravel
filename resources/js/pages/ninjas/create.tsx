import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from '@inertiajs/react';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

import Layout from '@/layouts/layout';

interface Dojo {
    id: number;
    name: string;
    location: string;
}

interface CreateNinjaProps {
    dojos: Dojo[];
}

const ninjaFormSchema = z.object({
    name: z.string().min(1, 'Le nom du ninja est requis').min(2, 'Le nom doit contenir au moins 2 caractères'),
    skill: z.number().min(0, 'Le niveau de compétence doit être au minimum 0').max(100, 'Le niveau de compétence ne peut pas dépasser 100'),
    bio: z.string().optional(),
    dojo_id: z.string().min(1, 'Veuillez sélectionner un dojo'),
});

type NinjaFormData = z.infer<typeof ninjaFormSchema>;

export default function CreateNinja({ dojos }: CreateNinjaProps) {
    const form = useForm<NinjaFormData>({
        resolver: zodResolver(ninjaFormSchema),
        defaultValues: {
            name: '',
            skill: 0,
            bio: '',
            dojo_id: '',
        },
    });

    const onSubmit = (data: NinjaFormData) => {
        router.post(route('ninjas.store'), data, {
            onError: (errors) => {
                Object.keys(errors).forEach((key) => {
                    form.setError(key as keyof NinjaFormData, {
                        message: errors[key],
                    });
                });
            },
        });
    };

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
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nom du ninja</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Entrez le nom du ninja" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="skill"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Niveau de compétence (0-100)</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    placeholder="Niveau de 0 à 100"
                                                    {...field}
                                                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="bio"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Biographie (optionnel)</FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    placeholder="Décrivez les compétences et l'histoire de ce ninja..."
                                                    className="min-h-[100px]"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="dojo_id"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Dojo</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Sélectionnez un dojo" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {dojos.map((dojo) => (
                                                        <SelectItem key={dojo.id} value={dojo.id.toString()}>
                                                            {dojo.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="mt-8 flex gap-2">
                                    <Button type="submit" className="flex-1" disabled={form.formState.isSubmitting}>
                                        {form.formState.isSubmitting ? 'Création...' : 'Créer le ninja'}
                                    </Button>
                                    <Button variant="outline" asChild>
                                        <Link href={route('ninjas.index')}>Annuler</Link>
                                    </Button>
                                </div>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </Layout>
    );
}
