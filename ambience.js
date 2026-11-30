/* Quiet, original room music. Audio starts only after the guest enables it. */
(() => {
  const button = document.getElementById("ambience-toggle");
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (!AudioEngine) {
    button.hidden = true;
    return;
  }

  let context;
  let volume;
  let timer;
  const chords = [
    [48, 55, 60, 64, 67, 71], [45, 52, 57, 60, 64, 67],
    [41, 48, 53, 57, 60, 64], [43, 50, 55, 59, 62, 65],
    [40, 47, 52, 55, 59, 62], [45, 52, 57, 60, 64, 67],
    [38, 45, 50, 53, 57, 60], [43, 50, 55, 59, 62, 65]
  ];
  const rhythm = [0, 2, 3, 4, 1, 3, 5, 2];
  let nextNote;
  let beat = 0;
  const beatLength = .35;

  function makeSound() {
    context = new AudioEngine();
    volume = context.createGain();
    volume.gain.value = 0;
    volume.connect(context.destination);

    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const noise = buffer.getChannelData(0);
    for (let i = 0; i < noise.length; i++) noise[i] = Math.random() * 2 - 1;
    const fire = context.createBufferSource();
    fire.buffer = buffer;
    fire.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 220;
    const fireVolume = context.createGain();
    fireVolume.gain.value = .075;
    fire.connect(filter).connect(fireVolume).connect(volume);
    fire.start();
  }

  function playNote(pitch, time, low) {
    const note = context.createOscillator();
    const envelope = context.createGain();
    note.type = low ? "sine" : "triangle";
    note.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
    envelope.gain.setValueAtTime(.0001, time);
    envelope.gain.exponentialRampToValueAtTime(low ? .19 : .11, time + .035);
    envelope.gain.exponentialRampToValueAtTime(.0001, time + (low ? 1.3 : .78));
    note.connect(envelope).connect(volume);
    note.start(time);
    note.stop(time + 1.35);
  }

  function schedule() {
    nextNote = Math.max(nextNote, context.currentTime);
    while (nextNote < context.currentTime + .19) {
      const step = beat % rhythm.length;
      const chord = chords[Math.floor(beat / rhythm.length) % chords.length];
      playNote(chord[rhythm[step]], nextNote, step === 0 || step === 4);
      nextNote += beatLength + (step % 2 === 0 ? .028 : -.028);
      beat++;
    }
  }

  button.addEventListener("click", async () => {
    if (timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
      volume.gain.setTargetAtTime(0, context.currentTime, .075);
      button.setAttribute("aria-pressed", "false");
      return;
    }
    button.disabled = true;
    try {
      if (!context) makeSound();
      await context.resume();
      volume.gain.setTargetAtTime(.26, context.currentTime, .075);
      nextNote = context.currentTime + .08;
      timer = window.setInterval(schedule, 100);
      schedule();
      button.setAttribute("aria-pressed", "true");
    } catch {
      button.hidden = true;
    } finally {
      button.disabled = false;
    }
  });
})();
