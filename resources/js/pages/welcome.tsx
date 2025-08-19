import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <h1>Welcome to the Ninja Network</h1>
            <p>Click the button below to view the list of ninjas</p>
            <Button asChild>
                <Link href="#">Find Ninjas!</Link>
            </Button>
        </>
    );
}
