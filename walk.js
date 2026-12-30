// The walkthrough plays by itself, except for visitors who ask for less motion. A press stops or starts it.
(function () {
  var button = document.getElementById('walk'), video = button.querySelector('video'), moving = new Image();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(function (e) {
    // Safari in Low Power Mode: no video by itself, but it does show the same file as a moving picture.
    if (e.name !== 'NotAllowedError') return;
    moving.onload = function () { if (video.paused) video.replaceWith(moving); };
    moving.alt = ''; moving.src = video.src;
  });
  button.addEventListener('click', function () {
    if (moving.isConnected) moving.replaceWith(video);
    else if (video.paused) video.play(); else video.pause();
  });
})();
