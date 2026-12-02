window.STORIES = (window.STORIES || []).concat([
{
  id: "tech-eniac", s: "tech",
  t: "ENIAC's first programmers were six women",
  d: "They programmed a 30-ton machine without a manual.",
  w: "ENIAC",
  r: ["ety-computer", "tech-transistor"],
  p: [
    "ENIAC, completed in 1945 at the University of Pennsylvania, was one of the first general-purpose electronic computers. It filled a large room, weighed around 30 tons, and used roughly 18,000 vacuum tubes.",
    "Programming it didn't mean typing. It meant physically setting thousands of switches and plugging cables to route data between units, working from logic diagrams and blueprints.",
    "The first programmers were six women recruited from the Army's team of human computers: Kay McNulty, Betty Jennings, Betty Snyder, Marlyn Wescoff, Fran Bilas, and Ruth Lichterman.",
    "Their work was largely overlooked for decades. They were inducted into the Women in Technology International Hall of Fame in 1997, and their story has since been told in books and documentaries."
  ]
},
{
  id: "tech-turing", s: "tech",
  t: "Alan Turing called it “the imitation game”",
  d: "In 1950 he asked whether machines could think, and proposed a test.",
  w: "Turing test", wi: "Alan Turing",
  r: ["sf-three-laws", "sf-hal"],
  p: [
    "In 1950, the British mathematician Alan Turing published a paper titled “Computing Machinery and Intelligence” in the philosophy journal Mind. It opens with the question of whether machines can think.",
    "Rather than define thinking, Turing proposed a game. A human judge holds typed conversations with a person and a machine, without knowing which is which. If the judge can't reliably tell them apart, the machine has done something important.",
    "He called it the imitation game. Everyone else came to call it the Turing test.",
    "Turing had already done foundational work on what computers could do in principle, and during WWII he helped break German Enigma codes at Bletchley Park. The test remains a touchstone in debates about artificial intelligence."
  ]
},
{
  id: "tech-transistor", s: "tech",
  t: "The transistor: the invention inside everything",
  d: "Born at Bell Labs in 1947, now made by the billions per chip.",
  w: "Transistor",
  r: ["tech-moore", "tech-eniac"],
  p: [
    "Early computers relied on vacuum tubes, which were bulky, hot, and burned out often. In December 1947, John Bardeen and Walter Brattain at Bell Labs demonstrated a tiny device that could amplify and switch electrical signals using a crystal of germanium.",
    "Their colleague William Shockley soon designed an improved version. The three shared the 1956 Nobel Prize in Physics.",
    "Transistors made electronics smaller, cheaper, and far more reliable. The transistor radio became a pocket-size sensation in the 1950s.",
    "Today a single modern processor can contain billions of transistors, each far too small to see."
  ]
},
{
  id: "tech-moore", s: "tech",
  t: "Moore's law was a prediction, not a law",
  d: "A 1965 magazine article set the pace for the computer age.",
  w: "Moore's law", wi: "Integrated circuit",
  r: ["tech-transistor", "tech-ramac"],
  p: [
    "In 1965, Gordon Moore, then an engineer at Fairchild Semiconductor, wrote an article for Electronics magazine. He observed that the number of components on an integrated circuit had been doubling roughly every year, and he predicted the trend would continue for at least a decade.",
    "In 1975 he revised the pace to roughly every two years. Moore went on to co-found Intel.",
    "It isn't a law of nature. It's an observation that became a target, as the industry planned research and products around keeping up with it.",
    "The pace has slowed in recent years as transistors approach physical limits, but the decades it held reshaped the world."
  ]
},
{
  id: "tech-web", s: "tech",
  t: "The first web server had a sticker: “Do not power it down”",
  d: "Tim Berners-Lee built the web at CERN on a NeXT computer.",
  w: "World Wide Web", wi: "Tim Berners-Lee",
  r: ["tech-at-sign", "sf-cyberspace"],
  p: [
    "In 1989, Tim Berners-Lee, a British scientist at CERN, the physics laboratory near Geneva, proposed a system for sharing documents linked together across computers. His boss reportedly scribbled “Vague but exciting” on the proposal.",
    "By the end of 1990, he had built the essentials: HTML, the HTTP protocol, a browser, and a server, running on a NeXT computer.",
    "That machine carried a handwritten label warning people not to power it down, because switching it off would have taken the web offline.",
    "In 1993, CERN made the web's software freely available to everyone, a decision that helped it spread worldwide."
  ]
},
{
  id: "tech-apollo", s: "tech",
  t: "Apollo's software was woven by hand",
  d: "Core rope memory was literally sewn, wire by wire.",
  w: "Apollo Guidance Computer",
  r: ["tech-byte", "sf-verne-moon"],
  p: [
    "The Apollo Guidance Computer helped steer astronauts to the Moon. Its software team at MIT was led by Margaret Hamilton, who helped popularize the term software engineering.",
    "The program had to be permanent and nearly indestructible, so it was stored in core rope memory. Wires were threaded either through or around tiny magnetic rings: through meant a 1, around meant a 0.",
    "The weaving was done by hand, largely by skilled women at a Raytheon factory, many of whom had experience in textile work. Engineers nicknamed it LOL memory, for “little old ladies.”",
    "Once woven, the software couldn't be changed, so it had to be right before it was sewn."
  ]
},
{
  id: "tech-emoji", s: "tech",
  t: "The original 176 emoji are in a museum",
  d: "A Japanese designer drew them on a 12-by-12 grid in 1999.",
  w: "Emoji", wi: "Shigetaka Kurita",
  r: ["tech-pixel", "ety-nice"],
  p: [
    "In 1999, Shigetaka Kurita was working on a mobile internet service for the Japanese phone company NTT Docomo. Screens were tiny and messages were short, so he designed a set of simple pictures to help people express themselves.",
    "He created 176 of them, each drawn on a 12-by-12 pixel grid, including weather symbols, hearts, and faces.",
    "The word emoji comes from Japanese e (picture) plus moji (character). Its resemblance to emotion is a coincidence.",
    "In 2016, the Museum of Modern Art in New York added Kurita's original set to its collection."
  ]
},
{
  id: "tech-ramac", s: "tech",
  t: "The first hard drive weighed over a ton",
  d: "IBM's 1956 RAMAC stored about five megabytes.",
  w: "IBM 350",
  r: ["tech-byte", "tech-moore"],
  p: [
    "In 1956, IBM introduced the 305 RAMAC computer with a new kind of storage, the IBM 350 disk unit. It was the first commercial computer to use a hard disk drive.",
    "The drive held fifty spinning platters, each about two feet across, stacked in a cabinet about the size of two refrigerators. It weighed more than a ton.",
    "Its capacity was roughly five megabytes, about enough for a single song file today. Companies typically leased it rather than buying it outright.",
    "Its big advance was random access: instead of winding through a tape, it could jump straight to the data it needed."
  ]
},
{
  id: "tech-password", s: "tech",
  t: "The first computer password was hacked almost immediately",
  d: "MIT, the early 1960s, and a printout of everyone's passwords.",
  w: "Compatible Time-Sharing System", wi: "Fernando J. Corbató",
  r: ["tech-spam", "tech-at-sign"],
  p: [
    "In the early 1960s, MIT's Compatible Time-Sharing System let many people use one big computer at once. To keep each user's files separate, Fernando Corbató's team added passwords, one of the first uses of computer passwords.",
    "The weakness showed up quickly. In 1962, a researcher who wanted more than his allotted computer time reportedly printed out the system's password file, a story he later confirmed.",
    "Corbató later said that passwords had become a kind of nightmare in the age of the internet.",
    "He received the Turing Award, often called the Nobel Prize of computing, in 1990 for his work on time-sharing systems."
  ]
},
{
  id: "tech-linux", s: "tech",
  t: "Linux began as “just a hobby”",
  d: "A Finnish student's modest announcement grew into a giant.",
  w: "Linux", wi: "Tux (mascot)",
  r: ["tech-web", "tech-transistor"],
  p: [
    "In August 1991, Linus Torvalds, a 21-year-old computer science student in Helsinki, posted a message to an online newsgroup. He said he was building a free operating system as a hobby and modestly predicted it wouldn't become big or professional.",
    "He released the code so others could study and improve it, and thousands of volunteers did.",
    "Linux now runs a huge share of the world's servers, nearly all of the world's fastest supercomputers, and sits at the core of Android phones.",
    "Its mascot is a penguin named Tux. Torvalds has said he was once nipped by a penguin at a zoo."
  ]
}
]);
