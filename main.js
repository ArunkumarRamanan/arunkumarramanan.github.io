const walkthrough = document.querySelector('#doc');
function revealStep() {
  const target = document.getElementById(location.hash.slice(1));
  if (target && walkthrough?.contains(target)) {
    walkthrough.open = true;
    target.scrollIntoView();
  }
}
window.addEventListener('hashchange', revealStep);
revealStep();
