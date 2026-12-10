(function () {
  var buttons = document.querySelectorAll('.filter button');
  var items = document.querySelectorAll('details.f');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      items.forEach(function (d) { d.hidden = b.dataset.f !== 'all' && d.dataset.s !== b.dataset.f; });
    });
  });
  var v = function (id) { var n = parseFloat(document.getElementById(id).value); return isNaN(n) || n < 0 ? 0 : n; };
  var fmt = function (n) { return Math.round(n).toLocaleString('ru-RU'); };
  function calc() {
    var clicks = v('c-clicks'), cpc = v('c-cpc');
    var budget = clicks * cpc;
    var leads = clicks * Math.max(0, v('c-after') - v('c-before')) / 100;
    document.getElementById('o-budget').textContent = fmt(budget);
    document.getElementById('o-lost').textContent = fmt(budget * v('c-lost') / 100);
    document.getElementById('o-leads').textContent = fmt(leads);
    document.getElementById('o-rev').textContent = fmt(leads * v('c-show') / 100 * v('c-check'));
    document.querySelectorAll('[data-one]').forEach(function (e) { e.textContent = fmt(budget / 100); });
  }
  document.querySelectorAll('.fields input').forEach(function (i) { i.addEventListener('input', calc); });
  calc();
})();
