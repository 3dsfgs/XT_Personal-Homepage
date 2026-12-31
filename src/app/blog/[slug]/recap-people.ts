// The same two friends recur throughout the year. Each portrait is anchored
// at the ear so that a nod can pivot independently of the neck and shoulders.
export const profiles = `<defs>
  <pattern id="recap-stipple" patternUnits="userSpaceOnUse" width="4.4" height="4.4" patternTransform="rotate(32)">
    <path d="M1 1h.1" stroke="#617e70" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>
  </pattern>
  <g id="recap-profile-base" fill="#fbf8ee" stroke="#3c534a" stroke-width="2.2">
    <path d="M-17 20C-23 11-26-4-17-16Q-9-26 7-25Q23-23 25-8L27 0L34 6Q36 9 29 10Q30 14 27 16Q28 24 20 26Q9 27 1 20"/>
    <path d="M-18 23Q-29 16-29 3L-33 6Q-35-8-25-17L-32-15Q-26-26-11-27Q-2-34 11-31L6-28Q26-27 30-12L24-15Q28-10 26-5Q17-9 12-15L14-7Q7-8 3-13Q5-5 1 1C-4-5-10 0-8 7L-14 22" fill="currentColor"/>
    <path d="M-6 6q3-7 5 1m-7 1q1 5 8 6M14-3q5-4 9-1M20 15q5 2 8-1M-21-14q4-7 15-8" fill="none" stroke-width="1.6"/>
  </g>
  <g id="recap-friend-base" fill="#fbf8ee" stroke="#425c53" stroke-width="2.2">
    <path d="M-21 14Q-27-11-5-23C8-30 23-19 24-7L26 0L32 6Q35 9 28 10C27 24 19 29 4 22"/>
    <path d="M-17 21C-23 19-31 8-29-1L-33 0Q-35-13-21-20L-24-22Q-10-32 1-28L-2-33C10-34 24-27 26-18Q33-15 29-6L23-10 17-6Q8-6 5-12L4 1C-5-7-7 7-3 11L-11 20Z" fill="#bdd1c3"/>
    <path d="M-3 3q4-3 4 4M12-3q6-3 10 0M18 14q4 4 9 1M-20-12q3-6 11-7" fill="none" stroke-width="1.55"/>
    <path d="M5 2L-1-1M7 1q2-6 10-6t8 8q0 8-7 8T7 1Z" stroke-width="1.4" fill="none"/>
  </g>
  <g id="recap-profile">
    <use href="#recap-profile-base"/>
    <path d="M16 1q4 3 7-1" fill="none" stroke="#3c534a" stroke-width="1.65"/>
  </g>
  <g id="recap-friend">
    <use href="#recap-friend-base"/>
    <path d="M14 2q3-3 7-1" fill="none" stroke="#425c53" stroke-width="1.55"/>
  </g>
  <g id="recap-profile-awake">
    <use href="#recap-profile-base"/>
    <path d="M16 2q3-3 7-1m-2 0v2.3" fill="none" stroke="#3c534a" stroke-width="1.8"/>
  </g>
  <g id="recap-friend-awake">
    <use href="#recap-friend-base"/>
    <path d="M14 2q4-3 7 0m-2-1v2.3" fill="none" stroke="#425c53" stroke-width="1.8"/>
  </g>
</defs>`;
