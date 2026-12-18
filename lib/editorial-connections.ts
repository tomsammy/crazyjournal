export interface ReadNextItem {
  targetSlug: string;
  invitation: string;
}

export const READ_NEXT_MAP: Record<string, ReadNextItem> = {
  // 1. Uncertainty -> Trading Is Gambling
  "uncertainty": {
    targetSlug: "trading-is-gambling-charts-make-it-look-intelligent",
    invitation: "What happens when a winning trade makes luck feel like skill?",
  },

  // 2. We Are Still Releasing Barabbas and Crucifying Jesus -> Stop Promising People Heaven
  "we-are-still-releasing-barabbas-and-crucifying-jesus": {
    targetSlug: "stop-promising-people-heaven-while-helping-to-make-their-lives-hell-on-earth",
    invitation: "What does Christian responsibility look like when someone needs help today?",
  },

  // 3. The LinkedIn Pigeon Essay -> You Helped Build the Company
  "the-pigeon-is-still-shitting-it-just-has-a-better-linkedin-profile": {
    targetSlug: "you-helped-build-the-company-the-company-can-still-decide-it-doesnt-need-you",
    invitation: "If your job title disappeared tomorrow, what part of your professional identity would survive it?",
  },

  // 4. Trading Is Gambling -> Binary Options
  "trading-is-gambling-charts-make-it-look-intelligent": {
    targetSlug: "binary-options-casino-or-trading",
    invitation: "When does analytical discipline quietly cross over into compulsive recovery of sunk costs?",
  },

  // 5. Binary Options -> Nvidia Lost $2 Trillion
  "binary-options-casino-or-trading": {
    targetSlug: "nvidia-lost-nearly-2-trillion-opportunity-in-disaster",
    invitation: "When market panic wipes out trillions in paper wealth, how do you separate emotion from underlying cash flow?",
  },

  // 6. Nvidia Lost $2 Trillion -> Uncertainty
  "nvidia-lost-nearly-2-trillion-opportunity-in-disaster": {
    targetSlug: "uncertainty",
    invitation: "Why does the human mind assume that bad immediate outcomes prove a good fundamental strategy was wrong?",
  },

  // 7. Stop Promising People Heaven -> God Did Not Give You a Brain
  "stop-promising-people-heaven-while-helping-to-make-their-lives-hell-on-earth": {
    targetSlug: "god-did-not-give-you-a-brain-to-stop-using-it",
    invitation: "When does spiritual devotion stop being faith and start becoming an excuse not to think?",
  },

  // 8. God Did Not Give You a Brain -> Public Victory Is a Lagging Indicator
  "god-did-not-give-you-a-brain-to-stop-using-it": {
    targetSlug: "public-victory-is-a-lagging-indicator",
    invitation: "If prayer is not a substitute for responsibility, what does genuine private fortification look like before crisis strikes?",
  },

  // 16. Public Victory Is a Lagging Indicator -> Answer Him in Private
  "public-victory-is-a-lagging-indicator": {
    targetSlug: "you-want-god-to-answer-you-in-public-when-last-did-you-answer-him-in-private",
    invitation: "Wait—in the story of the man and the big dog, what if we had God at the wrong end of the leash?",
  },

  // 17. Answer Him in Private -> Come Home Empty-Handed
  "you-want-god-to-answer-you-in-public-when-last-did-you-answer-him-in-private": {
    targetSlug: "he-can-afford-the-transport-he-cant-afford-to-come-home-empty-handed",
    invitation: "What happens when the pressure to perform a grand testimony makes a person too ashamed to come home for Christmas?",
  },

  // 18. Come Home Empty-Handed -> You Don't Want Freedom
  "he-can-afford-the-transport-he-cant-afford-to-come-home-empty-handed": {
    targetSlug: "you-dont-want-freedom-you-want-permission-to-be-yourself",
    invitation: "How much of your life—and even your absence from home—is still being performed for other people's approval?",
  },

  // 9. What Kind of Fool Declares War on Water -> The Absalom Pattern
  "what-kind-of-fool-declares-war-on-the-water-he-drinks": {
    targetSlug: "the-absalom-pattern-they-want-your-seat",
    invitation: "How do you spot someone who uses empathy and quiet counsel to undermine your authority from within?",
  },

  // 10. The Absalom Pattern -> You Can Have Power and Still Be Weak
  "the-absalom-pattern-they-want-your-seat": {
    targetSlug: "you-can-have-power-and-still-be-weak",
    invitation: "What is the difference between occupying a position of control and possessing genuine inner authority?",
  },

  // 11. You Can Have Power and Still Be Weak -> You Don't Want Freedom
  "you-can-have-power-and-still-be-weak": {
    targetSlug: "you-dont-want-freedom-you-want-permission-to-be-yourself",
    invitation: "Why do we demand autonomy when what we are actually terrified of is the disapproval that comes with it?",
  },

  // 12. You Don't Want Freedom -> She Is Not An Ashewo
  "you-dont-want-freedom-you-want-permission-to-be-yourself": {
    targetSlug: "she-is-not-an-ashewo-she-is-ovulating",
    invitation: "How much of society's moral policing is just discomfort with human biology and honest desire?",
  },

  // 13. She Is Not An Ashewo -> Israel Voted
  "she-is-not-an-ashewo-she-is-ovulating": {
    targetSlug: "israel-voted-nobody-won-now-everybody-wants-to-define-democracy",
    invitation: "What happens to truth and compromise when tribal loyalty matters more than reality?",
  },

  // 14. Israel Voted -> We Are Still Releasing Barabbas
  "israel-voted-nobody-won-now-everybody-wants-to-define-democracy": {
    targetSlug: "we-are-still-releasing-barabbas-and-crucifying-jesus",
    invitation: "When popular consensus demands an injustice, how many leaders have the courage to refuse the crowd?",
  },

  // 15. You Helped Build the Company -> The Pigeon on LinkedIn
  "you-helped-build-the-company-the-company-can-still-decide-it-doesnt-need-you": {
    targetSlug: "the-pigeon-is-still-shitting-it-just-has-a-better-linkedin-profile",
    invitation: "Why do we mistake performative workplace prestige for actual indispensable value?",
  },
};

export const EDITOR_PROMPT_MAP: Record<string, string> = {
  "uncertainty":
    "When did you make a good decision that still turned out badly? Did it change how you judge that decision?",
  "we-are-still-releasing-barabbas-and-crucifying-jesus":
    "When did doing what was right cost you something tangible—and was the price worth paying?",
  "the-pigeon-is-still-shitting-it-just-has-a-better-linkedin-profile":
    "What is the biggest disconnect you've witnessed between someone's public branding and their actual competence?",
  "trading-is-gambling-charts-make-it-look-intelligent":
    "Did you ever confuse a winning streak with genuine skill—and what was the moment that broke that illusion?",
  "binary-options-casino-or-trading":
    "What financial shortcut or promise of rapid upside did you once believe before the mathematical reality arrived?",
  "nvidia-lost-nearly-2-trillion-opportunity-in-disaster":
    "Have you ever bought into market panic or sold in fear—and what did that experience teach you about emotional discipline?",
  "stop-promising-people-heaven-while-helping-to-make-their-lives-hell-on-earth":
    "Where in your own sphere have you seen religious comfort used to avoid material responsibility for someone else's suffering?",
  "god-did-not-give-you-a-brain-to-stop-using-it":
    "Where in your religious or community upbringing were you told to stop asking difficult questions—and what happened when you kept asking?",
  "what-kind-of-fool-declares-war-on-the-water-he-drinks":
    "Why do people so frequently attack the very friends, mentors, or institutions that sustained them when they were vulnerable?",
  "the-absalom-pattern-they-want-your-seat":
    "Have you ever experienced someone quietly conducting a campaign to replace you while pretending to counsel or support you?",
  "you-can-have-power-and-still-be-weak":
    "Who is the most powerful person you ever encountered who had virtually zero control over their own character?",
  "you-dont-want-freedom-you-want-permission-to-be-yourself":
    "What is the one thing you would do immediately if you were completely immune to the judgment of family and peers?",
  "she-is-not-an-ashewo-she-is-ovulating":
    "Why is society so quick to turn natural biological realities into moral and character indictments?",
  "israel-voted-nobody-won-now-everybody-wants-to-define-democracy":
    "When was the last time political reality forced you to question your own side's righteousness?",
  "you-helped-build-the-company-the-company-can-still-decide-it-doesnt-need-you":
    "If your job title and company affiliation disappeared tomorrow morning, what part of your professional identity would survive it?",
  "public-victory-is-a-lagging-indicator":
    "When has a sudden crisis exposed a foundation you hadn't built in private—or revealed the quiet strength of a discipline you had been funding for years?",
  "you-want-god-to-answer-you-in-public-when-last-did-you-answer-him-in-private":
    "Suppose tonight God answers the prayer that has kept you on your knees for the last six months. Tomorrow morning, at the hour He's become accustomed to hearing your voice, what will the two of you talk about?",
  "he-can-afford-the-transport-he-cant-afford-to-come-home-empty-handed":
    "Have you ever skipped coming home—or delayed a call—because you felt you didn't have enough to show for the year? Or who is waiting for you right now who simply needs you there?",
};

export function getReadNextForSlug(currentSlug: string): ReadNextItem | null {
  return READ_NEXT_MAP[currentSlug] || null;
}

export function getEditorPromptForSlug(currentSlug: string): string {
  return (
    EDITOR_PROMPT_MAP[currentSlug] ||
    "What part of this essay resonated with you, provoked pushback, or challenged an assumption you previously held?"
  );
}
