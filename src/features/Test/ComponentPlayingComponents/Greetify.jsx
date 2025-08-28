import React from 'react';
import { calculatePercentage, formatTime } from '../../../common/helpers/utils';

function Greetify({
  isVisible = false,
  currentTime = 0,
  duration = 0,
  isVoicePalying = false,
  onPlay,
  onPause,
  onSeek,
}) {
  const handlePlayPause = () => {
    if (isVoicePalying) {
      onPause?.();
    } else {
      onPlay?.();
    }
  };

  return (
    <div className={`choose-agent px-3 mt-4 ${isVisible ? '' : 'd-none'}`}>
      <div className="shadow-11 rounded p-3 px-4">
        <h6>Greetify Playing...</h6>
        <div className="d-flex gap-2 w-100 align-items-center flex-row position-relative mt-2 border-transparent">
          <div
            role="button"
            className="play-pause d-flex flex-column align-items-center justify-content-center fs-11px h-5 w-5 rounded fw-semibold"
            onClick={handlePlayPause}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handlePlayPause();
              }
            }}
            tabIndex={0}
          >
            {isVoicePalying ? (
              <img height="15px" src="/assets/pause-icon.svg" alt="pause" />
            ) : (
              <img height="15px" src="/assets/play-btn-black.svg" alt="play" />
            )}
          </div>

          <div className="d-flex">
            <span>{formatTime(currentTime)}</span> /<span>{formatTime(duration)}</span>
          </div>
          <div
            className="card-progress d-flex rounded-2 overflow-hidden position-relative"
            style={{ width: '50%' }}
            onClick={(e) => e.preventDefault()}
            role="progressbar"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault();
                const step = duration * 0.05;
                const newTime =
                  e.key === 'ArrowLeft'
                    ? Math.max(0, currentTime - step)
                    : Math.min(duration, currentTime + step);
                onSeek?.(newTime);
              }
            }}
            aria-valuenow={parseInt(calculatePercentage(currentTime, duration), 10)}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label="Audio progress"
          >
            <div
              className="card-progress-bar bg-blue-active rounded-2 h-1"
              style={{ width: `${parseInt(calculatePercentage(currentTime, duration), 10)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Greetify;
