import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useFormik } from 'formik';
import { Tooltip } from 'react-tooltip';
import normalize from 'json-api-normalizer';
import useStore from '../../store/store';
import Layout from '../../../../common/layout';
import CallLog from './components/CallLog';
import AddAndEditContact from './components/AddAndEditContact';
import {
  DeleteContact,
  GetContact,
  UpdateContact,
} from '../../../../common/api-collection/Contact';
import { ListContactCompanies } from '../../../../common/api-collection/ContactCompany';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import DeleteContactsModal from './components/DeleteContactsModal';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import Pagination from '../../components/pagination/Pagination';
import CallLogDetails from './components/CallLogDetails';

function ContactUserProfile() {
  const { toastAction, setToastAction } = useStore();
  const { id } = useParams();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [handleReloadContactData, setHandleReloadContactData] = useState(false);
  const [companiesData, setcompaniesData] = useState([]);
  const [contactDetails, setContactDetails] = useState({ data: {}, isLoading: false, meta: {} });
  const [normalizedContacts, setNormalizedContacts] = useState({});
  const [page, setPage] = useState(1);

  const validate = (data) => {
    const errors = {};
    if (!data.contactFirstName) {
      errors.contactFirstName = 'name is required';
    }
    if (!data.contactMiddleName) {
      errors.contactMiddleName = 'middle is required';
    }
    if (!data.contactLastName) {
      errors.contactLastName = 'last is required';
    }

    if (!data.contactEmails || data.contactEmails.length === 0) {
      errors.contactEmails = 'at least one email is required';
    } else if (data.contactEmails.some((emailObj) => !emailObj.email)) {
      errors.contactEmails = 'email is required';
    } else if (
      data.contactEmails.some(
        (emailObj) => !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(emailObj.email)
      )
    ) {
      errors.contactEmails = 'please enter valid email addresses';
    }
    if (!data.contactPhones || data.contactPhones.length === 0) {
      errors.contactPhones = 'at least one phone is required';
    } else if (data.contactPhones.some((phoneObj) => !phoneObj.phone)) {
      errors.contactPhones = 'phone is required';
    }
    return errors;
  };

  const handlePaginationFunction = (number) => {
    setPage(number);
  };

  const handleUpdateContacts = (formik, contactId) => {
    setIsLoading(true);
    const payload = {
      type: 'contacts',
      id: parseInt(contactId, 10),
      attributes: {
        first_name: formik.values.contactFirstName,
        middle_name: formik.values.contactMiddleName,
        last_name: formik.values.contactLastName,
        company_id: formik.values.companyId,
      },
      relationships: {
        contact_emails: {
          data: formik.values.contactEmails?.map((item, index) => ({
            type: 'contact_email',
            id: parseInt(item?.id, 10),
            attributes: {
              label_id: String(index + 1),
              email: item?.email,
            },
          })),
        },
        contact_phones: {
          data: formik.values.contactPhones?.map((item, index) => ({
            type: 'contact_phone',
            id: parseInt(item?.id, 10),
            attributes: {
              label_id: String(index + 1),
              phone: item?.phone,
            },
          })),
        },
      },
    };
    UpdateContact(payload, contactId)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Profile details saved successfully!',
        });
        setHandleReloadContactData(!handleReloadContactData);
        setIsModalOpen({ isVisible: false, type: '' });
      })
      .catch(() => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: 'Error saving contacts',
        });
      })
      ?.finally(() => {
        setIsLoading(false);
      });
  };

  const formik = useFormik({
    initialValues: {
      contactFirstName: '',
      contactMiddleName: '',
      contactLastName: '',
      contactEmails: [{ id: '', email: '', type: 'Personal' }],
      contactPhones: [{ id: '', phone: '', type: 'Personal' }],
      companyId: '',
    },
    validate,
    onSubmit: () => {
      if (isModalOpen?.type === 'edit-contact') {
        handleUpdateContacts(formik, isModalOpen?.id);
      }
      if (isModalOpen?.type === 'add-contact') {
        handleUpdateContacts(formik);
      }
    },
  });

  const handleContactDelete = () => {
    setIsLoading(true);
    DeleteContact(parseInt(id, 10))
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Contact Deleted',
        });
        setHandleReloadContactData(!handleReloadContactData);
        setIsModalOpen({ isVisible: false, type: '' });
        navigate('/comm-telephony/contact-company-management');
      })
      ?.catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message || 'Error while deleting contact!',
        });
      })
      ?.finally(() => {
        setIsLoading(false);
      });
  };

  const getContactDetails = () => {
    if (isLoading) return;
    setContactDetails({ ...companiesData, isLoading: true });
    GetContact(id)
      ?.then((res) => {
        setContactDetails({
          data: {
            ...res?.data,
            attributes: {
              ...res?.data?.attributes,
              call_log: [],
            },
          },
          isLoading: false,
        });
        setNormalizedContacts(normalize(res));
      })
      ?.catch(() => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: 'Error fetching contacts',
        });
      })
      ?.finally(() => {});
  };

  useEffect(() => {
    getContactDetails();
  }, [id, handleReloadContactData, page]);

  const listCompanies = () => {
    ListContactCompanies()
      .then((response) => {
        setcompaniesData(response?.data);
      })
      .catch(() => {})
      .finally(() => {});
  };

  useEffect(() => {
    listCompanies();
  }, []);

  const getCompanyName = (companyId) =>
    companiesData?.find((company) => parseInt(company.id, 10) === parseInt(companyId, 10))
      ?.attributes?.name;

  return (
    <Layout title="comm voice" headerTitle="Contacts" favIcon="/favicon-voice.ico">
      <div className="wrapper d-flex flex-column flex-lg-row gap-0 gap-lg-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
        <div className="col-lg-12 ps-lg-0">
          <div className="row h-100">
            <div className="col-12">
              <div className="row">
                <div className="col-lg-12 ms-3">
                  <div className="p-3 py-4 p-sm-3 p-lg-23px w-100 d-flex row align-items-start company-profile">
                    <div className="col-lg-1 col-sm-1 col-2">
                      <Link
                        to="/comm-telephony/contact-company-management"
                        className="agent-back-btn d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded fw-semibold "
                      >
                        <img src="/assets/leftback.svg" alt="" />
                      </Link>
                    </div>
                    <div className="col-lg-1 col-sm-2 col-3">
                      <div className="position-relative">
                        <img className="position-relative" src="/assets/addie.svg" alt="" />
                        <a
                          href="#/"
                          className="d-none d-lg-block"
                          onClick={(e) => e.preventDefault()}
                        >
                          <img
                            className="position-absolute translate-middle-y upload-user"
                            src="/assets/camera-upload.svg"
                            alt=""
                          />
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-3 col-sm-3 col-7 mb-3 mb-sm-0">
                      <div>
                        <div className="d-flex align-items-start gap-4">
                          <div className="d-flex gap-5 flex-column flex-lg-row">
                            <div className="d-flex flex-column">
                              <p className="mb-0 text-primary fw-bolder fs-18px">
                                {contactDetails?.data?.attributes?.display_name}
                              </p>
                              <p className="mb-0 text-primary fs-13px">
                                {normalizedContacts?.countries?.[
                                  contactDetails?.data?.attributes?.country
                                ]?.attributes?.name || '_'}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="d-flex mt-4 gap-4 gap-sm-2 gap-lg-3">
                          <div>
                            <a
                              href="/#"
                              className="blue-btn d-flex align-items-center  px-sm-2 px-10px px-lg-4 py-12px rounded border border-blue-active"
                              onClick={(e) => {
                                e.preventDefault();
                                setIsModalOpen({
                                  isVisible: true,
                                  type: 'edit-contact',
                                  id,
                                  data: {
                                    ...contactDetails?.data,
                                    normalizedContacts,
                                  },
                                });
                              }}
                            >
                              <i className="me-2">
                                <span>
                                  <img src="/assets/pencil-blue.svg" alt="# " />
                                </span>
                              </i>
                              <span>Edit</span>
                            </a>
                          </div>
                          <div>
                            <button
                              type="button"
                              className="blue-btn d-flex align-items-center  px-sm-2 px-10px px-lg-4 py-12px rounded border border-blue-active"
                              onClick={(e) => {
                                e.preventDefault();
                                setIsModalOpen({
                                  isVisible: true,
                                  type: 'delete-contact',
                                  title: 'ooo',
                                });
                              }}
                            >
                              <i className="me-2">
                                <span>
                                  <img src="/assets/trash-blue.svg" alt="# " />
                                </span>
                              </i>
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-3 col-sm-3 col-6">
                      <div>
                        <div className="d-flex flex-column">
                          <p className="mb-0 text-primary fw-medium fs-13px">
                            {normalizedContacts?.emails?.[
                              contactDetails?.data?.relationships?.emails?.data?.[0]?.id
                            ]?.attributes?.email || '_'}
                          </p>
                          <p className="mb-0 text-secondary fs-13px">
                            {normalizedContacts?.phones?.[
                              contactDetails?.data?.relationships?.phones?.data?.[0]?.id
                            ]?.attributes?.phone || '_'}
                          </p>
                        </div>

                        <div className="d-flex mt-28px">
                          <div className="d-flex flex-column flex-md-row align-items-center gap-3">
                            <div className="d-flex align-items-center">
                              <a href="/#" onClick={(e) => e.preventDefault()}>
                                <div
                                  data-tooltip-id="call-group-white"
                                  className="comm-group-btn  border-right rounded-start"
                                >
                                  <img src="/assets/call-group-white.svg" alt="" />
                                </div>
                                <Tooltip id="call-group-white" content="Call Group" place="top" />
                              </a>

                              <a href="/#" onClick={(e) => e.preventDefault()}>
                                <div
                                  data-tooltip-id="web-call"
                                  className="comm-group-btn border-right "
                                >
                                  <img src="/assets/call-group-add-white.svg" alt="" />
                                </div>
                                <Tooltip id="web-call" content="Web Call" place="top" />
                              </a>
                              <a href="/#" onClick={(e) => e.preventDefault()}>
                                <div data-tooltip-id="sms" className="comm-group-btn  rounded-end">
                                  <img src="/assets/call-group-sms-white.svg" alt="" />
                                </div>
                                <Tooltip id="sms" content="SMS" place="top" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-2 col-sm-3 col-6">
                      <div className="d-flex">
                        <button
                          type="button"
                          className="agent-prof-btn d-flex align-items-center px-sm-2 px-10px px-lg-4 py-12px rounded border-0"
                          onClick={(e) => e.preventDefault()}
                          disabled
                        >
                          <i className="me-2">
                            <span>
                              <img src="/assets/building-small.svg" alt="# " />
                            </span>
                          </i>
                          <span>
                            {getCompanyName(contactDetails?.data?.attributes?.company_id) || '_'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row gx-0 bg-white rounded content-area mt-3">
                <div id="chat-expand" className="col-lg-10 mx-auto">
                  <div className="panel-center bg-white rounded-bottom">
                    <div className="p-23px pt-0 user-list-profile scroll-custom">
                      <div className="d-flex justify-content-start">
                        <div className="d-flex  flex-column">
                          <p className="text-primary fw-medium fs-14px mb-0">Call History</p>

                          <p className="text-secondary">
                            Details of the accounts in which this agent associated
                          </p>
                        </div>
                      </div>
                      <div className="table-responsive">
                        <table className="table table-user-profile mt-3 user-table-wrap">
                          <thead>
                            <tr>
                              <th scope="col">Call Date</th>
                              <th scope="col">Agent</th>
                              <th scope="col">Call Duration</th>
                              <th scope="col">Call Status</th>
                              <th scope="col">Call info</th>
                              <th scope="col" />
                            </tr>
                          </thead>
                          <tbody>
                            {contactDetails?.data?.attributes?.call_log?.map((callLog) => (
                              <CallLog
                                key={callLog.id}
                                CallLogData={callLog}
                                setIsModalOpen={setIsModalOpen}
                              />
                            ))}
                          </tbody>
                        </table>
                        {contactDetails?.isLoading && (
                          <div
                            style={{
                              width: '100%',
                              height: 'max-content',
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              marginTop: '5rem',
                            }}
                          >
                            <SpinningLoader />
                          </div>
                        )}
                      </div>
                      {contactDetails?.data?.attributes?.call_log?.length === 0 &&
                        !contactDetails?.isLoading && <NoMatchingRecords />}
                      {!contactDetails?.isLoading && contactDetails?.data?.length > 0 && (
                        <Pagination
                          handlePagination={handlePaginationFunction}
                          count={contactDetails?.meta?.pagination?.count}
                          currentPage={contactDetails?.meta?.pagination?.current_page}
                          perPage={contactDetails?.meta?.pagination?.per_page}
                          total={contactDetails?.meta?.pagination?.total}
                          totalPages={contactDetails?.meta?.pagination?.total_pages}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CallLogDetails
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'call-log-details'}
        onClose={() => setIsModalOpen({ isVisible: false, type: '' })}
        callLog={isModalOpen?.data}
      />

      <AddAndEditContact
        isVisible={
          isModalOpen?.isVisible &&
          (isModalOpen?.type === 'add-contact' || isModalOpen?.type === 'edit-contact')
        }
        isEditMode={isModalOpen?.type === 'edit-contact'}
        editData={isModalOpen?.data}
        formik={formik}
        isLoading={isLoading}
        companiesData={companiesData}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
      />

      <DeleteContactsModal
        isVisible={isModalOpen?.isVisible && isModalOpen?.type === 'delete-contact'}
        onClose={() => {
          setIsModalOpen({ isVisible: false, type: '' });
        }}
        selectedId={[]}
        isLoading={isLoading}
        title={isModalOpen?.title}
        actionKey={handleContactDelete}
      />

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="smsSendButtonMsg"
          onClose={() => {
            setToastAction({ isVisible: false });
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </Layout>
  );
}

export default ContactUserProfile;
