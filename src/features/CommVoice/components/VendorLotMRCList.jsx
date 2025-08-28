import moment from 'moment';
import React from 'react';
import { Tooltip } from 'react-tooltip';

function VendorLotMRCList({ id, mrc, mrcInc, type, channel, date, title, description }) {
  return (
    <tr className="carrier-table" key={id}>
      <td>{mrc}</td>
      <td>{mrcInc}</td>
      {/* <td>
        <div className="d-flex align-items-center gap-2">
          <div> {type}</div>
        </div>
      </td> */}
      <td>{channel}</td>
      <td>{moment(date)?.format('DD/MM/YYYY')}</td>
      <td className="text-center">
        <a
          href="/#"
          data-bs-toggle="tooltip"
          data-bs-title={title}
          data-tooltip-id={`description-${id}`}
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          <img src="/assets/description.svg" alt="" />
          <Tooltip id={`description-${id}`} content={description} place="top" />
        </a>
      </td>
    </tr>
  );
}

export default VendorLotMRCList;
