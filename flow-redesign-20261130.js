/* Flow — School · redesign companion (2026-11-30)
   Static presentation only: adds a short "what you get" list to the landing
   screen. No data, no handlers, nothing is fetched. Re-added if Leptos
   re-renders the onboarding tree. */
(() => {
  'use strict';

  const ID = 'fr-landing-features';
  const FEATURES = [
    ['01', '시간표', '오늘 수업과 다음 교시까지 남은 시간'],
    ['02', '급식', '이번 주 식단과 칼로리'],
    ['03', '학사일정', '시험·휴업일을 달력에서'],
    ['04', '버스', '학교 앞 정류장 도착정보']
  ];

  function build() {
    const list = document.createElement('ul');
    list.className = 'fr-landing-features';
    list.id = ID;
    list.setAttribute('aria-label', 'Flow School에서 볼 수 있는 것');
    for (const [num, title, detail] of FEATURES) {
      const row = document.createElement('li');
      const index = document.createElement('span');
      index.className = 'fr-feature-num';
      index.textContent = num;
      const copy = document.createElement('span');
      copy.className = 'fr-feature-copy';
      const strong = document.createElement('strong');
      strong.textContent = title;
      const small = document.createElement('span');
      small.className = 'fr-feature-detail';
      small.textContent = detail;
      copy.append(strong, small);
      row.append(index, copy);
      list.append(row);
    }
    return list;
  }

  function ensure() {
    const root = document.querySelector('.onboarding');
    if (!root || root.querySelector('#' + ID)) return;
    const sheet = root.querySelector('.setup-sheet');
    if (sheet && sheet.nextSibling) sheet.after(build());
    else root.append(build());
  }

  let queued = 0;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = requestAnimationFrame(() => {
      queued = 0;
      ensure();
    });
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  ensure();
})();
