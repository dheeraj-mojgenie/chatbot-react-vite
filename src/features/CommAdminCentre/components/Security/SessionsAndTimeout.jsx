/* eslint-disable max-len */
/* eslint-disable no-param-reassign */
/* eslint-disable operator-linebreak */
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';

import SelectAlt from '../common/SelectAlt';
import '../../../../styles/formvalidation.css';
import { getFormErrorMessage, isFormFieldValid } from '../../../../common/helpers/utils';
import { UpdateOrganizationSettings } from '../../../../common/api-collection/TenantAdmin/OrganizationSettings';

function SessionsAndTimeout({ organizationSettings, onUpdate }) {
  const [isUpdating, setIsUpdating] = useState(false);

  const validate = (data) => {
    const errors = {};

    if (!data.numberOfParallelSessions) {
      errors.numberOfParallelSessions = 'number of parallel sessions is required';
    }

    if (!data.sessionsTimeout) {
      errors.sessionsTimeout = 'sessions timeout is required';
    }

    if (!data.idleSessionsTimeout) {
      errors.idleSessionsTimeout = 'idle sessions timeout is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      numberOfParallelSessions: '',
      sessionsTimeout: '',
      idleSessionsTimeout: '',
    },
    validate,
    onSubmit: () => {
      setIsUpdating(true);

      const id = organizationSettings?.data?.id;
      const userProfileEditableFields = organizationSettings?.data?.attributes?.user_profile_editable_fields;
      const userProfileEditPolicy = organizationSettings?.data?.attributes?.user_profile_edit_policy;

      UpdateOrganizationSettings(formik.values, id, userProfileEditableFields, userProfileEditPolicy)
        ?.then(() => {
          onUpdate('success', '');
          document.getElementById('cancel-Button').click();
          formik.resetForm();
        })
        .catch((error) => {
          const message = error.response.data.message ? error.response.data.message : 'Error while Saving.';
          onUpdate('failed', message);
        })
        .finally(() => {
          setIsUpdating(false);
        });
    },
  });

  const handleNumberInput = (e) => {
    const maxNum = 3;

    let inputVal = e.target.value;

    if (!Number.isInteger(Number(inputVal))) {
      inputVal = inputVal.replace(/\D/g, '');
    }

    if (inputVal.length > maxNum) {
      inputVal = inputVal.slice(0, maxNum);
    }

    e.target.value = inputVal;
  };

  useEffect(() => {
    if (organizationSettings?.data) {
      if (organizationSettings?.data?.attributes?.number_of_parallel_sessions) {
        formik.setFieldValue('numberOfParallelSessions', organizationSettings?.data?.attributes?.number_of_parallel_sessions);
      }

      if (organizationSettings?.data?.attributes?.session_timeout_hours) {
        formik.setFieldValue('sessionsTimeout', {
          value: organizationSettings?.data?.attributes?.session_timeout_hours,
          label: `${organizationSettings?.data?.attributes?.session_timeout_hours} Hours`,
        });
      }

      if (organizationSettings?.data?.attributes?.idle_session_timeout_minutes) {
        formik.setFieldValue('idleSessionsTimeout', {
          value: organizationSettings?.data?.attributes?.idle_session_timeout_minutes,
          label: `${organizationSettings?.data?.attributes?.idle_session_timeout_minutes} Minutes`,
        });
      }
    }
  }, [organizationSettings]);
  return (
    <div className="d-flex flex-column gap-3">
      <div className="bg-ghost-white rounded d-flex flex-column flex-md-row justify-content-between gap-2 p-4">
        <div className="d-flex gap-2">
          <div>
            <img src="/svg/icons/time-user-gradient.svg" alt="" />
          </div>
          <div className="d-flex flex-column">
            <p className="text-primary fw-medium mb-2">Number of Parallel sessions</p>
            <p className="text-secondary mb-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur a massa vel nisi sagittis molestie.</p>
          </div>
        </div>
        <div className="col-12 col-md-2">
          <input
            min="0"
            type="number"
            className="form-control bg-white"
            id=""
            placeholder="5"
            name="numberOfParallelSessions"
            onChange={formik.handleChange}
            value={formik?.values?.numberOfParallelSessions > 0 ? formik?.values?.numberOfParallelSessions : ''}
            style={isFormFieldValid(formik, 'numberOfParallelSessions') ? { border: '1px solid red' } : {}}
            onInput={(e) => handleNumberInput(e)}
          />
          {getFormErrorMessage(formik, 'numberOfParallelSessions')}
        </div>
      </div>
      <div className="bg-ghost-white rounded d-flex flex-column flex-md-row justify-content-between gap-2 p-4">
        <div className="d-flex gap-2">
          <div>
            <img src="/svg/icons/time-connect-gradient.svg" alt="" />
          </div>
          <div className="d-flex flex-column">
            <p className="text-primary fw-medium mb-2">Sessions Timeout</p>
            <p className="text-secondary mb-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur a massa vel nisi sagittis molestie.</p>
          </div>
        </div>
        <div className="col-12 col-md-2">
          <div style={isFormFieldValid(formik, 'sessionsTimeout') ? { border: '1px solid red' } : {}}>
            <SelectAlt
              options={[
                {
                  value: '1',
                  label: '1 Hour',
                },
                {
                  value: '10',
                  label: '10 Hours',
                },
                {
                  value: '20',
                  label: '20 Hours',
                },
                {
                  value: '30',
                  label: '30 Hours',
                },
              ]}
              name="numberOfParallelSessions"
              value={formik?.values?.sessionsTimeout}
              onChange={(selectedOption) => {
                formik.setFieldValue('sessionsTimeout', selectedOption);
              }}
            />
          </div>
          {getFormErrorMessage(formik, 'sessionsTimeout')}
        </div>
      </div>
      <div className="bg-ghost-white rounded d-flex flex-column flex-md-row justify-content-between gap-2 p-4">
        <div className="d-flex gap-2">
          <div>
            <img src="/svg/icons/stopwatch-gradient.svg" alt="" />
          </div>
          <div className="d-flex flex-column">
            <p className="text-primary fw-medium mb-2">Idle Sessions Timeout</p>
            <p className="text-secondary mb-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur a massa vel nisi sagittis molestie.</p>
          </div>
        </div>
        <div className="col-12 col-md-2">
          <div style={isFormFieldValid(formik, 'idleSessionsTimeout') ? { border: '1px solid red' } : {}}>
            <SelectAlt
              options={[
                {
                  value: '5',
                  label: '5 Minutes',
                },
                {
                  value: '10',
                  label: '10 Minutes',
                },
                {
                  value: '15',
                  label: '15 Minutes',
                },
              ]}
              name="idleSessionsTimeout"
              value={formik?.values?.idleSessionsTimeout}
              onChange={(selectedOption) => {
                formik.setFieldValue('idleSessionsTimeout', selectedOption);
              }}
            />
          </div>
          {getFormErrorMessage(formik, 'idleSessionsTimeout')}
        </div>
      </div>
      <div className="d-flex gap-3 mt-4">
        <button
          type="button"
          className="btn btn-black fw-medium fs-14px px-4"
          // data-bs-toggle="collapse"
          // data-bs-target="#flush-collapseThree"
          onClick={(e) => {
            e.preventDefault();
            formik.handleSubmit();
          }}
          disabled={isUpdating}
        >
          {isUpdating ? 'Saving ... ' : 'Save'}
        </button>
        <button type="button" className="btn btn-outline-black border fw-medium fs-14px px-4" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" id="cancel-Button">
          Cancel
        </button>
      </div>
    </div>
  );
}

export default SessionsAndTimeout;
