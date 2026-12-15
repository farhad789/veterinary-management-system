// Auto-load full bank from sibling file (sync XHR for script order)
(function(){
  try {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'vetray_bank_la.js', false);
    xhr.send(null);
    if (xhr.status >= 200 && xhr.status < 300) {
      eval(xhr.responseText);
    }
  } catch (e) { console.error('bank_la load failed', e); }
})();
