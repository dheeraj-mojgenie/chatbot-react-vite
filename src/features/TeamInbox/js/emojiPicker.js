import $ from 'jquery';

import { createPopup } from '@picmo/popup-picker';
// emoji
const emoji = document.querySelector('.trigger');
const selectedEmoji = document.querySelector('.chatTextBox');

const picker = createPopup(
  {},
  {
    referenceElement: document.querySelector('.trigger'),
    triggerElement: emoji,
    position: 'bottom-start',
    showCloseButton: true,
    hideOnEmojiSelect: false,
    hideOnEscape: true,
  }
);

$('.trigger').on('click', () => {
  picker.toggle();
});

// picker.on("click","emoji:select", (selection) => {
picker.addEventListener('emoji:select', (selection) => {
  selectedEmoji.value += selection.emoji;
});

$('#chatSendBtn').on('click', () => {
  picker.close();
  // $("#chatTextBox").text('');
});
