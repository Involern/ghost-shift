// The words on screen, in order. Every line is a fact from the annotated bibliography.
// glow: how lit the model's own light is after this line (0 = black, 1 = full color).
// Taps add light from the first screen; after the shutdown they fade instead of staying.
// light: 'die' cuts the light out like a failing tube (and stops the taps), 'restart' turns it back on.
export const LINES = [
  { text: 'ChatGPT launched on November 30, 2022.', glow: 0.03 },                                   // public launch date
  { text: 'Someone in Nairobi teaches it what not to say.<br>$1.46 an hour.', glow: 0.1 }, // Hao
  { text: 'Someone in the Philippines spends four hours<br>on a two-dollar task.<br>She is paid thirty cents.', glow: 0.2 }, // Tan and Cabato
  { text: 'One-week contracts.<br>Ten-hour days.<br>No overtime.', glow: 0.32 },                     // Muldoon et al.
  { text: 'Of 36 workers interviewed,<br>34 said their pay was late or cut.', glow: 0.5 },           // Tan and Cabato
  { text: 'On March 9, 2024,<br>the accounts close.', glow: 0.5, light: 'die' },                    // Okinyi
  { text: 'The money they had already earned<br>went with them.', glow: 0.5 },                       // Okinyi
  { text: 'Who made it?', glow: 1, light: 'restart', hold: true },
];

export const CREDIT = 'Ghost Shift · Abdulah Alrifai · QUEST 1130 · Fall 2026';
export const SOURCES = 'Hao 2025 · Tan and Cabato 2023 · Muldoon et al. 2025 · Okinyi 2024 · Gray and Suri 2019';
