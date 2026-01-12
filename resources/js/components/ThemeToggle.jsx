import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle Theme"
            style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--color-text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'var(--spacing-xs)',
                borderRadius: 'var(--radius-full)'
            }}
        >
            {theme === 'light' ? (
                <Sun size={20} className="theme-icon-sun" />
            ) : (
                <Moon size={20} className="theme-icon-moon" />
            )}
        </motion.button>
    );
};

export default ThemeToggle;
