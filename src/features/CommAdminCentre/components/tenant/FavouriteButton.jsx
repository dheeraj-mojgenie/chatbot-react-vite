import React from 'react';
import { Tooltip } from 'react-tooltip';

function FavouriteButton({ id, isFavourite = false, buttonStatus, isLoading }) {
  const toggleFavourite = () => {
    if (isLoading) return;
    buttonStatus(id, !isFavourite);
  };

  return (
    <div>
      {isFavourite ? (
        <button
          type="button"
          className="p-0 border-0 bg-transparent"
          id="remove__favourite__button"
          disabled={isLoading}
          onClick={toggleFavourite}
        >
          <img src="/tenant/star-fill.svg" alt="" data-tooltip-id="remove-from-favourites" />
          <Tooltip id="remove-from-favourites" content="Remove from favourites" place="top" />
        </button>
      ) : (
        <button
          type="button"
          className="p-0 border-0 bg-transparent"
          id="add__favourite__button"
          disabled={isLoading}
          onClick={toggleFavourite}
        >
          <img src="/tenant/star.svg" alt="" data-tooltip-id="add-to-favourites" />
          <Tooltip id="add-to-favourites" content="Add to favourites" place="top" />
        </button>
      )}
    </div>
  );
}

export default FavouriteButton;
