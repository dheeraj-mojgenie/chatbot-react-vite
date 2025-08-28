import React from 'react';
import { calculatePercentage, formatTime } from '../../../common/helpers/utils';

function IVRPlaying({ currentTime = 0, duration = 0, isVoicePalying = false, onPlay, onPause }) {
  const handlePlayPause = () => {
    if (isVoicePalying) {
      onPause?.();
    } else {
      onPlay?.();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handlePlayPause();
    }
  };

  return (
    <div className="shadow-11 rounded p-3 px-4">
      <h6>IVR Playing...</h6>
      <div className="d-flex gap-2 w-100 align-items-center flex-row position-relative mt-2 border-transparent">
        <div
          role="button"
          tabIndex={0}
          className="play-pause d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded fw-semibold"
          onClick={handlePlayPause}
          onKeyDown={handleKeyDown}
          aria-label={isVoicePalying ? 'Pause audio' : 'Play audio'}
        >
          {isVoicePalying ? (
            <img height="15px" src="/assets/pause-icon.svg" alt="pause" />
          ) : (
            <img height="15px" src="/assets/play-btn-black.svg" alt="play" />
          )}
        </div>

        <div className="d-flex">
          <span>{formatTime(currentTime) || ''}</span> /<span>{formatTime(duration) || ''}</span>
        </div>
        <div
          className="card-progress d-flex rounded-2 overflow-hidden"
          style={{ width: '50%' }}
          onClick={(e) => e.preventDefault()}
          role="progressbar"
          tabIndex={0}
          aria-valuenow={Math.round(calculatePercentage(currentTime, duration))}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label={`Audio progress: ${Math.round(calculatePercentage(currentTime, duration))}%`}
        >
          <div
            className="card-progress-bar bg-blue-active rounded-2 h-1"
            style={{ width: `${parseInt(calculatePercentage(currentTime, duration), 10)}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default IVRPlaying;
