import { Link } from '@inertiajs/react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

import { buttonVariants } from '@/components/ui/button';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem } from '@/components/ui/pagination';

interface PaginationLink {
    url?: string;
    label: string;
    active: boolean;
}

interface LaravelPaginationProps {
    links: PaginationLink[];
    className?: string;
}

export default function LaravelPagination({ links, className }: LaravelPaginationProps) {
    if (links.length <= 3) return null;

    return (
        <Pagination className={className}>
            <PaginationContent>
                {links.map((link, index) => {
                    // Premier lien (Previous)
                    if (index === 0) {
                        return (
                            <PaginationItem key={index}>
                                {link.url ? (
                                    <Link
                                        href={link.url}
                                        preserveScroll
                                        className={cn(buttonVariants({ variant: 'ghost', size: 'default' }), 'gap-1 px-2.5 sm:pl-2.5')}
                                    >
                                        <ChevronLeftIcon className="h-4 w-4" />
                                        <span className="hidden sm:block">Previous</span>
                                    </Link>
                                ) : (
                                    <span
                                        className={cn(
                                            buttonVariants({ variant: 'ghost', size: 'default' }),
                                            'cursor-not-allowed gap-1 px-2.5 opacity-50 sm:pl-2.5',
                                        )}
                                    >
                                        <ChevronLeftIcon className="h-4 w-4" />
                                        <span className="hidden sm:block">Previous</span>
                                    </span>
                                )}
                            </PaginationItem>
                        );
                    }

                    // Dernier lien (Next)
                    if (index === links.length - 1) {
                        return (
                            <PaginationItem key={index}>
                                {link.url ? (
                                    <Link
                                        href={link.url}
                                        preserveScroll
                                        className={cn(buttonVariants({ variant: 'ghost', size: 'default' }), 'gap-1 px-2.5 sm:pr-2.5')}
                                    >
                                        <span className="hidden sm:block">Next</span>
                                        <ChevronRightIcon className="h-4 w-4" />
                                    </Link>
                                ) : (
                                    <span
                                        className={cn(
                                            buttonVariants({ variant: 'ghost', size: 'default' }),
                                            'cursor-not-allowed gap-1 px-2.5 opacity-50 sm:pr-2.5',
                                        )}
                                    >
                                        <span className="hidden sm:block">Next</span>
                                        <ChevronRightIcon className="h-4 w-4" />
                                    </span>
                                )}
                            </PaginationItem>
                        );
                    }

                    // Liens avec des points de suspension
                    if (link.label === '...') {
                        return (
                            <PaginationItem key={index}>
                                <PaginationEllipsis />
                            </PaginationItem>
                        );
                    }

                    // Liens de pages normales
                    return (
                        <PaginationItem key={index}>
                            {link.url ? (
                                <Link
                                    href={link.url}
                                    preserveScroll
                                    className={cn(
                                        buttonVariants({
                                            variant: link.active ? 'default' : 'ghost',
                                            size: 'icon',
                                        }),
                                        link.active && 'bg-primary text-primary-foreground hover:bg-primary/90',
                                    )}
                                    aria-current={link.active ? 'page' : undefined}
                                >
                                    {link.label}
                                </Link>
                            ) : (
                                <span
                                    className={cn(
                                        buttonVariants({
                                            variant: link.active ? 'default' : 'ghost',
                                            size: 'icon',
                                        }),
                                        link.active && 'bg-primary text-primary-foreground',
                                    )}
                                    aria-current={link.active ? 'page' : undefined}
                                >
                                    {link.label}
                                </span>
                            )}
                        </PaginationItem>
                    );
                })}
            </PaginationContent>
        </Pagination>
    );
}
