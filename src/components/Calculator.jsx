import React, { useState, useEffect } from 'react';
import { evaluate } from 'mathjs';
import { History } from 'lucide-react';
import { motion } from 'framer-motion';
import Display from './Display';
import Keypad from './Keypad';
import HistorySidebar from './HistorySidebar';

const Calculator = () => {
    const [input, setInput] = useState('');
    const [result, setResult] = useState('');
    const [history, setHistory] = useState([]);
    const [isScientific, setIsScientific] = useState(false);
    const [showHistory, setShowHistory] = useState(false);

    const handleInput = (val) => {
        if (result && !input) {
            // If there's a result and we start typing, clear result unless it's an operator
            if (['+', '-', '*', '/', '%', '^'].includes(val)) {
                setInput(result + val);
            } else {
                setInput(val);
            }
            setResult('');
        } else {
            setInput((prev) => prev + val);
        }
    };

    const handleClear = () => {
        setInput('');
        setResult('');
    };

    const handleDelete = () => {
        setInput((prev) => prev.slice(0, -1));
    };

    const handleEqual = () => {
        if (!input) return;
        try {
            // Replace visual operators with mathjs operators if needed
            // e.g. 'x' -> '*', but we are using '*' directly in Keypad
            // We might need to handle 'pi', 'sqrt', etc.
            let expression = input
                .replace(/×/g, '*')
                .replace(/÷/g, '/')
                .replace(/sin/g, 'sin(') // Helper for functions if user didn't add parens? 
            // Actually mathjs handles 'sin(x)' but 'sin 30' might fail. 
            // Let's assume user types correctly or we help them.
            // For now, let's just pass it to evaluate.

            // Basic cleanup for UX: if ends with operator, remove it
            if (['+', '-', '*', '/', '.'].includes(expression.slice(-1))) {
                expression = expression.slice(0, -1);
            }

            const res = evaluate(expression);
            // Format result to avoid floating point errors
            const formattedRes = Number(res.toPrecision(10)).toString();

            setResult(formattedRes);

            // Add to history
            setHistory((prev) => [
                { id: Date.now(), expression: input, result: formattedRes },
                ...prev
            ].slice(0, 50)); // Keep last 50

            // Prepare for next calculation
            // We keep input as is so user can see what they typed, 
            // but next input will clear it if it's a number.
        } catch (error) {
            setResult('Error');
        }
    };

    const handleRestore = (item) => {
        setInput(item.result);
        setResult('');
        setShowHistory(false);
    };

    return (
        <div className="relative w-full max-w-md mx-auto">
            <motion.div
                layout
                className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl overflow-hidden"
            >
                <div className="absolute top-4 left-4">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                </div>

                <button
                    onClick={() => setShowHistory(true)}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                >
                    <History size={20} />
                </button>

                <div className="mt-8">
                    <Display input={input} result={result} history={history[0]?.result ? `Ans = ${history[0].result}` : ''} />
                    <Keypad
                        onInput={handleInput}
                        onClear={handleClear}
                        onDelete={handleDelete}
                        onEqual={handleEqual}
                        onScientific={setIsScientific}
                        isScientific={isScientific}
                    />
                </div>

                <HistorySidebar
                    isOpen={showHistory}
                    onClose={() => setShowHistory(false)}
                    history={history}
                    onRestore={handleRestore}
                    onClearHistory={() => setHistory([])}
                />
            </motion.div>
        </div>
    );
};

export default Calculator;
