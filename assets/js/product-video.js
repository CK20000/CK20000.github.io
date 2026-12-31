/* Opens the product video in a pop-up player. Without it, the link opens the video file. */
document.querySelectorAll('.product-video').forEach(link => {
  link.addEventListener('click', e => {
    if (!window.HTMLDialogElement || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const dialog = document.createElement('dialog');
    dialog.className = 'pv-dialog';
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = '\u00d7';
    close.setAttribute('aria-label', 'Close video');
    const video = document.createElement('video');
    video.controls = video.autoplay = video.loop = video.playsInline = true;
    video.poster = link.querySelector('img').src;
    video.src = link.href;
    dialog.append(close, video);
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', ev => { if (ev.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { video.pause(); dialog.remove(); });
    document.body.append(dialog);
    dialog.showModal();
  });
});
