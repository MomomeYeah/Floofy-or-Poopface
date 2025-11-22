import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Dog } from '@/lib/data';
import { DogCard } from './DogCard';
import { useState } from 'react';

interface SwipeableCardProps {
    dog: Dog;
    onSwipe: (direction: 'left' | 'right') => void;
    active: boolean;
}

export function SwipeableCard({ dog, onSwipe, active }: SwipeableCardProps) {
    const [exitX, setExitX] = useState<number | null>(null);

    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-15, 15]);
    const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

    const floofyOpacity = useTransform(x, [20, 100], [0, 1]);
    const poopFaceOpacity = useTransform(x, [-100, -20], [1, 0]);

    const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if (info.offset.x > 100) {
            setExitX(200);
            onSwipe('right');
        } else if (info.offset.x < -100) {
            setExitX(-200);
            onSwipe('left');
        }
    };

    if (!active) return null;

    return (
        <motion.div
            style={{ x, rotate, opacity }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            animate={exitX ? { x: exitX * 5, opacity: 0 } : { x: 0, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
        >
            <DogCard dog={dog} />

            {/* Swipe Indicators */}
            <motion.div
                style={{ opacity: floofyOpacity }}
                className="absolute top-8 left-8 -rotate-12 border-4 border-green-500 rounded-lg px-4 py-2 text-4xl font-bold text-green-500 bg-black/20 backdrop-blur-sm"
            >
                FLOOFY
            </motion.div>

            <motion.div
                style={{ opacity: poopFaceOpacity }}
                className="absolute top-8 right-8 rotate-12 border-4 border-red-500 rounded-lg px-4 py-2 text-4xl font-bold text-red-500 bg-black/20 backdrop-blur-sm"
            >
                POOP FACE
            </motion.div>
        </motion.div>
    );
}
