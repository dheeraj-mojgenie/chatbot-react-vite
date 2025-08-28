/* eslint-disable indent */
/* eslint-disable max-len */
import React, { useState } from 'react';

function EditableGrid({ formik, showToast, taxesSettingsLists, updateTaxSettings }) {
  const [editRowId, setEditRowId] = useState(null);
  const [editRowData, setEditRowData] = useState({});
  const [validationErrors, setValidationErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // const filteredData = searchTerm
  //   ? taxesSettingsLists?.data?.filter(({ id, name, attributes }) =>
  //       (id + (name || attributes?.name || 'Tax')).toLowerCase().includes(searchTerm.toLowerCase())
  //     )
  //   : taxesSettingsLists;

  const handleEdit = (id) => {
    const row = taxesSettingsLists?.data?.find((item) => item.id === id);
    if (row) {
      setEditRowId(id);
      setEditRowData({
        id: row.id,
        name: row.name || row.attributes?.name || 'Tax',
        autoPayTax: row.autoPayTax || row.attributes?.autopay_tax || '',
        wireTransferTax: row.wireTransferTax || row.attributes?.transfer_tax || '',
        countryId: row.countryId || row.attributes?.country_id || 2,
      });
      setValidationErrors({});
    }
  };

  const handleInputChange = (field, value) => {
    setEditRowData((prev) => ({ ...prev, [field]: value }));
    if (value !== '' && value !== null) {
      setValidationErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateInputs = () => {
    const errors = {};
    const fields = ['autoPayTax', 'wireTransferTax'];

    fields.forEach((field) => {
      const value = editRowData[field];
      if (value === '' || value === null || value === undefined) {
        errors[field] = true;
      } else if (Number.isNaN(parseFloat(value)) || parseFloat(value) < 0) {
        errors[field] = true;
      }
    });

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const cancelEdit = () => {
    setEditRowId(null);
    setEditRowData({});
    setValidationErrors({});
    setIsLoading(false);
  };

  const handleSave = async () => {
    if (!validateInputs()) {
      showToast('Please enter valid tax values', 'failed');
      return;
    }
    setIsLoading(true);

    try {
      await updateTaxSettings(editRowData, editRowId);
      if (formik) {
        formik.setFieldValue('tenantbytaxId', {
          id: editRowId,
          data: { ...editRowData },
        });
      }

      cancelEdit();
    } catch (error) {
      // Error already handled in updateTaxSettings
    } finally {
      setIsLoading(false);
    }
  };

  const renderInputField = (field, displayData, isEditing) => (
    <div>
      <input
        type="number"
        step="0.01"
        min="0"
        max="100"
        className={`form-control ${isEditing ? 'bg-white' : ''}`}
        style={{
          width: '157px',
          border: `1px solid ${isEditing && validationErrors[field] ? 'red' : '#ced4da'}`,
        }}
        value={displayData[field] ?? ''}
        onChange={(e) => handleInputChange(field, e.target.value)}
        disabled={!isEditing}
        placeholder={isEditing ? 'Enter tax %' : ''}
      />
      {isEditing && validationErrors[field] && (
        <small className="text-danger">Please enter a valid tax percentage</small>
      )}
    </div>
  );

  const renderActionButtons = (row, isEditing) => {
    if (isEditing) {
      return (
        <div className="pe-4">
          <button
            type="button"
            className="button__black me-3"
            style={{ minHeight: '30px', minWidth: '85px' }}
            onClick={handleSave}
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : 'Save'}
          </button>
          <button
            type="button"
            className="button__white"
            style={{ minHeight: '30px' }}
            onClick={cancelEdit}
            disabled={isLoading}
          >
            Cancel
          </button>
        </div>
      );
    }

    return (
      <div>
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleEdit(row.id);
          }}
          className="blue-icon d-md-block d-none"
          title="Edit tax settings"
        >
          <img src="/gsoft-admin-invoice-and-payment/pencil-icon.svg" alt="Edit" />
        </a>
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleEdit(row.id);
          }}
          className="blue-icon d-md-none d-block"
          data-bs-toggle="modal"
          data-bs-target="#edit-tax-settings"
          title="Edit tax settings"
        >
          <img src="/gsoft-admin-invoice-and-payment/pencil-icon.svg" alt="Edit" />
        </a>
      </div>
    );
  };

  return (
    <div className="responsive-table">
      <table width="100%">
        <thead>
          <tr>
            <th className="px-3 py-2 border-bottom ps-0">Tenant Id</th>
            <th className="px-3 py-2 border-bottom">Tenant Name</th>
            <th className="px-3 py-2 border-bottom">Tax for AutoPay</th>
            <th className="px-3 py-2 border-bottom">Tax for Wire Transfer</th>
            <th className="px-3 py-2 border-bottom" />
          </tr>
        </thead>
        <tbody>
          {taxesSettingsLists?.data?.map((row) => {
            const isEditing = editRowId === row.id;
            const displayData = isEditing
              ? editRowData
              : {
                  autoPayTax: row.autoPayTax || row.attributes?.autopay_tax || '',
                  wireTransferTax: row.wireTransferTax || row.attributes?.transfer_tax || '',
                };

            return (
              <tr key={row.id}>
                <td className="px-3 py-2 border-bottom ps-0">
                  <a href="#/" className="color-blue-active" onClick={(e) => e.preventDefault()}>
                    {row?.id}
                  </a>
                </td>
                <td className="px-3 py-2 border-bottom">
                  {row.name || row.attributes?.name || 'Tax'}
                </td>
                <td className="px-3 py-2 border-bottom">
                  {renderInputField('autoPayTax', displayData, isEditing)}
                </td>
                <td className="px-3 py-2 border-bottom">
                  {renderInputField('wireTransferTax', displayData, isEditing)}
                </td>
                <td className="px-3 py-2 border-bottom" align="right">
                  {renderActionButtons(row, isEditing)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default EditableGrid;
