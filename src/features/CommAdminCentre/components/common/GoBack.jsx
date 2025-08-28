import React, { useContext } from 'react';
import TabViewContext from '../../js/TabViewContext';

function GoBack() {
  const { setTabViewState, setTabElementViewState } = useContext(TabViewContext);
  return (
    <div
      className="d-flex d-md-none align-self-start align-items-center cursor-pointer gap-10px"
      onClick={() => {
        setTabViewState(true);
        setTabElementViewState(false);
      }}
    >
      <img src="/svg/icons/arrow-backward.svg" alt="" width="18" />
    </div>
  );
}

export default GoBack;
