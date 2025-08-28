import React, { useEffect, useState, useMemo } from 'react';
import normalize from 'json-api-normalizer';
import { GetTelephonyContact } from '../../../../common/api-collection/Telephony/CampaignContact';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import ContactDetails from '../Components/ContactDetails';

function ContactDetailsPage({
  detailsId,
  formik,
  countries,
  setShowModal,
  setActivePage,
  setEditId,
}) {
  const [contactDetails, setContactDetails] = useState({});
  const [includedData, setIncludedData] = useState({});
  const [loading, setLoading] = useState(false);
  const [countryName, setCountryName] = useState('');

  useEffect(() => {
    if (!detailsId) return;

    setLoading(true);

    GetTelephonyContact(detailsId)
      .then((result) => {
        const normalizedResult = normalize(result);
        const contactId = parseInt(result?.data?.id, 10);
        // const contact = normalizedResult?.telephonyContacts[contactId];

        const telephonyContacts = normalizedResult?.telephonyContacts || [];
        const contact = telephonyContacts[contactId];

        const emailId = contact?.relationships.emails?.data[0]?.id;
        const phoneId = contact?.relationships.phones?.data[0]?.id;
        const { attributes } = contact;

        const foundCountry = countries?.find(
          (country) => parseInt(country.id, 10) === parseInt(attributes?.countryId, 10)
        );
        const countryNames = foundCountry?.attributes.name || null;

        setContactDetails(attributes);
        setCountryName(countryNames);
        setIncludedData({
          emailAttributes: emailId ? normalizedResult?.emails[emailId].attributes : {},
          phoneAttributes: phoneId ? normalizedResult?.phones[phoneId].attributes : {},
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [detailsId]);

  const memoizedContactDetails = useMemo(() => contactDetails, [contactDetails]);
  const memoizedIncludedData = useMemo(() => includedData, [includedData]);
  const memoizedCountryName = useMemo(() => countryName, [countryName]);

  return (
    <>
      {' '}
      {loading ? (
        <div className="bg-white w-100 h-100 d-flex align-items-center justify-content-center">
          <SpinningLoader />
        </div>
      ) : (
        <ContactDetails
          formik={formik}
          detailsId={detailsId}
          setEditId={setEditId}
          contactDetails={memoizedContactDetails}
          includedData={memoizedIncludedData}
          countryName={memoizedCountryName}
          setActivePage={setActivePage}
          setShowModal={setShowModal}
        />
      )}
    </>
  );
}

export default ContactDetailsPage;
