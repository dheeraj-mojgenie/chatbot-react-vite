/* eslint-disable consistent-return */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import copy from 'copy-to-clipboard';
import SpinningLoaderSM from '../../../../../common/components/Loader/SpinningLoaderSM';
import ToastSuccess from '../../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../../common/components/toast/ToastError';
import '../../../../../styles/scss/components/campaign-post.scss';

function UrlAudioPlayer({ url, status, isError }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isValidUrl, setIsValidUrl] = useState(true);
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });

  const audioRef = useRef(new Audio());

  const downloadAudio = () => {
    fetch(url)
      .then((response) => response.blob())
      .then((blob) => {
        const urlLink = window.URL.createObjectURL(new Blob([blob]));
        const link = document.createElement('a');
        link.href = urlLink;
        link.setAttribute('download', 'audio.mp3');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch(() => {});
  };

  const copyToClipboard = () => {
    copy(url);
    setToastAction({
      isVisible: true,
      message: 'Copied successfully',
      type: 'success',
    });
  };

  const togglePlaying = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const handleAudioEnd = () => {
    audioRef.current.currentTime = 0;
    setIsPlaying(false);
  };

  const handleAudioLoadStart = () => {
    status(true);
    setIsValidUrl(false);
    setIsLoading(true);
  };

  const handleAudioCanPlay = () => {
    status(false);
    setIsValidUrl(true);
    setIsLoading(false);
  };

  const handleProgressBarClick = (e) => {
    const progressBar = e.currentTarget;
    const clickPosition = e.clientX - progressBar.getBoundingClientRect().left;
    const progressBarWidth = progressBar.clientWidth;

    const { duration } = audioRef.current;
    if (Number.isFinite(duration)) {
      const skipToTime = (clickPosition / progressBarWidth) * duration;
      if (!Number.isNaN(skipToTime)) {
        audioRef.current.currentTime = skipToTime;
      }
    }
  };

  const formatTime = useMemo(
    () => (timeInSeconds) => {
      if (timeInSeconds) {
        const minutes = Math.floor(timeInSeconds / 60);
        const seconds = Math.floor(timeInSeconds % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
      }
      return '0:00';
    },
    []
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.addEventListener('ended', handleAudioEnd);
    audio.addEventListener('loadstart', handleAudioLoadStart);
    audio.addEventListener('canplay', handleAudioCanPlay);

    return () => {
      audio.removeEventListener('ended', handleAudioEnd);
      audio.removeEventListener('loadstart', handleAudioLoadStart);
      audio.removeEventListener('canplay', handleAudioCanPlay);
    };
  }, []);

  useEffect(() => {
    if ('mediaSession' in navigator) {
      navigator.mediaSession.setActionHandler('play', togglePlaying);
      navigator.mediaSession.setActionHandler('pause', togglePlaying);
      navigator.mediaSession.setActionHandler('stop', () => {});
    }
  }, [togglePlaying]);

  useEffect(() => {
    setIsPlaying(false);
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = '';
    audio.load();
    audio.src = url;
    audio.load();
  }, [url]);

  const handleAudioError = () => {
    if (url) {
      setToastAction({
        isVisible: true,
        message: 'An error occurred while loading the audio.',
        type: 'error',
      });
    }

    setIsLoading(false);
    setIsValidUrl(false);
  };

  useEffect(() => {
    if (url !== '') {
      setIsValidUrl(true);
      setIsLoading(false);
      const audio = audioRef.current;
      if (!audio) return;
      audio.addEventListener('error', handleAudioError);
      return () => {
        audio.removeEventListener('error', handleAudioError);
      };
    }
  }, [url]);

  return (
    <>
      {!isValidUrl && isError === undefined && (
        <span className="invalid-message">
          <sup>*</sup>
          invalid url
        </span>
      )}
      {isLoading && isError === undefined ? (
        <div className="loading-spinner-container m-3 text-center d-flex align-items-center justify-content-center">
          <div>
            <SpinningLoaderSM />
          </div>
        </div>
      ) : null}
      {!isLoading && isValidUrl && (
        <div className="mt-3 voice__url__voice">
          <div className="p-2 py-2 d-flex justify-content-between gap-3 bg-white rounded align-items-center voice__url__voice__inner shadow-6">
            <div
              className="play-time d-flex gap-3 align-items-center"
              style={{ flexBasis: '130px' }}
            >
              <div
                role="button"
                className="p-2 voice__url__play__icon__outer d-flex align-items-center justify-content-center rounded"
                style={{ background: '#E9F1FE' }}
                onClick={togglePlaying}
              >
                {isPlaying ? (
                  <img
                    src="/assets/stop-btn.svg"
                    alt=""
                    style={{ width: '13px', height: '13px' }}
                    className="pause cursor-pointer"
                  />
                ) : (
                  <img
                    src="/campaign/play-alt.svg"
                    alt=""
                    style={{ width: '13px', height: '13px' }}
                    className="play cursor-pointer"
                  />
                )}
              </div>
              <div>
                <p className="fs-13px m-0">
                  <span>{formatTime(audioRef.current?.currentTime)}</span> /
                  <span>{formatTime(audioRef.current?.duration)}</span>
                </p>
              </div>
            </div>
            <div
              className="seeker w-100 cursor-pointer"
              style={{ flexBasis: 'calc(100% - 175px)', backgroundColor: '#E9F1FE' }}
              onClick={handleProgressBarClick}
            >
              <div
                className="card-progress-bar rounded-2"
                role="progressbar"
                style={{
                  width: `${(audioRef.current.currentTime / audioRef.current.duration) * 100}%`,
                  transition: 'width 0.1s linear',
                  background: '#8190B7',
                  height: '2px',
                }}
              />
            </div>
            <div
              className="volume-option d-flex align-items-center gap-3"
              style={{ flexBasis: '45px' }}
            >
              <div role="button" onClick={toggleMute}>
                {isMuted ? (
                  <img
                    src="/assets/voice-speaker-mute.svg"
                    alt=""
                    style={{ width: '18px' }}
                    className="volume-mute  cursor-pointer"
                  />
                ) : (
                  <img
                    src="/campaign/speaker-high-volume.svg"
                    alt=""
                    style={{ width: '18px' }}
                    className="volume-up cursor-pointer"
                  />
                )}
              </div>
              <div>
                <div className="dropdown">
                  <a
                    className=""
                    href="#/"
                    role="button"
                    id="dropdownMenuLink"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img src="/campaign/3-dot.svg" alt="" />
                  </a>

                  <ul
                    className="dropdown-menu p-2 audio__dropdown"
                    aria-labelledby="dropdownMenuLink"
                  >
                    <li>
                      <a
                        className="dropdown-item py-2"
                        id="compose-copy"
                        href="#/"
                        onClick={copyToClipboard}
                      >
                        Copy voice URI
                      </a>
                    </li>
                    <li>
                      <a
                        className="dropdown-item py-2"
                        id="compose-record"
                        href="#/"
                        onClick={downloadAudio}
                      >
                        Download
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <audio ref={audioRef} controls style={{ display: 'none' }} onEnded={handleAudioEnd}>
        <track kind="captions" />
        <source src={url} type="audio/ogg" />
        Your browser does not support the audio element.
      </audio>

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="RenameWidgetMsg"
          onClose={() => setToastAction({ isVisible: false, message: '' })}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="RenameWidgetMsg"
          onClose={() => setToastAction({ isVisible: false, message: '' })}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </>
  );
}

export default UrlAudioPlayer;
