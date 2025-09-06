import { useState, useMemo } from 'react';
import { colors } from '../data/colors';

export const useColorFilter = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredColors = useMemo(() => {
        if (!searchTerm.trim()) {
            return colors;
        }
        return colors.filter(color =>
            color.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    return {
        searchTerm,
        setSearchTerm,
        filteredColors
    };
};