import { motion, AnimatePresence } from 'framer-motion';

interface PoopFaceModalProps {
    isOpen: boolean;
    onContinue: () => void;
}

export function PoopFaceModal({ isOpen, onContinue }: PoopFaceModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl"
                    >
                        <div className="mb-4 text-6xl">💩</div>
                        <h2 className="mb-2 text-3xl font-black text-slate-900">Wait a minute...</h2>
                        <p className="mb-8 text-xl font-medium text-slate-600">This is a poop face!</p>
                        <button
                            onClick={onContinue}
                            className="w-full rounded-full bg-slate-900 py-4 text-xl font-bold text-white transition-transform hover:scale-105 active:scale-95 shadow-lg"
                        >
                            Continue
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
