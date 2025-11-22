import Image from 'next/image';
import { Dog } from '@/lib/data';

interface DogCardProps {
    dog: Dog;
}

export function DogCard({ dog }: DogCardProps) {
    return (
        <div className="relative h-full w-full select-none overflow-hidden rounded-[2.5rem] bg-white shadow-2xl p-2">
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-gray-50">
                <Image
                    src={dog.image}
                    alt={dog.name}
                    fill
                    className="object-contain pointer-events-none"
                    priority
                    sizes="(max-width: 768px) 100vw, 400px"
                />
            </div>
        </div>
    );
}
