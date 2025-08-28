import React, { useEffect, useState } from 'react';

function Permission({ title, permissions, havePermissions, changePermission, selectAll }) {
  const [selectedPermissions, setSelectedPermissions] = useState([]);

  useEffect(() => {
    if (selectAll.state === 'default') {
      setSelectedPermissions(havePermissions || []);
    }
    if (selectAll.state === 'selectAll' && selectAll.id === title) {
      const newSelectedPermissions = permissions?.map((item) => parseInt(item.id, 10)) || [];
      setSelectedPermissions(newSelectedPermissions);
    }
    if (selectAll.state === 'clearAll' && selectAll.id === title) {
      setSelectedPermissions([]);
    }
  }, [selectAll, havePermissions, permissions, title]);

  return (
    <div className="rounded p-4 mb-3 bg-gray-blue-b">
      <div className="row">
        <div className="col-lg-5 mb-3 mb-lg-0 mb-sm-0 mb-xl-0 mb-md-0 col-sm-5">
          <p className="mb-0 fw-500">{title}</p>
        </div>
        <div className="col-lg-7 opacity-50 read-write col-sm-7">
          <div className="d-flex gap-4">
            {permissions?.map((permission) => {
              const checked = selectedPermissions?.includes(parseInt(permission?.id, 10));

              return (
                <div key={permission?.id} className="check-box">
                  <input
                    type="checkbox"
                    id={permission?.id}
                    checked={checked}
                    onChange={(e) => {
                      setSelectedPermissions((prevSelectedPermissions) => {
                        if (e.target.checked) {
                          return [...prevSelectedPermissions, parseInt(permission?.id, Number)];
                        }
                        return prevSelectedPermissions.filter(
                          (id) => id !== parseInt(permission?.id, Number)
                        );
                      });
                      changePermission(permission?.id, e.target.checked);
                    }}
                  />
                  <label htmlFor={permission?.id} className="text-primary mb-0">
                    {permission?.attributes?.is_for_read ? 'Read' : 'Write'}
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Permission;
