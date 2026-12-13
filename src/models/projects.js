// The five "Artifact" cards are portfolio projects. This file is the single place to fill in
// each project's details:
//   liveUrl     - deployed site URL (string) or null while it isn't deployed
//   liveNote    - optional short text shown instead of "coming soon" when there will be no live site
//                 (e.g. a game that isn't a web page)
//   repoUrl     - source repository URL or null
//   reflection  - optional personal note shown in the modal (e.g. what was hardest)
//   reflectionTitle - optional heading for the note (defaults to "The hardest part")
//   screenshot  - image path under /public (e.g. 'projects/ev-optimizer.png') or null to show a mock
//   stack       - technologies used (array of strings)
//   details     - longer description, one paragraph per entry
// Anything left null / empty shows a friendly "coming soon" state in the project modal.

import { CARD_IDS, getCardById } from './cards.js';
import { payCost } from './manaModel.js';

export const PROJECTS = {
  [CARD_IDS.PORTFOLIO_SITE]: {
    artifactNumber: 1,
    abilityColor: 'U',
    summary: 'An interactive, TCG-style React portfolio built to showcase quarter projects.',
    details: [
      'You are standing in it. Every card on the table is a piece of this portfolio, and playing the cards is how you explore it.',
      'Dragging, tapping and dropping cards runs on a custom pointer-event engine (no drag-and-drop library). Cards move between the hand, battlefield, graveyard and command zone.',
      "A small rules engine models Magic's stack, mana pool and casting costs: spells and triggers wait on a last-in, first-out stack and resolve one at a time.",
      'The code is organised as MVC: models hold card data and game rules, controllers are React hooks that turn input into model changes, and views are presentational components. Mouse-driven 3D parallax and a WUBRG theme switcher round it out.',
    ],
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'JavaScript (ES modules)', 'Pointer Events API'],
    liveUrl: null,
    repoUrl: 'https://github.com/rosiesuchoi/portfolio-the-gathering',
    screenshot: null,
  },

  [CARD_IDS.MUSE_COACH]: {
    artifactNumber: 2,
    abilityColor: 'R',
    summary: 'A fitness and nutrition coaching app: pick a celebrity training style you admire and get a coach, a weekly plan and meals built around your own body.',
    details: [
      'The celebrity you pick only chooses your coach. Your calorie and training targets come from your own body and are kept within healthy limits.',
      'You get a training style, a weekly plan and tips from your coach. You can log what you eat by hand, or from a photo: the AI identifies the food and estimates the amount, and the nutrition numbers come from USDA data.',
      'A Meals section offers recipes with portions scaled to your daily calorie target, with ingredients and cooking steps.',
      'There are two editions that share one UI: a Python server version, and an in-browser JavaScript port that runs on GitHub Pages (with a parity check to keep the math identical). Your data stays in localStorage on your own device, and your API key is only ever sent to Anthropic.',
    ],
    stack: ['JavaScript', 'HTML & CSS', 'Python', 'Anthropic API', 'USDA FoodData', 'localStorage'],
    liveUrl: 'https://rosiesuchoi.github.io/MuseCoach/',
    repoUrl: null,
    screenshot: 'projects/muse-coach.jpg',
  },

  [CARD_IDS.RESUME_FORGE]: {
    artifactNumber: 3,
    abilityColor: 'B',
    summary: "Turns any resume into an ATS-optimized Jake's Resume (LaTeX, ready for Overleaf) with Google XYZ bullets, live SWE job matching and AI coaching.",
    details: [
      "Drop in a resume PDF (or paste the text) in any layout, and it is read and converted into the structure of Jake's Resume, a popular single-column LaTeX template that you can open in Overleaf.",
      'The tool walks you through five steps: upload your resume, pick a target job, get a tailored resume, browse a job board, and chat with an AI coach.',
      "Bullets are rewritten in Google's XYZ format (accomplished X, as measured by Y, by doing Z), and the resume is checked against the target job with an ATS keyword match.",
      'The job board matches you to live software-engineering openings, using the SimplifyJobs listings on GitHub. Your data stays in the browser and is only sent to the AI for processing.',
    ],
    stack: ['Next.js', 'React', 'LaTeX (Overleaf)', 'Vercel'],
    liveUrl: 'https://resume-forge-six-pi.vercel.app/',
    repoUrl: null,
    screenshot: 'projects/resume-forge.jpg',
  },

  [CARD_IDS.STITCH_SURVIVAL]: {
    artifactNumber: 4,
    abilityColor: 'W',
    summary: 'A Roblox game built together with another student in Roblox Studio, as preparation for our moonshot project.',
    details: [
      'The goal was to practice building a complete game as a pair, so our group could successfully make one for the moonshot project.',
      'You can play the current test version on Roblox.',
    ],
    stack: ['Roblox Studio', 'Git & GitHub'],
    liveUrl: 'https://www.roblox.com/games/85929683455229/StitchSurvival-Test',
    repoUrl: null,
    screenshot: null,
    reflectionTitle: 'What I learned',
    reflection:
      'I learned about the difficulties of using AI for game development. A lot of the concept felt very short, and through the use of AI there wasn\'t as much life as I thought there would be. ' +
      'In the near future, I plan on optimizing this and making sure that it\'ll be fun for everyone.',
  },

  [CARD_IDS.MTG_AT_UWT]: {
    artifactNumber: 5,
    abilityColor: 'G',
    summary: 'A club site where the card is the interface: a showcase for our new Commander club at UW Tacoma, where a 3D deck shuffles and deals seven cards onto a table and each card is a link to part of the club.',
    details: [
      'Click the deck and it shuffles and deals seven cards onto a table. Each card leads to part of the club: what it is, the Thursday and Friday game nights, who is at the table, the weekly raffle and the end-of-quarter deck giveaway, and one open card for you.',
      'Only the flying deck is three.js. The cards on the table are ordinary HTML, so they stay sharp and work with a keyboard and a screen reader.',
      'Visitors can pick a favorite Magic set and the whole site takes on its colors and mood, with its own animated opening and small Easter eggs that pop up every 20 seconds. There are fourteen themes, and the officer cards wear commanders from whichever set is picked.',
      'Club officers can edit the site through an officer panel that saves each change as a GitHub commit.',
      'There is also a Watch section for club videos that loads nothing from YouTube until a visitor presses play, and the member binder uses real card art from Scryfall.',
      'I built it with Claude Code in phases, from discovery and three design concepts through QA and deployment, approving each step before the next one started. A CLAUDE.md file held the rules and a log recorded every session.',
      'It is live but still growing: the officers\' favorite commanders and photos are still to come, and it has not been tested on a real phone yet.',
    ],
    stack: ['three.js', 'TypeScript', 'Vite', 'HTML & CSS', 'Scryfall API', 'GitHub Pages', 'Claude Code'],
    liveUrl: 'https://rosiesuchoi.github.io/UWT_TheGathering/',
    repoUrl: null,
    screenshot: 'projects/mtg-at-uwt.jpg',
    reflectionTitle: 'Weekly Journal',
    // Shown one part at a time with Back / Next buttons.
    reflection: [
      'For Artifact 5 I tried something bigger than I had built before: a showcase site for our brand new Commander club where a 3D deck shuffles and deals seven cards onto a table, and each card is a link to part of the club. ' +
        'I worked with Claude Code in eight phases, from discovery and three design concepts through QA and deployment, and approved each step before the next one started. A CLAUDE.md file held the rules and a log recorded every session.',
      'The hardest part was making the 3D cards land exactly on real, clickable page elements. The fix was a hybrid: only the flying deck is three.js, and the cards on the table are ordinary HTML, so they stay sharp and work with a keyboard and screen reader. ' +
        'QA taught me to trust measurements over guesses. One fade-in on the headline was costing phones two seconds, and the first fix I believed in turned out not to help.',
      'Deployment was messier than the build. I went from GitHub Pages to Vercel and back before it worked. The site is live, but not finished: the member cards are still placeholders, and it has not been tested on a real phone yet.',
      'This week I got really sick, so I was mainly resting. I still got some work done on the club site with Claude Code: I added animated openings and Easter eggs for the Spider-Man, Edge of Eternities, Lorwyn Eclipsed, Avatar: The Last Airbender and Secrets of Strixhaven themes, and kept updating the MTG @ UWT site along the way.',
      'I built the website for a brand new Magic: The Gathering club at UW Tacoma, working with Claude Code as my agent from the first discovery prompt to the last deploy. The goal was a page that makes you want to come to the club within ten seconds: a foil card you click, a deck that shuffles and deals onto a lit 3D table, and every section drawn as a playing card. What started as seven sections grew, at the club\'s request, into an officer panel that saves edits as a GitHub commit, stand-in card art for members, and fourteen favorite-set themes, every one of them with its own opening and Easter eggs.\n\n' +
        'The biggest lesson was that the plan and the log mattered as much as the code. Breaking the work into phases, approving each one with screenshots before it went live, and writing every decision into CLAUDE.md kept a long project steerable. The hardest calls were about other people\'s work: when the club asked for the Enterprise, Thor\'s hammer or the Ninja Turtles, we drew our own versions and wrote down why. Not everything worked the first time; the Spider-Man opening took six takes before we landed on one that fit.',
    ],
  },
};

export const getProject = (cardId) => PROJECTS[cardId] ?? null;

/**
 * Activate a project card's "Examine" ability. The first time costs one mana of the project's
 * color (paid from the mana pool); once examined, it can be reopened for free.
 * Returns { ok: true, state } or { ok: false, card, color } if the mana isn't available.
 */
export const examineProject = (state, cardId) => {
  const project = PROJECTS[cardId];
  if (state.unlockedProjectIds.includes(cardId)) return { ok: true, state };

  const manaPool = payCost(state.manaPool, project.abilityColor);
  if (!manaPool) return { ok: false, card: getCardById(cardId), color: project.abilityColor };

  return {
    ok: true,
    state: { ...state, manaPool, unlockedProjectIds: [...state.unlockedProjectIds, cardId] },
  };
};
