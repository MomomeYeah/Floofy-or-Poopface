import { X, Heart } from 'lucide-react';

interface ActionButtonsProps {
    onSwipeLeft: () => void;
    onSwipeRight: () => void;
    disabled?: boolean;
}

export function ActionButtons({ onSwipeLeft, onSwipeRight, disabled }: ActionButtonsProps) {
    return (
        <div className="flex items-center justify-center gap-8 pt-6">
            <button
                onClick={onSwipeLeft}
                disabled={disabled}
                className="group flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg transition-transform hover:scale-110 active:scale-95 disabled:opacity-50"
                aria-label="Poop Face"
            >
                <X className="h-8 w-8 text-red-500 transition-colors group-hover:text-red-600" />
            </button>

            <button
                onClick={onSwipeRight}
                disabled={disabled}
                className="group flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg transition-transform hover:scale-110 active:scale-95 disabled:opacity-50"
                aria-label="Floofy"
            >
                <Heart className="h-8 w-8 text-green-500 fill-green-500 transition-colors group-hover:text-green-600" />
            </button>
        </div>
    );
}
