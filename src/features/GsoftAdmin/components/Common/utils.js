import { useState, useCallback, useMemo } from 'react';

const useBulkSelection = () => {
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [items, setItems] = useState([]);

  const toggleSelect = useCallback((id) => {
    const parsedId = Number(id);
    if (isNaN(parsedId)) return;

    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      newSet.has(parsedId) ? newSet.delete(parsedId) : newSet.add(parsedId);
      return newSet;
    });
  }, []);

  const selectedAll = useMemo(() => {
    if (!items.length) return false;
    return items.every((item) => selectedIds.has(Number(item?.id)));
  }, [items, selectedIds]);

  const toggleSelectAll = useCallback(
    (data) => {
      const safeItems = Array.isArray(data) ? data : [];
      setItems(safeItems);
      if (!safeItems.length) return;
      setSelectedIds(() =>
        selectedAll
          ? new Set()
          : new Set(safeItems.map((item) => Number(item?.id)).filter((id) => !isNaN(id)))
      );
    },
    [selectedAll]
  );

  const resetSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  return {
    selectedAll,
    setSelectAll: toggleSelectAll,
    bulkSelectedIds: [...selectedIds],
    handleBulkSelectedIds: toggleSelect,
    resetSelection,
  };
};

const formatToINRCurrency = (value) => {
  const num = Number(value);
  if (Number.isNaN(num)) return '';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(num);
};

export { useBulkSelection, formatToINRCurrency };
