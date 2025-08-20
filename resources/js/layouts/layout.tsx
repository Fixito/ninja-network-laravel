import Navbar from '@/components/navbar';

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <>
            <Navbar />

            <main className="container mx-auto px-4">{children}</main>
        </>
    );
}
