// The Google Apps Script connector. Answers are saved to the Google Sheet through it.
window.POPCORN_API = 'https://script.google.com/macros/s/AKfycbxa0NOw_tEqCEH4myv878d8mDfWGWwZE709FjwmG_1207l_mghEwQu3ww7nyrZGvyW2/exec';

(function () {
  function check(j) {
    if (!j || !j.ok) throw new Error((j && j.error) || 'Something went wrong');
    return j;
  }
  window.API = {
    get: function (action) {
      return fetch(window.POPCORN_API + '?action=' + encodeURIComponent(action))
        .then(function (r) { return r.json(); }).then(check);
    },
    // Sent as plain text so the browser skips its extra "preflight" request,
    // which Google's servers don't answer.
    post: function (body) {
      return fetch(window.POPCORN_API, { method: 'POST', body: JSON.stringify(body) })
        .then(function (r) { return r.json(); }).then(check);
    }
  };
})();
