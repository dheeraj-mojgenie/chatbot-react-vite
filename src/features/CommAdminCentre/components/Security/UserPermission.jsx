import React, { useEffect, useState } from 'react';
import { UpdateOrganizationSettings } from '../../../../common/api-collection/TenantAdmin/OrganizationSettings';

function UserPermission({ type, onUpdate, organizationSettings }) {
  const [userProfileEditPolicyType, setUserProfileEditPolicyType] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [userProfileEditableFields, setUserProfileEditableFields] = useState([]);

  const handleValueToggle = (value) => {
    if (userProfileEditableFields.includes(value)) {
      // Value is already in the array, so remove it
      const updatedArray = userProfileEditableFields.filter((item) => item !== value);
      setUserProfileEditableFields(updatedArray);
    } else {
      // Value is not in the array, so add it
      setUserProfileEditableFields([...userProfileEditableFields, value]);
    }
  };

  const handleSubmit = () => {
    setIsUpdating(true);

    const details = {
      numberOfParallelSessions: organizationSettings?.data?.attributes?.number_of_parallel_sessions,
      sessionsTimeout: { value: organizationSettings?.data?.attributes?.session_timeout_hours },
      idleSessionsTimeout: {
        value: organizationSettings?.data?.attributes?.idle_session_timeout_minutes,
      },
    };

    const id = organizationSettings?.data?.id;

    UpdateOrganizationSettings(details, id, userProfileEditableFields, userProfileEditPolicyType)
      ?.then(() => {
        onUpdate('success', '');
        document.getElementById('cancel-Button').click();
      })
      .catch((error) => {
        const message = error.response.data.message
          ? error.response.data.message
          : 'Error while Saving.';
        onUpdate('success', message);
      })
      .finally(() => {
        setIsUpdating(false);
      });
  };

  useEffect(() => {
    if (type) {
      setUserProfileEditPolicyType(type);
    }
  }, [type]);

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between gap-4 col-12 col-md-7">
        <div className="form-check form-check-inline col-12 col-md-3">
          <label className="form-check-label" htmlFor="inlineRadio1">
            <input
              className="form-check-input"
              type="radio"
              name="inlineRadioOptions"
              id="inlineRadio1"
              defaultValue="option1"
              checked={userProfileEditPolicyType === 'all' || userProfileEditPolicyType === ''}
              onClick={() => {
                setUserProfileEditPolicyType('all');
                setUserProfileEditableFields([
                  'first_name',
                  'last_name',
                  'email',
                  'phone',
                  'profile_photo',
                  'timezone',
                  'language_id',
                ]);
              }}
              onChange={() => {}}
            />
            Allow edit all the fields
          </label>
        </div>
        <div className="form-check form-check-inline col-12 col-md-3">
          <label className="form-check-label" htmlFor="inlineRadio2">
            <input
              className="form-check-input"
              type="radio"
              name="inlineRadioOptions"
              id="inlineRadio2"
              defaultValue="option2"
              checked={userProfileEditPolicyType === 'none'}
              onClick={() => {
                setUserProfileEditPolicyType('none');
                setUserProfileEditableFields([]);
              }}
              onChange={() => {}}
            />
            Do not allow edit any fields
          </label>
        </div>
        <div className="form-check form-check-inline col-12 col-md-3">
          <label className="form-check-label" htmlFor="inlineRadio3">
            <input
              className="form-check-input"
              type="radio"
              name="inlineRadioOptions"
              id="inlineRadio3"
              defaultValue="option3"
              checked={userProfileEditPolicyType === 'custom'}
              onClick={() => {
                setUserProfileEditPolicyType('custom');
              }}
            />
            Allow edit some fields
          </label>
        </div>
      </div>

      <div
        className={`mt-4 col-12 col-md-7 ${userProfileEditPolicyType === 'custom' ? '' : 'd-none'}`}
      >
        <p className="text-black fs-14px">Chose fields to which user can edit</p>
        <div className="mt-4 d-flex justify-content-between">
          <div className="form-check form-check-inline col-4 col-md-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="inlineCheckbox1"
              defaultValue="option1"
              defaultChecked
              onClick={() => {
                setUserProfileEditableFields([...userProfileEditableFields, 'first_name']);
              }}
            />
            <label className="form-check-label" htmlFor="inlineCheckbox1">
              First name
            </label>
          </div>
          {/* <div className="form-check form-check-inline col-4 col-md-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="inlineCheckbox2"
              defaultValue="option2"
              defaultChecked
            />
            <label className="form-check-label" htmlFor="inlineCheckbox2">
              Sur name
            </label>
          </div> */}
          <div className="form-check form-check-inline col-4 col-md-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="inlineCheckbox3"
              defaultValue="option3"
              onClick={() => {
                handleValueToggle('last_name');
              }}
            />
            <label className="form-check-label" htmlFor="inlineCheckbox3">
              Last name
            </label>
          </div>

          <div className="form-check form-check-inline col-4 col-md-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="inlineCheckbox1"
              defaultValue="option1"
              defaultChecked
              onClick={() => {
                handleValueToggle('email');
              }}
            />
            <label className="form-check-label" htmlFor="inlineCheckbox1">
              Email address
            </label>
          </div>
        </div>
        <div className="mt-4 d-flex justify-content-between">
          <div className="form-check form-check-inline col-4 col-md-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="inlineCheckbox2"
              defaultValue="option2"
              defaultChecked
              onClick={() => {
                handleValueToggle('phone');
              }}
            />
            <label className="form-check-label" htmlFor="inlineCheckbox2">
              Phone number
            </label>
          </div>
          <div className="form-check form-check-inline col-4 col-md-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="inlineCheckbox3"
              defaultValue="option3"
              defaultChecked
              onClick={() => {
                handleValueToggle('profile_photo');
              }}
            />
            <label className="form-check-label" htmlFor="inlineCheckbox3">
              Profile picture
            </label>
          </div>
          <div className="form-check form-check-inline col-4 col-md-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="inlineCheckbox1"
              defaultValue="option1"
              defaultChecked
              onClick={() => {
                handleValueToggle('timezone');
              }}
            />
            <label className="form-check-label" htmlFor="inlineCheckbox1">
              Timezone
            </label>
          </div>
        </div>
        <div className="mt-4 d-flex justify-content-between">
          <div className="form-check form-check-inline col-4 col-md-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="inlineCheckbox1"
              defaultValue="option1"
              defaultChecked
              onClick={() => {
                handleValueToggle('language_id');
              }}
            />
            <label className="form-check-label" htmlFor="inlineCheckbox1">
              Language
            </label>
          </div>
        </div>
      </div>

      <div className="d-flex gap-3 mt-4">
        <button
          type="button"
          className="btn btn-black fw-medium fs-14px px-4"
          disabled={isUpdating}
          id="cancel-Button"
          onClick={() => {
            handleSubmit();
          }}
        >
          {isUpdating ? 'Saving ... ' : 'Save'}
        </button>
        <button
          type="button"
          className="btn btn-outline-black border fw-medium fs-14px px-4"
          data-bs-toggle="collapse"
          data-bs-target="#flush-collapseFour"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default UserPermission;
