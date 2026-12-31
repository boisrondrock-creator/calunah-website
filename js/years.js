/* Years of service, counted from CALUNAH's founding in December 1993.
   The figure goes up by itself every December. Elements that show it carry:
     data-years              the number
     data-years="words"      the number in words, e.g. Thirty-three
     data-years-suffix="+"   anything to keep after the number
   Animated counters (data-target) get their new target too. */
(function () {
  var now = new Date();
  var years = now.getFullYear() - 1993 - (now.getMonth() < 11 ? 1 : 0);
  window.CALUNAH_YEARS = years;

  var tens = { 3: 'Thirty', 4: 'Forty', 5: 'Fifty', 6: 'Sixty', 7: 'Seventy', 8: 'Eighty', 9: 'Ninety' };
  var ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  var words = tens[Math.floor(years / 10)] + (years % 10 ? '-' + ones[years % 10] : '');

  Array.prototype.forEach.call(document.querySelectorAll('[data-years]'), function (el) {
    if (el.hasAttribute('data-target')) {
      el.setAttribute('data-target', years);
      if (el.textContent.trim() === '0') return; // the count-up animation fills this in
    }
    var value = el.getAttribute('data-years') === 'words' ? words : String(years);
    el.textContent = value + (el.getAttribute('data-years-suffix') || '');
  });
})();
