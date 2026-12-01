'use strict';

window.playAnswerSound = (() => {
  const correctNotes = [
    { frequency: 587.33, offset: 0, duration: 0.105, peak: 0.09 },
    { frequency: 739.99, offset: 0.06, duration: 0.115, peak: 0.08 },
    { frequency: 880, offset: 0.12, duration: 0.155, peak: 0.085 },
  ];
  const incorrectNotes = [
    { frequency: 329.63, offset: 0, duration: 0.145, peak: 0.075 },
    { frequency: 246.94, offset: 0.105, duration: 0.19, peak: 0.07 },
  ];
  let context;
  let activeSound;
  let latestRequest = 0;

  function startSound(audio, correct) {
    const now = audio.currentTime;
    if (activeSound?.audio === audio) {
      activeSound.volume.gain.setTargetAtTime(0, now, 0.004);
      activeSound.oscillators.forEach((oscillator) => oscillator.stop(now + 0.018));
    }

    const notes = correct ? correctNotes : incorrectNotes;
    const volume = audio.createGain();
    volume.connect(audio.destination);
    const sound = { audio, volume, oscillators: new Set() };
    activeSound = sound;

    notes.forEach(({ frequency, offset, duration, peak }) => {
      const start = now + 0.006 + offset;
      const end = start + duration;
      const oscillator = audio.createOscillator();
      const envelope = audio.createGain();
      oscillator.type = correct ? 'sine' : 'triangle';
      oscillator.frequency.setValueAtTime(frequency, start);
      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.linearRampToValueAtTime(peak, start + 0.012);
      envelope.gain.exponentialRampToValueAtTime(0.0001, end);
      oscillator.connect(envelope);
      envelope.connect(volume);
      sound.oscillators.add(oscillator);
      oscillator.onended = () => {
        oscillator.disconnect();
        envelope.disconnect();
        sound.oscillators.delete(oscillator);
        if (!sound.oscillators.size) {
          volume.disconnect();
          if (activeSound === sound) activeSound = null;
        }
      };
      oscillator.start(start);
      oscillator.stop(end);
    });
  }

  return (correct) => {
    const request = ++latestRequest;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!context || context.state === 'closed') context = new Audio();
      const audio = context;
      if (audio.state === 'running') {
        startSound(audio, correct);
      } else {
        audio.resume().then(() => {
          if (request === latestRequest && audio.state === 'running') startSound(audio, correct);
        }).catch(() => {});
      }
    } catch {
      // Answer feedback remains visible if audio is unavailable.
    }
  };
})();
