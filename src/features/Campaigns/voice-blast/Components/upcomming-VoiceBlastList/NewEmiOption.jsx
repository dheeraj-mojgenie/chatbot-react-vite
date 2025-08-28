import React from 'react';

function NewEmiOption({ senderId, callbackDate, statusImg, callbackStatus, statusCode }) {
  return (
    <tr className="vendor-table">
      <td>
        <p className="mb-0 d-flex gap-3 align-items-center">{senderId}</p>
      </td>

      <td>
        <p className="mb-0">{callbackDate}</p>
      </td>

      <td>
        <p className="mb-0 d-flex gap-2">
          <img src={statusImg} alt="" /> {callbackStatus}
        </p>
      </td>
      <td>
        <p className="mb-0">{statusCode}</p>
      </td>
    </tr>
  );
}

export default NewEmiOption;
