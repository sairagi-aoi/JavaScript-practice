
const formatTrack = (title, artist) => {
  return `${title}（${artist}）`;
};

const firstTrack = formatTrack('星を拾う', '波止場トリオ');
const nowPlaying = document.querySelector('#nowPlaying');

nowPlaying.textContent = firstTrack;
console.log(firstTrack);
console.log(formatTrack('夜の窓', 'にじ'));