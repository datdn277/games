const shapes = {
  back: '<path d="M20 12H4m8-8-8 8 8 8"/>',
  next: '<path d="M4 12h16m-8-8 8 8-8 8"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  audio: '<path fill="currentColor" d="M3 9h4l5-5v16l-5-5H3z"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
  mute: '<path fill="currentColor" d="M3 9h4l5-5v16l-5-5H3z"/><path d="m16 9 6 6m-6 0 6-6"/>',
  bulb: '<path fill="#ffdb50" d="M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4z"/><path d="M10 21h4m-2-4v-5"/>',
  levels: '<path stroke-width="4" d="M5 19v-4m7 4V9m7 10V4"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  star: '<path fill="currentColor" stroke-width="1.6" d="M11 3Q12 1 13 3l2.6 5.1 5.6.8q1.7.3.4 1.7l-4.1 4 .9 5.5q.4 1.7-1.3.9L12 18.3 6.9 21q-1.7.8-1.3-.9l.9-5.5-4.1-4q-1.3-1.4.4-1.7l5.6-.8z"/>',
  gift: '<g stroke="#462d78" stroke-width="1"><path fill="#ff527f" d="M3 9h18v13H3zM12 7C-3 7 8-6 12 7c4-13 15 0 0 0Z"/><rect fill="#ff8296" x="1" y="7" width="22" height="5" rx="1.5"/><path fill="#ffdb53" d="M10 7h4v15h-4z"/></g>',
  ear: '<path d="M4 10a8 8 0 1 1 14 5q-2 2-3 4a4 4 0 0 1-8-1m1-8a4 4 0 1 1 8 0m-8 0q7 1 3 5"/>',
  book: '<path d="M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14"/>',
  rocket: '<g stroke="#27245b" stroke-width="1.2"><path fill="#ff7955" d="M10 8Q2 7 1 15l7-1 2 2-1 7q8-1 7-9"/><path fill="#fafcff" d="M5 13Q11 1 22 2q1 11-11 17Z"/><path fill="#ff646f" d="M15 3Q19 1 22 2q1 3-1 7z"/><circle fill="#39d8ff" cx="13" cy="11" r="2.7"/><path fill="#ffe156" d="M5 16q-3 0-4 7 7-1 7-4Z"/></g>'
};
export function icon(name) {
  return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
}

export const bot = `<svg class="bot" viewBox="0 0 220 225" aria-hidden="true">
<defs>
<linearGradient id="shell" x2=".25" y2="1"><stop stop-color="#fff"/><stop offset=".6" stop-color="#f3fbff"/><stop offset="1" stop-color="#9bb2f2"/></linearGradient>
<linearGradient id="metal" x2=".2" y2="1"><stop stop-color="#7afaff"/><stop offset=".6" stop-color="#18bae9"/><stop offset="1" stop-color="#1273d4"/></linearGradient>
<linearGradient id="face" x2="0" y2="1"><stop stop-color="#213968"/><stop offset="1" stop-color="#0c153e"/></linearGradient>
</defs>
<g stroke="#19265c" stroke-width="4" stroke-linejoin="round">
<path fill="#ffc238" d="M78 180Q81 205 107 222Q126 197 118 176Z"/>
<path fill="#fff899" stroke="none" d="M91 180Q92 200 105 207Q114 189 110 179Z"/>
<rect x="70" y="163" width="57" height="26" rx="13" fill="url(#metal)"/>
<g transform="rotate(-10 98 110)">
<path d="M98 54V20" stroke-width="8"/><circle cx="98" cy="18" r="12" fill="#ffb838"/><circle cx="95" cy="14" r="5" fill="#fff8b4" stroke="none"/>
<ellipse cx="44" cy="149" rx="16" ry="28" transform="rotate(29 44 149)" fill="url(#shell)"/>
<g class="arm"><path d="M136 158Q175 152 181 120" fill="none" stroke-width="18"/>
<path d="M163 143q-19-18-6-23 6-3 11 5c-3-31 14-30 15-6q10-21 18-12 4 5-5 17 17-9 16 3-14 27-36 21Z" fill="url(#shell)"/>
<rect x="155" y="139" width="33" height="15" rx="7" fill="url(#metal)" transform="rotate(31 171 147)"/></g>
<path fill="url(#shell)" d="M52 122Q48 179 98 181Q144 179 144 122Z"/>
<path fill="#ffcc37" stroke="#e98818" stroke-width="2" d="M98 140l5 8 10 2-7 7 1 9-9-4-9 4 1-9-7-7 10-2Z"/>
<rect x="8" y="65" width="180" height="48" rx="20" fill="url(#metal)"/>
<rect x="21" y="33" width="154" height="104" rx="50" fill="url(#shell)"/>
<rect x="34" y="52" width="128" height="73" rx="36" fill="url(#face)" stroke="#627eb6"/>
<path stroke="white" opacity=".5" stroke-linecap="round" fill="none" d="M49 71q9-12 25-12"/>
<g fill="#62faff" stroke="none" class="eyes"><rect x="63" y="76" width="13" height="24" rx="7"/><rect x="120" y="76" width="13" height="24" rx="7"/></g>
<path d="M89 99q9 12 18 0" stroke="#62faff" stroke-linecap="round" fill="none"/>
<path d="M55 102h8m70 0h8" stroke="#ff829a" stroke-linecap="round" stroke-width="6"/>
</g></g></svg>`;

export const space = `<svg class="space" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1440 900" aria-hidden="true">
<defs>
<linearGradient id="saturn" x1="0" y1="0" x2="0.6" y2="1"><stop stop-color="#ffe387"/><stop offset=".48" stop-color="#ff9c60"/><stop offset="1" stop-color="#d653aa"/></linearGradient>
<linearGradient id="moon" x2="0.4" y2="1"><stop stop-color="#9a9bfe"/><stop offset="1" stop-color="#463caa"/></linearGradient>
<path id="spark" d="M0-11Q1-1 9 0Q1 1 0 11Q-1 1-9 0Q-1-1 0-11" />
<linearGradient id="shoot"><stop stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#c5ecff"/></linearGradient>
</defs>
${Array.from({length:155},(_,i)=>`<circle cx="${(i*371)%1440}" cy="${(i*i*19+97*i)%897}" r="${1+i%3*.55}" fill="#e9f0ff" opacity="${.3+i%5*.13}"/>`).join("")}
${Array.from({length:36},(_,i)=>`<use href="#spark" x="${i*277%1440}" y="${(i*i*17+31)%900}" fill="${i%3?"#a3d8ff":"#ffe48b"}"/>`).join("")}
<path fill="url(#shoot)" d="M0 0 156-3q8 3 0 6Z" transform="translate(685 -8) rotate(145)"/>
<path fill="url(#shoot)" d="M0 0 156-3q8 3 0 6Z" transform="translate(1460 375) rotate(145)"/>
<g transform="translate(145 206) rotate(-29)">
<circle r="74" fill="url(#saturn)"/><path d="M-62-38Q0-13 62-38M-70 19Q0 44 70 19" fill="none" stroke="#ffce8b" stroke-width="13" opacity=".55"/>
<path d="M-74-9C-207-1-82 31 0 31S207-1 74-9C159 2 45 10 0 10S-159 2-74-9" fill="#ffcf76"/>
</g>
<g transform="translate(1360 706)"><circle r="100" fill="url(#moon)"/><g fill="#4f45ac" opacity=".55"><ellipse cx="30" cy="-46" rx="22" ry="17"/><circle cx="-43" cy="-22" r="11"/><circle cy="41" r="26"/></g></g>
<path d="M-40 785Q220 706 525 940H-40M860 940Q1260 720 1480 818V940" fill="#6454c5" stroke="#8c78df" stroke-width="13"/>
<path d="M-30 820Q270 770 409 935H-30M1030 940Q1290 814 1480 851V940" fill="#4945aa"/>
</svg>`;
