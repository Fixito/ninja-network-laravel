import { Link } from '@inertiajs/react';

export default function Navbar() {
    return (
        <header>
            <nav>
                <div className="container mx-auto flex h-16 items-center justify-between px-4">
                    <div>
                        <span className="text-2xl font-semibold text-emerald-600 dark:text-emerald-500">Ninja Network</span>
                    </div>
                    <ul className="flex gap-4">
                        <li>
                            <Link href={route('ninjas.index')} className="hover:underline">
                                Ninjas
                            </Link>
                        </li>
                        <li>
                            <Link href={route('ninjas.create')} className="hover:underline">
                                Créer un ninja
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}
