import React, { useEffect } from 'react';
import Selectbox from '../../Common/Selectbox';
import Checkbox from '../../Common/Checkbox';
import CheckboxSlider from '../../../../../common/components/forms/CheckboxSlider';

function MailAndReminderTabContent({ formik, isUpdating }) {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  const { frequency, notificationDays, time, suspendPlan, daysSelected } =
    formik.values.mailRemindersData || {};

  const handleFrequencyChange = (item) => {
    let updatedDaysSelected = { ...daysSelected };

    if (item?.value === 'daily') {
      updatedDaysSelected = {
        Sunday: true,
        Monday: true,
        Tuesday: true,
        Wednesday: true,
        Thursday: true,
        Friday: true,
        Saturday: true,
      };
    } else {
      updatedDaysSelected = {
        Sunday: false,
        Monday: false,
        Tuesday: false,
        Wednesday: false,
        Thursday: false,
        Friday: false,
        Saturday: false,
      };
    }

    formik.setFieldValue('mailRemindersData', {
      ...(formik.values.mailRemindersData || {}),
      frequency: item?.value,
      daysSelected: updatedDaysSelected,
    });
  };

  const handleDayChange = (day) => {
    formik.setFieldValue('mailRemindersData', {
      ...(formik.values.mailRemindersData || {}),
      daysSelected: {
        ...daysSelected,
        [day]: !daysSelected[day],
      },
    });
  };

  const handleRemoveDay = (day) => {
    const fullDay = {
      Sun: 'Sunday',
      Mon: 'Monday',
      Tue: 'Tuesday',
      Wed: 'Wednesday',
      Thu: 'Thursday',
      Fri: 'Friday',
      Sat: 'Saturday',
    }[day];
    formik.setFieldValue('mailRemindersData', {
      ...(formik.values.mailRemindersData || {}),
      daysSelected: {
        ...daysSelected,
        [fullDay]: false,
      },
    });
  };

  const handleInputChange = (field, value) => {
    formik.setFieldValue('mailRemindersData', {
      ...(formik.values.mailRemindersData || {}),
      [field]: value,
    });
  };

  const handleSave = () => {
    formik.handleSubmit();
  };

  const handleCancel = () => {
    formik.setFieldValue('mailRemindersData', {
      frequency: 'everytime',
      notificationDays: '0',
      time: '00:00',
      suspendPlan: true,
      daysSelected: {
        Sunday: false,
        Monday: false,
        Tuesday: false,
        Wednesday: false,
        Thursday: false,
        Friday: false,
        Saturday: false,
      },
    });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownOpen && !event.target.closest('.dropdown')) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <div>
      <h4 className="fs-14px mb-3 fw-500">Mail & Remainder</h4>
      <div className="p-4 rounded shadow-1 border mb-4">
        <h4 className="mb-4 fs-14px fw-500">Mail Intimations</h4>
        <p className="mb-3 fs-13px">How many times send an Intimation mail if the payment failed</p>
        <div className="d-flex gap-3 align-items-center flex-wrap mb-3">
          <p className="m-0 fs-13px">Send intimation mail </p>
          <input
            type="text"
            className="form-control bg-white"
            value={notificationDays}
            onChange={(e) => handleInputChange('notificationDays', e.target.value)}
            style={{ width: '100px' }}
          />
          <p className="m-0 fs-13px">days before the billing period.</p>
        </div>
        <div className="mb-3 d-flex gap-3 align-items-center flex-wrap">
          <p className="fs-13px m-0">Send mail frequency </p>
          <div className="days__select" style={{ width: '100px' }}>
            <Selectbox
              options={[
                { id: 1, label: 'daily', value: 'daily' },
                { id: 2, label: 'weekly', value: 'everytime' },
              ]}
              selected={frequency}
              onSelect={handleFrequencyChange}
              minWidth="0"
            />
          </div>
          <p className={`m-0 fs-13px ${frequency !== 'everytime' && 'd-none'}`}>days</p>
          <div className={`${frequency !== 'everytime' && 'd-none'} `} style={{ width: '372px' }}>
            <div>
              <div className="dropdown">
                <img
                  src="/call-flows-hours/CaretDown.svg"
                  className="position-absolute"
                  alt=""
                  style={{ right: '9px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <div
                  id="dropdownMenuButton1"
                  aria-expanded={dropdownOpen}
                  className="form-control bg-white d-flex gap-2 ps-2"
                  style={{
                    minHeight: '38px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexWrap: 'wrap',
                  }}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {Object.entries(daysSelected).map(([day, selected]) => {
                    if (selected) {
                      const shortDay = day.substring(0, 3);
                      return (
                        <div
                          key={day}
                          className="assign-product-item px-2 py-1 fs-12px rounded-2 d-flex align-items-center gap-2"
                          style={{ backgroundColor: '#CCE8FD' }}
                        >
                          <span className="text-capitalize">{shortDay}</span>
                          <img
                            src="/tenant/close.svg"
                            alt=""
                            className="cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveDay(shortDay);
                            }}
                          />
                        </div>
                      );
                    }
                    return null;
                  })}
                  {!Object.values(daysSelected).some((value) => value) && (
                    <span className="text-muted my-auto">Select days...</span>
                  )}
                </div>
                <ul
                  className={`dropdown-menu w-100 p-2 add-user-dropdown ${
                    dropdownOpen ? 'show' : ''
                  }`}
                  aria-labelledby="dropdownMenuButton1"
                  style={{
                    display: dropdownOpen ? 'block' : 'none',
                    position: 'absolute',
                    margin: '0px',
                    zIndex: 1000,
                  }}
                >
                  {Object.entries(daysSelected).map(([day, isChecked]) => (
                    <li key={day}>
                      <a
                        className="dropdown-item px-3 py-2 d-flex align-items-center gap-1"
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDayChange(day);
                        }}
                      >
                        <Checkbox
                          title=""
                          id={day}
                          checked={isChecked}
                          onChange={() => handleDayChange(day)}
                        />
                        <span>{day}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <p className="m-0 fs-13px">time</p>
          <input
            type="time"
            className="form-control bg-white"
            style={{ width: '100px' }}
            value={time}
            onChange={(e) => handleInputChange('time', e.target.value)}
          />
        </div>
        <div className="d-flex gap-2 align-items-center mb-2">
          <CheckboxSlider
            id="10"
            name="suspendPlan"
            checked={suspendPlan}
            onClick={() => handleInputChange('suspendPlan', !suspendPlan)}
          />
          <p className="m-0 fs-13px">
            Suspend plan if no payment done after intimation.{' '}
            <span className="color-blue-active">Email Template</span>.
          </p>
        </div>
      </div>
      <div className="d-flex gap-3">
        <button
          type="button"
          className="button__black"
          id="mail-remainder-toast"
          onClick={handleSave}
          disabled={isUpdating}
        >
          {isUpdating ? 'Saving...' : 'Save'}
        </button>
        <button type="button" className="button__white" onClick={handleCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default MailAndReminderTabContent;
