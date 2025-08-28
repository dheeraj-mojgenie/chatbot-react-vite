import moment from 'moment';
import React, { useRef, useState } from 'react';

function CampaignDetailBottonTableList({
  number = null,
  name = '',
  calledOn = '',
  callLogs = [],
  callStatus = '',
  callRecording = '',
  setToastAction = () => {},
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  const seekerRef = useRef(null);

  // Format time in mm:ss format
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;
  };

  // Handle play/pause button click
  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Handle mute/unmute button click
  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Update audio time
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);

      // Update seeker position
      const progress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      if (seekerRef.current) {
        seekerRef.current.style.width = `${progress}%`;
      }
    }
  };

  // Handle audio loaded metadata
  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  // Handle audio ended
  const handleEnded = () => {
    setIsPlaying(false);
  };

  // Handle seeker click
  const handleSeekerClick = (e) => {
    if (audioRef.current && seekerRef.current) {
      const seekerRect = e.currentTarget.getBoundingClientRect();
      const seekPosition = (e.clientX - seekerRect.left) / seekerRect.width;
      audioRef.current.currentTime = seekPosition * audioRef.current.duration;
    }
  };

  // Copy voice URI to clipboard with fallback for browsers without clipboard API
  const copyVoiceURI = () => {
    if (callRecording) {
      // Create a fallback method using a temporary input element
      const tempInput = document.createElement('input');
      tempInput.value = callRecording;
      document.body.appendChild(tempInput);
      tempInput.select();

      let copySuccess = false;
      try {
        // Try to use the clipboard API first
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(callRecording);
          copySuccess = true;
        } else {
          // Fallback to document.execCommand
          document.execCommand('copy');
          copySuccess = true;
        }
      } catch (err) {
        setToastAction({
          isVisible: true,
          message: 'Failed to copy URL. Please try again or copy manually.',
          type: 'failed',
        });
      } finally {
        document.body.removeChild(tempInput);
        if (copySuccess) {
          setToastAction({
            isVisible: true,
            message: 'Voice copied Successfully!',
            type: 'success',
          });
        }
      }
    }
  };

  // Download voice recording with improved direct download capability
  const downloadVoice = () => {
    if (callRecording) {
      try {
        fetch(callRecording)
          .then((response) => response.blob())
          .then((blob) => {
            const blobUrl = URL.createObjectURL(blob);
            const link = document.createElement('a');
            const fileName = callRecording.split('/').pop() || `voice-recording-${number}.mp3`;
            link.href = blobUrl;
            link.download = fileName;
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            setTimeout(() => {
              document.body.removeChild(link);
              URL.revokeObjectURL(blobUrl);
            }, 200);
          })
          .catch(() => {
            const link = document.createElement('a');
            const fileName = callRecording.split('/').pop() || `voice-recording-${number}.mp3`;
            link.href = callRecording;
            link.download = fileName;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            document.body.appendChild(link);
            link.click();
            setTimeout(() => {
              document.body.removeChild(link);
            }, 200);
          });
      } catch (err) {
        window.open(callRecording, '_blank', 'noopener,noreferrer');
      }
    }
  };

  const renderCallStatus = (status) => {
    const statusColors = {
      completed: '#9BDFC4',
      failed: '#F99BAB',
      noanswer: '#62B2FD',
      busy: '#FFB44F',
    };

    if (status in statusColors) {
      return (
        <div>
          <label
            className="me-1"
            style={{
              background: statusColors[status],
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              display: 'inline-block',
            }}
          />
          {status}
        </div>
      );
    }

    return null;
  };

  const renderCallRecording = (recording = '') => {
    if (!recording) return <div>No recording</div>;

    return (
      <div>
        <audio
          ref={audioRef}
          src={recording}
          preload="metadata"
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleEnded}
        >
          <track kind="captions" />
        </audio>
        <div
          className="seeker-outer d-flex align-items-center justify-content-between rounded p-2 gap-2"
          style={{ background: '#EBEFFF', width: '238px' }}
        >
          <div className="d-flex align-items-center gap-2" style={{ flexBasis: '167px' }}>
            <div onClick={togglePlay}>
              <img
                src="/campaign/play-alt.svg"
                alt="Play"
                style={{ width: '16px' }}
                className={`play cursor-pointer ${isPlaying ? 'd-none' : ''}`}
              />
              <img
                src="/assets/stop-btn.svg"
                alt="Pause"
                style={{ width: '11px' }}
                className={`pause cursor-pointer ${isPlaying ? '' : 'd-none'}`}
              />
            </div>
            <div className="fs-12px">
              {formatTime(currentTime)}/{formatTime(duration)}
            </div>
          </div>
          <div
            className="seeker w-100"
            onClick={handleSeekerClick}
            style={{
              cursor: 'pointer',
              position: 'relative',
              height: '2px',
              background: '#C1C1C1',
            }}
          >
            <div
              ref={seekerRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: '100%',
                width: '0%',
                background: '#3366FF',
              }}
            />
          </div>
          <div className="d-flex align-items-center gap-2" style={{ flexBasis: '63px' }}>
            <div onClick={toggleMute}>
              <img
                src="/campaign/speaker-high-volume.svg"
                alt="Volume Up"
                style={{ width: '18px' }}
                className={`volume-up cursor-pointer ${isMuted ? 'd-none' : ''}`}
              />
              <img
                src="/assets/voice-speaker-mute.svg"
                alt="Volume Mute"
                style={{ width: '18px' }}
                className={`volume-mute cursor-pointer ${isMuted ? '' : 'd-none'}`}
              />
            </div>
            <div className="dropdown">
              <a
                className=""
                href="/#"
                role="button"
                id="dropdownMenuLink"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <img src="/campaign/3-dot.svg" alt="Menu" />
              </a>

              <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuLink">
                <li>
                  <a
                    className="dropdown-item py-2"
                    id="compose-download"
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      copyVoiceURI();
                    }}
                  >
                    Copy voice URI
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item py-2"
                    id="compose-record"
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      downloadVoice();
                    }}
                  >
                    Download
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <tr>
      <td className="p-3 ps-0 border-bottom text-start">{number}</td>
      <td className="p-3 border-bottom text-start">{name}</td>
      <td className="p-3 border-bottom text-start">{moment(calledOn).format('DD/MM/YYYY')}</td>
      <td className="p-3 border-bottom text-start">{callLogs[0]?.duration}</td>
      <td className="p-3 border-bottom text-start">{renderCallStatus(callStatus)}</td>
      <td className="p-3 border-bottom text-start" style={{ width: '250px' }}>
        {renderCallRecording(callRecording)}
      </td>
    </tr>
  );
}

export default CampaignDetailBottonTableList;
