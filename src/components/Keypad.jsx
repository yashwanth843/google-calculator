import React from 'react';
import { motion } from 'framer-motion';
import { Delete, Divide, Equal, Minus, Plus, X, RotateCcw, Calculator } from 'lucide-react';
import { cn } from './Display';

const Button = ({ label, onClick, className, variant = 'default', icon: Icon }) => {
    const variants = {
        default: "bg-white/10 hover:bg-white/20 text-white",
        primary: "bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/30",
        secondary: "bg-white/5 hover:bg-white/10 text-indigo-200",
        danger: "bg-red-500/20 hover:bg-red-500/30 text-red-200",
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onClick(label)}
            className={cn(
                "relative flex items-center justify-center h-14 rounded-xl text-lg font-medium transition-colors outline-none focus:ring-2 focus:ring-indigo-500/50 select-none",
                variants[variant],
                className
            )}
        >
            {Icon ? <Icon size={20} /> : label}
        </motion.button>
    );
};

const Keypad = ({ onInput, onClear, onDelete, onEqual, onScientific, isScientific }) => {
    const standardKeys = [
        { label: 'C', onClick: onClear, variant: 'danger', className: "col-span-1" },
        { label: 'DEL', onClick: onDelete, icon: Delete, variant: 'secondary' },
        { label: '%', onClick: onInput, variant: 'secondary' },
        { label: '/', onClick: onInput, icon: Divide, variant: 'secondary' },

        { label: '7', onClick: onInput },
        { label: '8', onClick: onInput },
        { label: '9', onClick: onInput },
        { label: '*', onClick: onInput, icon: X, variant: 'secondary' },

        { label: '4', onClick: onInput },
        { label: '5', onClick: onInput },
        { label: '6', onClick: onInput },
        { label: '-', onClick: onInput, icon: Minus, variant: 'secondary' },

        { label: '1', onClick: onInput },
        { label: '2', onClick: onInput },
        { label: '3', onClick: onInput },
        { label: '+', onClick: onInput, icon: Plus, variant: 'secondary' },

        { label: 'sci', onClick: () => onScientific(!isScientific), icon: Calculator, variant: 'secondary', className: "text-xs" },
        { label: '0', onClick: onInput },
        { label: '.', onClick: onInput },
        { label: '=', onClick: onEqual, icon: Equal, variant: 'primary' },
    ];

    const scientificKeys = [
        { label: 'sin', onClick: onInput, variant: 'secondary' },
        { label: 'cos', onClick: onInput, variant: 'secondary' },
        { label: 'tan', onClick: onInput, variant: 'secondary' },
        { label: 'log', onClick: onInput, variant: 'secondary' },
        { label: 'ln', onClick: onInput, variant: 'secondary' },
        { label: '(', onClick: onInput, variant: 'secondary' },
        { label: ')', onClick: onInput, variant: 'secondary' },
        { label: '^', onClick: onInput, variant: 'secondary' },
        { label: 'sqrt', onClick: onInput, variant: 'secondary' },
        { label: 'pi', onClick: onInput, variant: 'secondary' },
    ];

    return (
        <div className="flex flex-col gap-4">
            {isScientific && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="grid grid-cols-5 gap-2 mb-2"
                >
                    {scientificKeys.map((key) => (
                        <Button
                            key={key.label}
                            {...key}
                            className="h-10 text-sm"
                        />
                    ))}
                </motion.div>
            )}
            <div className="grid grid-cols-4 gap-3">
                {standardKeys.map((key) => (
                    <Button key={key.label} {...key} />
                ))}
            </div>
        </div>
    );
};

export default Keypad;
