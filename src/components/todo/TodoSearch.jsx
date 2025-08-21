// src/components/todo/TodoSearch.js
import React from 'react';
import { Search } from 'lucide-react';
import { useTodoContext } from '../../context/TodoContext';
import { useDebounce } from '../../hooks/useDebounce';
import Input from '../common/Input';

const TodoSearch = () => {
  const { searchTerm, dispatch } = useTodoContext();
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Only update context state after debounce
  React.useEffect(() => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: debouncedSearchTerm });
  }, [debouncedSearchTerm, dispatch]);

  return (
    <div className="mb-4">
      <Input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) =>
          dispatch({ type: 'SET_SEARCH_TERM', payload: e.target.value })
        }
        icon={Search}
        className="w-full"
      />
    </div>
  );
};

export default TodoSearch;
