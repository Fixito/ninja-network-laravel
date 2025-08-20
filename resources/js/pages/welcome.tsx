import { Link } from '@inertiajs/react';

import { Button } from '@/components/ui/button';

export default function Welcome() {
    return (
        <main className="container mx-auto px-4 py-6">
            <h1 className="text-3xl font-semibold">Bienvenue sur Ninja Network</h1>
            <p className="mt-2 text-muted-foreground">Cliquez sur le bouton ci-dessous pour afficher la liste des ninjas.</p>
            <Button asChild>
                <Link href={route('ninjas.index')} className="mt-4">
                    Trouver des ninjas
                </Link>
            </Button>
        </main>
    );
}
