import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';

function SearchSelect({
  contents,
  selectId,
  onSelect,
  style,
  id,
  placeholderText = 'Search',
  addNewLink,
  addNewIcon = '/assets/plus-icon.svg',
  maxHeight = '300px',
  showAddButton = false,
}) {
  const [query, setQuery] = useState('');
  const [filteredContents, setFilteredContents] = useState(contents);

  useEffect(() => {
    if (!contents) return;

    const filteredItems = contents?.filter((item) => {
      const itemName = typeof item === 'string' ? item : item.name || item.attributes?.name;
      if (!itemName) return false;
      return itemName.toLowerCase().includes(query.toLowerCase());
    });
    setFilteredContents(filteredItems);
  }, [query, contents]);

  const clearSearch = () => {
    setQuery('');
  };

  return (
    <ul
      className="dropdown-menu w-100 shadow-6 pb-2 p-3"
      id={id}
      style={{ ...style, maxHeight, overflowY: 'scroll' }}
    >
      <div className="d-flex justify-content-between gap-3">
        <div className="w-100">
          <SearchWithBorder
            placeholderText={placeholderText}
            searchTerm={query}
            onChange={(e) => {
              setQuery(e.target.value);
            }}
            clearBtn={clearSearch}
          />
        </div>
        {showAddButton && addNewLink && (
          <div className="d-flex align-items-end">
            <Link
              to={addNewLink}
              role="button"
              className="bg-black d-flex align-items-center justify-content-center h-6 w-6 rounded"
            >
              <img src={addNewIcon} alt="Add new" />
            </Link>
          </div>
        )}
      </div>

      <div className="scroll-custom scroll-custom-flow">
        {filteredContents?.map((item, index) => {
          const itemName = typeof item === 'string' ? item : item.name || item.attributes?.name;
          const itemId = typeof item === 'string' ? index : item.id || index;

          return (
            <li className="mt-2" key={itemId}>
              <a
                href="#/"
                className={`dropdown-item py-3 px-2 ${
                  parseInt(selectId, 10) === parseInt(itemId, 10) ? 'text-blue-active' : ''
                }`}
                onClick={(event) => {
                  event.preventDefault();
                  onSelect(typeof item === 'string' ? { id: itemId, name: item } : item);
                }}
              >
                {itemName}
              </a>
            </li>
          );
        })}
      </div>
    </ul>
  );
}

export default SearchSelect;
