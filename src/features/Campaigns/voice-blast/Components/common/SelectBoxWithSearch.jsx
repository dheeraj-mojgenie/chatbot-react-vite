/* eslint-disable indent */
/* eslint-disable no-undef */
/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable no-nested-ternary */
import React, { useEffect, useRef, useState } from 'react';
import SearchWithBorder from '../../../../../common/components/common/SearchWithBorder';
import SpinningLoader from '../../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../../common/components/NoMatchingRecords';
import Checkbox from '../../../../../common/components/forms/Checkbox';

function SelectBoxWithSearch({
  label,
  isSearch = false,
  isBulkSelection = false,
  bulkSelectionType = '',
  isLoading = false,
  nameAttribute = 'name',
  limit,
  options,
  onChange,
  bulkOnChange,
  searchTerm,
  bulkSelected,
  selected,
  selectedId,
  errorBorderColor,
  errorMessage,
  placeholderText,
}) {
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notSelectIds, setNotSelectIds] = useState([]);

  const selectboxRef = useRef(null);

  const filteredOptions = options?.filter((option) =>
    (option?.attributes?.[nameAttribute] || '')
      .toLowerCase()
      .includes((searchQuery || '').toLowerCase())
  );

  const handleSelection = (listId, listValue) => {
    const listID = parseInt(listId, 10);
    const selectedList = { id: listID, value: listValue, type: bulkSelectionType };

    if (isBulkSelection) {
      const updatedSelections = bulkSelected?.some((item) => item.id === listID)
        ? bulkSelected?.filter((item) => item.id !== listID)
        : [...bulkSelected, selectedList];
      bulkOnChange(updatedSelections);
    } else {
      onChange(selectedList);
    }
  };

  const handleRemoveSelection = (listId) => {
    const updatedSelections = bulkSelected?.filter((item) => item.id !== listId);
    bulkOnChange(updatedSelections);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectboxRef?.current && !selectboxRef?.current.contains(event?.target)) {
        setIsDropDownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectboxRef]);

  useEffect(() => {
    if (limit) {
      const selectedIds = bulkSelected?.map((item) => parseInt(item.id, 10));
      const optionIds = options?.map((item) => parseInt(item.id, 10));
      const filteredNotselectId = optionIds?.filter((id) => !selectedIds?.includes(id));
      setNotSelectIds(filteredNotselectId);
    }
  }, [bulkSelected]);

  return (
    <>
      {label && <label className="mb-1 text-primary fs-13px">{label}</label>}
      <div
        className="upload-wrapper "
        style={{
          maxWidth: '700px',
          width: '100%',
        }}
        ref={selectboxRef}
      >
        <div className="dropdown position-relative">
          <button
            className="form-control bg-white d-flex flex-wrap align-items-center position-relative pe-5 gap-2"
            type="button"
            onClick={() => setIsDropDownOpen(!isDropDownOpen)}
            style={{
              height: 'auto',
              minHeight: '39px',
              border: errorBorderColor ? '1px solid red' : '',
            }}
          >
            {isBulkSelection && bulkSelected?.length === 0 ? (
              <p className="cust-placeholder text-secondary m-0 fs-13px">{placeholderText}</p>
            ) : !isBulkSelection && selectedId === null ? (
              <p className="cust-placeholder text-secondary m-0 fs-13px">{placeholderText}</p>
            ) : (
              isBulkSelection &&
              bulkSelected?.map((item) => (
                <span
                  key={item.id}
                  className={`d-flex px-2 py-1 gap-4 rounded bg-pale-aqua check${item.id}`}
                  style={{ backgroundColor: '#c6dcf0' }}
                >
                  {item.value}
                  <img
                    className="checklist-close"
                    src="/campaign/tag-with-close-icon.svg"
                    alt=""
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      handleRemoveSelection(item.id);
                    }}
                  />
                </span>
              ))
            )}
            {!isBulkSelection && selected && <span>{selected}</span>}
            <img
              src="/assets/CaretDown.svg"
              alt=""
              style={{ position: 'absolute', right: '8px' }}
            />
          </button>
          <ul
            className={`scroll-custom dropdown-menu w-100 show ${
              isDropDownOpen ? 'd-block' : 'd-none'
            }  ${!isBulkSelection ? '' : 'p-2'}`}
            style={{
              position: 'absolute',
              top: 'calc(100% + 1px)',
              width: '100%',
              left: '0',
              zIndex: 2,
              maxHeight: '200px',
            }}
          >
            {isSearch && (
              <li
                className={`select-dropdown-top ${isBulkSelection ? 'p-3' : 'px-3 mt-1 mb-3'}
                }`}
                style={{ zIndex: '2' }}
              >
                <SearchWithBorder
                  placeholderText={`Search ${placeholderText}`}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    searchTerm(e.target.value);
                  }}
                  clearBtn={() => {
                    setSearchQuery('');
                    searchTerm('');
                  }}
                  searchTerm={searchQuery}
                />

                {isLoading && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginTop: '10px',
                    }}
                  >
                    <SpinningLoader />
                  </div>
                )}
                {!isLoading && filteredOptions.length === 0 && (
                  <NoMatchingRecords
                    title={`NO MATCHING ${isBulkSelection ? 'CATEGORY' : 'RECORD'} FOUND`}
                  />
                )}
              </li>
            )}

            {!isLoading &&
              filteredOptions?.map((item, index) => (
                <li
                  key={item.id}
                  className={`cursor-pointer check-label-outer ${
                    isBulkSelection &&
                    limit &&
                    bulkSelected?.length >= limit &&
                    notSelectIds.some((list) => list === parseInt(item.id, 10))
                      ? 'disabled-style'
                      : ''
                  } ${!isBulkSelection ? 'px-3' : ''}`}
                  style={{ marginBottom: '2px' }}
                  onClick={(e) => {
                    e.preventDefault();
                    if (!isBulkSelection) {
                      handleSelection(item.id || index, item?.attributes?.[nameAttribute] || item);
                      setIsDropDownOpen(false);
                    }
                  }}
                >
                  <div
                    className={`px-3  d-flex align-items-center gap-2 rounded dropdown-item color-blue-active-hover bg-titan-water-hover  ${
                      isBulkSelection ? 'py-2' : 'py-3'
                    } ${
                      !isBulkSelection && parseInt(selectedId, 10) === parseInt(item.id, 10)
                        ? 'bg-titan-water color-blue-active'
                        : ''
                    }`}
                  >
                    {!isBulkSelection && <span>{item?.attributes?.[nameAttribute] || item}</span>}
                    {isBulkSelection && (
                      <span>
                        <Checkbox
                          id={`check${item.id || index}`}
                          checked={bulkSelected?.some(
                            (selection) => parseInt(selection.id, 10) === parseInt(item.id, 10)
                          )}
                          onClick={() => {
                            handleSelection(
                              item.id || index,
                              item?.attributes?.[nameAttribute] || item
                            );
                          }}
                          onChange={() => {}}
                          title={item?.attributes?.[nameAttribute] || item}
                        />
                      </span>
                    )}
                  </div>
                </li>
              ))}
          </ul>
        </div>
      </div>
      {errorMessage && errorMessage}
    </>
  );
}

export default SelectBoxWithSearch;
