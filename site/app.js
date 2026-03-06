(function () {
  // Show host (useful to confirm which VM/IP you're hitting)
  const hostEl = document.getElementById('host');
  hostEl.textContent = window.location.hostname || 'localhost';

  // Show current time and update every second
  const timeEl = document.getElementById('time');
  function updateTime() {
    // Uses browser time (good enough for a simple “live” check)
    const now = new Date();
    timeEl.textContent = now.toLocaleString();
  }
  updateTime();
  setInterval(updateTime, 1000);

  // Simple greeting interaction
  const greetBtn = document.getElementById('greetBtn');
  const greetMsg = document.getElementById('greetMsg');

  greetBtn.addEventListener('click', () => {
    const hour = new Date().getHours();
    const when =
      hour < 5  ? 'night' :
      hour < 12 ? 'morning' :
      hour < 17 ? 'afternoon' :
                  'evening';

    greetMsg.textContent = `Hello from Azure VM – good ${when}! 🚀`;
  });
})();
