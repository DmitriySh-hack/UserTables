import React, { useState, useCallback } from 'react';
import { useDebounce } from '../hooks/useDebounce.ts';

interface FilterProps {
  onFilterChange: (searchTerm: string) => void;
}

const Filter: React.FC<FilterProps> = ({ onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  const debouncedFilter = useDebounce(onFilterChange, 300);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    debouncedFilter(value);
  }, [debouncedFilter]);

  const handleClear = useCallback(() => {
    setSearchTerm('');
    onFilterChange('');
  }, [onFilterChange]);

  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Поиск по имени..."
        value={searchTerm}
        onChange={handleInputChange}
        className="filter-input"
      />
      <button onClick={handleClear} className="clear-btn">
        Сбросить
      </button>
    </div>
  );
};

export default Filter;