function moveAway(event) {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    event.target.style.position = 'absolute';
    event.target.style.left = x + 'px';
    event.target.style.top = y + 'px';
}
