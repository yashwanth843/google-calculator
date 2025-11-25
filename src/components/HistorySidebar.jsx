import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, RotateCcw } from 'lucide-react';

const HistorySidebar = ({ isOpen, onClose, history, onRestore, onClearHistory }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/20 backdrop-blur-sm z-10"
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="absolute right-0 top-0 bottom-0 w-64 bg-[#1a1a2e]/95 border-l border-white/10 p-4 z-20 shadow-2xl flex flex-col"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2 text-indigo-300">
                                <Clock size={18} />
                                <span className="font-medium">History</span>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-1 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
                            {history.length === 0 ? (
                                <div className="text-center text-gray-500 text-sm py-8">
                                    No calculations yet
                                </div>
                            ) : (
                                history.map((item, index) => (
                                    <motion.button
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        onClick={() => onRestore(item)}
                                        className="w-full text-right p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all group"
                                    >
                                        <div className="text-gray-400 text-xs mb-1 font-mono truncate">
                                            {item.expression}
                                        </div>
                                        <div className="text-indigo-200 font-medium text-lg">
                                            = {item.result}
                                        </div>
                                    </motion.button>
                                ))
                            )}
                        </div>

                        {history.length > 0 && (
                            <button
                                onClick={onClearHistory}
                                className="mt-4 flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300 text-sm transition-colors"
                            >
                                <RotateCcw size={14} />
                                Clear History
                            </button>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default HistorySidebar;
