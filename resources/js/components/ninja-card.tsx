import { Link } from '@inertiajs/react';
import { MapPin, User } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

import { type Ninja } from '@/types/ninja';

interface NinjaCardProps {
    ninja: Ninja;
}

export default function NinjaCard({ ninja }: NinjaCardProps) {
    const { id, name, skill, dojo } = ninja;

    const isHighlighted = skill && skill > 70;

    return (
        <Card
            className={`transition-all hover:shadow-md ${
                isHighlighted
                    ? 'border-emerald-300 bg-emerald-50 ring-1 ring-emerald-200/50 dark:border-emerald-700 dark:bg-emerald-950/40 dark:ring-emerald-800/50'
                    : ''
            }`}
        >
            <CardHeader className="flex-1 pb-2">
                <CardTitle className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4" />
                    {name}
                </CardTitle>
                {dojo && (
                    <CardDescription className="flex items-center gap-2 text-xs">
                        <MapPin className="h-3 w-3" />
                        Dojo {dojo.name}
                    </CardDescription>
                )}
            </CardHeader>

            <CardFooter className="mt-auto pt-2">
                <Button variant="outline" asChild className="w-full text-xs">
                    <Link href={route('ninjas.show', id)}>Voir les détails</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
