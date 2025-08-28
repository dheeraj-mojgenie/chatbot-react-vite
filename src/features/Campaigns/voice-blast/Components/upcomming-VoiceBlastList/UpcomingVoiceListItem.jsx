import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CallWidget from './CallWidget';
import CallerDetail from './CallerDetail';
import { StartCampaign } from '../../../../../common/api-collection/Telephony/Campaign';

function UpcomingVoiceListItem({
  campaignId,
  itemKey,
  showModal,
  title,
  filterKey,
  isBtnColor,
  setShowModal,
  setToastAction,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [campaginStatus, setCampaginStatus] = useState('pending');

  const deactivateHandler = () => {
    setShowModal({ isVisible: true, type: 'deactivate-Modal', title });
  };
  const deleteHandler = () => {
    setShowModal({ isVisible: true, type: 'delete-Modal', title, id: campaignId });
  };

  const callerdetailHandler = () => {
    setShowModal({
      isVisible: true,
      type: 'callwidget-Modal',
      detail: 'callerdetail-Modal',
      title,
    });
  };

  const btncolor1 = {
    backgroundColor: '#CFCFCF',
    color: '#76787A ',
  };
  const btncolor2 = {
    backgroundColor: 'black ',
    color: 'white ',
  };

  const handleStartCampaign = (id) => {
    setIsLoading(true);
    const data = {
      type: 'telephony_campaign',
      attributes: {
        operation: 'start',
        campaign_id: id,
      },
    };

    StartCampaign(data)
      .then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Campaign has been deleted successfully',
        });
        setIsLoading(false);
        setCampaginStatus('active');
      })
      ?.catch(() => {
        setCampaginStatus('pending');
      })
      ?.finally(() => {
        setIsLoading(false);
        setCampaginStatus('pending');
      });
  };

  return (
    <div className="mt-2" key={itemKey}>
      <div
        className="p-3 rounded-2 voice-list-item bg-titan-water-hover"
        style={{
          boxShadow: ' 0px 3px 3px 0px rgba(64, 78, 94, 0.10), 0px 1px 5px 0px rgba(0, 0, 0, 0.25)',
        }}
      >
        <div className="row align-items-md-center">
          <div className="col-md-3 mb-md-0 mb-3">
            <div className="d-flex align-items-center gap-3">
              <div>
                <img src="/campaign/predictive-dailing-icon.svg" alt="Predictive Dialing Icon" />
              </div>
              <div>
                <p className="fs-13px fw-normal m-0">
                  <Link
                    to={`/campaigns/voice-blast/campaign-detailed/${filterKey}/${itemKey}`}
                    className="text-primary"
                  >
                    {title}
                  </Link>
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-5 mb-md-0 mb-3">
            <div className="d-flex align-items-center gap-5">
              <div>
                <span>Start on: 23-05-2023 4.30 PM </span>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="d-flex align-items-center gap-3 justify-content-md-end justify-content-between">
              <button
                type="button"
                disabled={isBtnColor}
                className="rounded  fs-13px fw-500 py-1 px-3 border-0"
                style={isBtnColor ? { ...btncolor1 } : { ...btncolor2 }}
                onClick={() => handleStartCampaign(campaignId)}
              >
                {campaginStatus === 'pending' && isLoading ? 'starting...' : 'Start Campaign '}
                {campaginStatus === 'active' && !isLoading && 'started'}
              </button>
              <div className="dropdown">
                <div
                  className=""
                  role="button"
                  id="dropdownMenuLink"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img src="/campaign/dot_menu.svg" alt="Dropdown Menu" />
                </div>
                <ul className="dropdown-menu p-2 " aria-labelledby="dropdownMenuLink">
                  <li>
                    <div
                      className="dropdown-item bg-seaShell-hover p-2"
                      onClick={deactivateHandler}
                    >
                      Deactivate
                    </div>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item bg-seaShell-hover p-2"
                      to={`/campaigns/start-voice-blast/${filterKey}/${itemKey}`}
                    >
                      Edit
                    </Link>
                  </li>
                  <li>
                    <div className="dropdown-item bg-seaShell-hover p-2" id="archive">
                      Archive
                    </div>
                  </li>
                  <li>
                    <div className="dropdown-item bg-seaShell-hover p-2" id="duplicate">
                      Duplicate
                    </div>
                  </li>
                  <li>
                    <div
                      className="dropdown-item bg-seaShell-hover p-2"
                      id="delete"
                      onClick={deleteHandler}
                    >
                      Delete
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CallWidget
        title={showModal?.title}
        showModal={showModal.type === 'callwidget-Modal' && showModal.isVisible}
        onCancel={() => setShowModal({ isVisible: false, type: '' })}
        detailsHandler={callerdetailHandler}
      />
      <CallerDetail
        title={showModal?.title}
        showModal={showModal.detail === 'callerdetail-Modal' && showModal.isVisible}
        onCancel={() => setShowModal({ isVisible: true, type: showModal.type, detail: '' })}
      />
    </div>
  );
}

export default UpcomingVoiceListItem;
