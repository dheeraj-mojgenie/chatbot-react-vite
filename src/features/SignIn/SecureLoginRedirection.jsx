import axios from 'axios';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { setDataToLS } from '../../common/helpers/utils';

function SecureLoginRedirection() {
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      axios
        .get(`http://${window.location.pathname.slice(1) + window.location.search}`)
        .then((response) => {
          setDataToLS(response.data).then(() => {
            navigate('/landing-page');
          });
        })
        .catch(() => {
          alert('Something went wrong');
        });
    };

    fetchData();
  }, []);

  return <div>SecureLoginRedirection</div>;
}

export default SecureLoginRedirection;
