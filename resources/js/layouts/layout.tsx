import Navbar from '@/components/navbar';
import { Toaster } from '@/components/ui/sonner';

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <>
            <Navbar />

            <main className="container mx-auto px-4">{children}</main>

            <Toaster richColors />
        </>
    );
}
