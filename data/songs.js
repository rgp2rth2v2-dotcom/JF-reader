// Song of the Day: new tech house / electro house releases in Joey's lane (Walker & Royce, Benny Benassi),
// avoiding those two artists' own releases since Joey likely knows them already.
// rel = release date. The app plays the newest song Joey hasn't been shown yet, one per day.
// url = the exact Apple Music page for that single (opens the Music app on the iPad).
// A weekly scheduled task adds the week's new releases here. Checked on Apple Music 2026-12-14.
window.SONGS = [
  { id: "silk-scarf", t: "SILK SCARF (Chris Lake Remix)", a: "Tiga, Fcukers & Chris Lake", rel: "2026-10-30", url: "https://music.apple.com/us/album/silk-scarf-chris-lake-remix-single/6823742920" },
  { id: "nobody-likes", t: "Nobody Likes The Records That You Play", a: "Cloonee & Tocadisco", rel: "2026-10-05", url: "https://music.apple.com/us/album/nobody-likes-the-records-that-you-play-single/6817750491" },
  { id: "fancy-footwork", t: "Fancy Footwork", a: "Chris Lorenzo & Chromeo", rel: "2026-09-30", url: "https://music.apple.com/us/album/fancy-footwork-single/6811941081" },
  { id: "super-high", t: "Super High", a: "Odd Mob & FAST BOY", rel: "2026-09-17", url: "https://music.apple.com/us/album/super-high-single/6806910457" },
  { id: "back-of-the-club", t: "Back Of The Club", a: "Cloonee", rel: "2026-09-16", url: "https://music.apple.com/us/album/back-of-the-club-single/6811071860" },
  { id: "little-bit-more", t: "Just A Little Bit More", a: "Mau P", rel: "2026-09-04", url: "https://music.apple.com/us/album/just-a-little-bit-more-single/6804062807" },
  { id: "long-jacket", t: "Long Jacket", a: "Chris Lorenzo, Chris Lake, Kenny Beats & CAKE", rel: "2026-08-28", url: "https://music.apple.com/us/album/long-jacket-single/6797907546" },
  { id: "sensational", t: "Sensational", a: "Westend & Twin Diplomacy", rel: "2026-08-21", url: "https://music.apple.com/us/album/sensational-single/6798786192" },
  { id: "take-you-there", t: "Take You There", a: "Odd Mob, OMNOM & HYPERBEAM", rel: "2026-07-24", url: "https://music.apple.com/us/album/take-you-there-single/6789642818" },
  { id: "good-girl", t: "Good Girl", a: "Cloonee, Prospa & Tristan Henry", rel: "2026-07-24", url: "https://music.apple.com/us/album/good-girl-single/6785909845" },
  { id: "party-time", t: "Party Time (feat. Aatig)", a: "Tiga & Chris Lake", rel: "2026-07-10", url: "https://music.apple.com/us/album/party-time-feat-aatig-feat-aatig-single/6783016394" },
  { id: "feels-better", t: "Feels Better", a: "Westend", rel: "2026-07-03", url: "https://music.apple.com/us/album/feels-better-single/6781789259" }
];
