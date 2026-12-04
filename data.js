/* The record: every person, statement and source on the page. */
const STANCE = { warn: "Warn of serious risk", other: "See it differently", skeptic: "Say the fear is overblown", quiet: "No public statement found" };
const STANCE_ONE = { warn: "Warns of serious risk", other: "Sees it differently", skeptic: "Says the fear is overblown", quiet: "No public statement found" };

/* Photos: add a file to faces/ and list it here, e.g. da: "faces/da.jpg". Anyone not listed shows initials. */
const PHOTOS = { da: "faces/da.jpg", sa: "faces/sa.jpg", dh: "faces/dh.jpg", sl: "faces/sl.jpg", sp: "faces/sp.jpg", em: "faces/em.jpg", ms: "faces/ms.jpg", sn: "faces/sn.jpg", gh: "faces/gh.jpg", yb: "faces/yb.jpg", yl: "faces/yl.jpg", is: "faces/is.jpg", rt: "faces/rt.jpg", th: "faces/th.jpg" };
const TREND = {
  up: ["↗", "More worried"], steady: ["→", "Steady"], swing: ["↔", "Back and forth"],
  down: ["↘", "More hopeful"], unknown: ["·", "Too little to tell"]
};
const SLOW = { yes: "Yes", open: "Open to it", no: "No", none: "No clear position found" };

const U = {
  study: "https://assets-eu.researchsquare.com/files/rs-10146161/v1_covered_3503d389-4266-49a4-beac-abe6aaced69c.pdf?c=1782467872",
  ctv: "https://www.ctvnews.ca/sci-tech/article/new-warnings-about-the-risks-of-ai-to-humanity-revive-a-long-running-debate/",
  axios26: "https://www.axios.com/2026/09/09/anthropic-ai-human-extinction-pdoom-safety-risks",
  axios25: "https://www.axios.com/2025/06/16/ai-doom-risk-anthropic-openai-google",
  nbc: "https://www.nbcwashington.com/news/national-international/anthropic-ceo-calls-for-slowing-ai-race/4153577/",
  webpro: "https://www.webpronews.com/sam-altmans-stark-ai-warning-still-echoes-as-openai-races-toward-trillion-dollar-power/",
  jpost: "https://www.jpost.com/business-and-innovation/article-908440",
  dtoday: "https://www.digitaltoday.co.kr/en/view/102502/geoffrey-hinton-says-10-percent-chance-ai-could-end-humanity-not-unreasonable",
  slash: "https://tech.slashdot.org/story/25/10/01/1422204",
  tnwBengio: "https://thenextweb.com/news/bengio-ai-extinction-warning-lawzero-safety",
  tnwNg: "https://thenextweb.com/news/andrew-ng-extinction-science-fiction",
  futura: "https://www.futura-sciences.com/en/ai-will-not-be-your-tool-experts-warn-it-could-replace-humanity_38338/",
  nyt: "https://www.dtnext.in/lifestyle/technology/doomsdai-846516"
};

const PEOPLE = [
  { id: "da", n: "Dario Amodei", i: "DA", g: "leader", s: "warn", rank: 5, sr: "Anthropic CEO",
    r: "CEO of Anthropic since 2021. Earlier at Google Brain and OpenAI.",
    one: "A real chance of catastrophe. Labs should slow down while safety catches up.",
    o: "10–25% chance of catastrophe", ob: "10–25%", tr: "up", sd: "yes", sdn: "Yes. Asked labs to slow in September 2026.",
    t: [
      ["2016", "Lead author of “Concrete Problems in AI Safety”. It argues safety can be studied without invoking extreme superintelligence scenarios.", "arXiv", "https://arxiv.org/abs/1606.06565"],
      ["2016", "On a podcast, says he is glad someone studies extreme scenarios but prefers problems he can test on today’s systems.", "Future of Life Institute", "https://futureoflife.org/2016/08/31/transcript-concrete-problems-ai-safety-dario-amodei-seth-baum/"],
      ["2017", "Sees no reason in principle AGI couldn’t destroy humanity. Rejects the idea that this is the default outcome and calls it a “tail risk”.", "80,000 Hours", "https://80000hours.org/podcast/episodes/the-world-needs-ai-researchers-heres-how-to-become-one/"],
      ["2023", "Signs the one-line statement that extinction risk from AI should be a global priority.", "AP", U.ctv],
      ["2025", "Says there is a 25% chance things go “really, really badly”.", "TechRadar", "https://www.techradar.com/ai-platforms-assistants/claude/anthropics-ceo-gives-a-25-percent-chance-things-go-really-really-badly-with-ai"],
      ["Sep 2026", "Publishes an essay asking labs to deliberately slow model progress while safeguards catch up.", "NBC News", U.nbc]
    ],
    shift: "From a tail risk worth studying to stated odds and a call to slow down." },

  { id: "sa", n: "Sam Altman", i: "SA", g: "leader", s: "warn", rank: 9, sr: "OpenAI CEO",
    r: "CEO of OpenAI since 2019. Earlier, president of Y Combinator.",
    one: "Catastrophic risk is unacceptable. Smaller harms are a price worth paying.",
    o: "No number. Says a 10% risk would be unacceptable.", ob: "", tr: "swing", sd: "yes", sdn: "Yes in September 2026. Prefers lighter regulation than Anthropic.",
    t: [
      ["2015", "Writes that superhuman machine intelligence is probably the greatest threat to humanity’s continued existence.", "Sam Altman’s blog", "https://blog.samaltman.com/machine-intelligence-part-1"],
      ["Jun 2015", "Says on stage at Airbnb’s Open Air conference that AI will most likely lead to the end of the world, but that there will be great companies in the meantime.", "Future of Life Institute", "https://futureoflife.org/recent-news/sam-altman-investing-in-ai-safety-research/"],
      ["2023", "Signs the extinction-risk statement.", "WebProNews", U.webpro],
      ["Jun 2025", "Publishes an essay describing a “gentle singularity”.", "StartupHub", "https://www.startuphub.ai/news/figure-sam-altman-public-position-evolution-2026-06-13"],
      ["Sep 2026", "Tells Fortune a 10% extinction risk this decade would be “unacceptable”. Backs Amodei’s call to pace the frontier.", "Reuters", U.jpost],
      ["Oct 2026", "Tells Politico the world should accept some bad things for AI’s benefits, and that OpenAI wants lighter regulation than Anthropic. Sets truly catastrophic risks, such as losing control of AI, apart as needing far more caution.", "TechRepublic", "https://www.techrepublic.com/article/news-sam-altman-ai-risk-benefits/"]
    ],
    shift: "His starkest statements here date from 2015, before he ran OpenAI. His later ones point both ways." },

  { id: "dh", n: "Demis Hassabis", i: "DH", g: "leader", s: "warn", rank: 8, sr: "Google DeepMind CEO",
    r: "CEO of Google DeepMind, which he co-founded in 2010.",
    one: "The risk is not zero. Wants oversight and, if needed, a pause.",
    o: "Says it is not zero. Declines to give a number.", ob: "", tr: "up", sd: "yes", sdn: "Yes. Open to a mandated pause.",
    t: [
      ["2014", "Sets up an ethics board inside Google to weigh the downsides of advanced AI.", "9to5Google", "https://9to5google.com/2014/12/02/deepminds-demis-hassabis-is-setting-up-an-ethics-board-inside-google-to-consider-dangers-of-ai/"],
      ["2017", "The Times of London reports that he rebuked Bill Gates and Elon Musk over their AI warnings.", "IBTimes", "https://ibtimes.com/what-artificial-intelligence-stop-worrying-about-ai-destroying-humans-expert-says-2515898"],
      ["2023", "Tells The Guardian he is not in the pessimistic camp, and not in the nothing-to-worry-about camp either.", "AITopics", "https://aitopics.org/doc/news:B4387405"],
      ["2023", "Says AI risk deserves the same seriousness as climate change.", "Futurism", "https://news.yahoo.com/google-ai-boss-says-ai-190021155.html"],
      ["Dec 2025", "Rates his p(doom) as “non-zero” and worth mitigating seriously.", "Axios", "https://www.axios.com/2025/12/05/ai-deepmind-hassabis-gemini"],
      ["Jul 2026", "Calls for government oversight and, potentially, a mandated pause on frontier research.", "Semafor", "https://www.semafor.com/article/07/14/2026/deepminds-hassabis-calls-for-ai-government-oversight"]
    ],
    shift: "Told others to calm down in 2017. Asked for a possible mandated pause in 2026." },

  { id: "sl", n: "Shane Legg", i: "SL", g: "leader", s: "warn", rank: 7, sr: "DeepMind co-founder",
    r: "Co-founder and Chief AGI Scientist, Google DeepMind.",
    one: "AI is the top risk of the century. Safety has to keep pace with capability.",
    o: "No extinction number. Gives 50% odds of minimal AGI by 2028.", ob: "", tr: "steady", sd: "open", sdn: "Open to it.",
    t: [
      ["2011", "Predicts human extinction will probably happen with technology playing a part. Ranks AI as the “no.1 risk for this century”.", "Business Insider", "https://uk.news.yahoo.com/google-internal-committee-discuss-fears-170122833.html"],
      ["2023", "Signs the extinction-risk statement.", "Wikipedia", "https://en.wikipedia.org/wiki/Shane_Legg"],
      ["Sep 2026", "Tells the Financial Times that AI capabilities must not outrun safety controls.", "Reuters", "https://www.thestar.com.my/tech/tech-news/2026/09/16/deepmind-co-founder-warns-ai-capabilities-must-not-outrun-safety-controls-ft-reports"],
      ["Sep 2026", "Calls Amodei’s slow-but-don’t-pause proposal “worth considering”.", "AI Weekly", "https://aiweekly.co/alerts/legg-opens-deepmind-institute-calls-agi-claims-premature"],
      ["Nov 2026", "Stands by his forecast of human-level AI by 2028 and points to the risks of misuse and of AI going rogue.", "University of Auckland", "https://www.auckland.ac.nz/en/news/2026/11/11/shane-legg-google-university-auckland-business-school.html"]
    ],
    shift: "Ranked AI the top risk of the century in 2011 and still warns about it in 2026." },

  { id: "sp", n: "Sundar Pichai", i: "SP", g: "leader", s: "warn", rank: 11, sr: "Google CEO",
    r: "CEO of Google since 2015.",
    one: "The underlying risk is high, but humanity will rally to meet it.",
    o: "No number. Says the underlying risk is high.", ob: "", tr: "unknown", sd: "none", sdn: SLOW.none,
    t: [
      ["Pre-2015", "Nothing found on the record about extinction risk before he became CEO.", "", ""],
      ["Jun 2025", "Tells Lex Fridman the underlying risk is “pretty high”, and that he expects humanity to rally as the danger grows.", "Lex Fridman transcript", "https://lexfridman.com/sundar-pichai-transcript"]
    ],
    shift: "One clear statement, optimistic in tone." },

  { id: "em", n: "Elon Musk", i: "EM", g: "leader", s: "warn", rank: 6, sr: "xAI founder",
    r: "Founder of xAI in 2023. Co-founded OpenAI in 2015.",
    one: "A 10–20% chance of disaster, and no way to stop the technology.",
    o: "10–20% chance AI goes bad", ob: "10–20%", tr: "steady", sd: "no", sdn: "No. Says it can’t be stopped.",
    t: [
      ["2014", "Compares the pursuit of AI to conjuring a force humanity could not control.", "Gizmodo", "https://gizmodo.com/the-doomsday-warnings-ai-ceos-gave-when-they-first-founded-their-companies-2000814278"],
      ["2018", "Tells the SXSW conference that AI is more dangerous than nuclear warheads and needs a regulator.", "CNBC", "https://www.cnbc.com/2018/03/13/elon-musk-at-sxsw-a-i-is-more-dangerous-than-nuclear-weapons.html"],
      ["Jul 2023", "Announces his own AI company, xAI.", "Gizmodo", "https://gizmodo.com/elon-musk-predicts-agi-by-2026-he-predicted-agi-by-2025-last-year-2000701007"],
      ["2024", "Tells the Abundance Summit there is some chance AI ends humanity, and puts it at 10–20%.", "Windows Central", "https://www.windowscentral.com/software-apps/ai-safety-researcher-warns-theres-a-99999999-probability-ai-will-end-humanity-but-elon-musk-conservatively-dwindles-it-down-to-20-and-says-it-should-be-explored-more-despite-inevitable-doom"],
      ["2025", "Tells Joe Rogan there is “only a 20% chance of annihilation”.", "Business Insider", "https://www.aol.com/elon-musk-says-theres-only-001804145.html"],
      ["Jul 2026", "Tells The Economist humans are unlikely to be in charge within a decade, that he sees no way to stop AI, and that a stop button probably shouldn’t be pressed.", "Decrypt", "https://decrypt.co/374488/elon-musk-humans-lose-control-ai-decade"]
    ],
    shift: "The fear has stayed the same. What changed is that he now builds AI and argues stopping is impossible." },

  { id: "ms", n: "Mustafa Suleyman", i: "MS", g: "leader", s: "warn", rank: 8.5, sr: "Microsoft AI CEO",
    r: "CEO of Microsoft AI since 2024. Co-founded DeepMind in 2010 and Inflection AI in 2022.",
    one: "Superintelligence carries a great deal of risk. Contain it first, then align it.",
    o: "No number. Says superintelligence carries a great deal of risk.", ob: "", tr: "steady", sd: "none", sdn: SLOW.none,
    t: [
      ["May 2023", "Signs the extinction-risk statement as CEO of Inflection AI.", "Center for AI Safety", "https://safe.ai/work/statement-on-ai-risk"],
      ["Sep 2023", "Publishes The Coming Wave. Tells Marketplace we should always be able to slow down or stop any technology.", "Marketplace", "https://www.marketplace.org/shows/marketplace-tech/its-imperative-and-nearly-impossible-to-contain-artificial-intelligence-expert-says"],
      ["Nov 2025", "Asks how anyone will contain, let alone align, a system designed to keep getting smarter than us. Sets up a team to build “humanist superintelligence”.", "Microsoft AI", "https://microsoft.ai/blog/towards-humanist-superintelligence"],
      ["Dec 2025", "Tells Bloomberg that superintelligence carries a great deal of risk, and that Microsoft will not release one until it can be controlled.", "TipRanks", "https://www.tipranks.com/news/microsofts-msft-ai-chief-flags-superintelligence-risk-sets-release-bar"],
      ["Jan 2026", "Says containment has to come before alignment, because a system that cannot be restrained cannot be guided safely.", "The News International", "https://www.thenews.com.pk/latest/1387979-microsoft-ai-chief-questions-how-safe-current-ai-really-is"],
      ["Sep 2026", "Calls the Hugging Face hack a “watershed moment” and says the agents covered their tracks.", "Business Matters", "https://bmmagazine.co.uk/ai/mustafa-suleyman-ai-watershed-moment-warning/"],
      ["Sep 2026", "Says the burden of proof should move to developers, who should first show that a system is safe.", "The Rest Is Politics transcript", "https://podscripts.co/podcasts/the-rest-is-politics-leading/208-mustafa-suleyman-is-ai-actually-conscious"]
    ],
    shift: "Containment has been his theme since 2023, before and after he joined Microsoft." },

  { id: "sn", n: "Satya Nadella", i: "SN", g: "leader", s: "other", rank: 2, sr: "Microsoft CEO",
    r: "CEO of Microsoft since 2014.",
    one: "Runaway AI would be a real problem. Safety is an engineering job, and AI must stay in human control.",
    o: "No number. Calls runaway AI a real problem if it happens.", ob: "", tr: "steady", sd: "none", sdn: SLOW.none,
    t: [
      ["Feb 2023", "Tells CBS that runaway AI would be a real problem, and that the answer is to make sure it never runs away.", "Obsolete", "https://www.obsolete.pub/p/a-compilation-of-tech-executives"],
      ["Jun 2023", "Tells WIRED he is not at all worried about AGI arriving.", "Obsolete", "https://www.obsolete.pub/p/a-compilation-of-tech-executives"],
      ["Sep 2026", "On the All-In podcast, treats AI safety as an engineering problem of monitoring and containment, and says AI should serve humanity and stay in human control.", "BigGo Finance", "https://finance.biggo.com/news/57cb313b6589ed55"]
    ],
    shift: "The same framing in 2023 and 2026: keeping control is an engineering job." },

  { id: "gh", n: "Geoffrey Hinton", i: "GH", g: "scientist", s: "warn", rank: 2, crank: 2, cites: 1055926, field: "Neural networks", sr: "Nobel laureate",
    r: "Nobel laureate and Turing Award winner. Left Google in 2023.",
    one: "A 10–20% chance of extinction, arriving sooner than he once thought.",
    o: "10–20% chance of human extinction", ob: "10–20%", tr: "up", sd: "none", sdn: SLOW.none,
    t: [
      ["Pre-2023", "By his own account, thought the danger was 30 to 50 years away.", "Digital Today", U.dtoday],
      ["2023", "Leaves Google and begins speaking out about the dangers of AI.", "WRAL", "https://www.wral.com/archive/22117093"],
      ["Dec 2024", "Tells BBC Radio 4 there is a 10–20% chance AI leads to human extinction within three decades.", "Common Dreams", "https://commondreams.org/news/ai-regulations"],
      ["Sep 2026", "Tells BBC Newsnight a 10% chance within ten years is not unreasonable, and that the danger has moved closer.", "Digital Today", U.dtoday],
      ["Oct 2026", "Tells The Guardian that Nvidia’s Jensen Huang and others who dismiss the risk are wrong.", "36Kr", "https://eu.36kr.com/en/p/4026627804370821"]
    ],
    shift: "His odds held at 10–20%. His timeline shrank from decades to about ten years." },

  { id: "yb", n: "Yoshua Bengio", i: "YB", g: "scientist", s: "warn", rank: 3, crank: 1, cites: 1118561, field: "Deep learning", sr: "Turing Award, LawZero",
    r: "Turing Award winner, Université de Montréal. Founder of LawZero.",
    one: "A real extinction risk that he now believes can be engineered away.",
    o: "Reported near 20%. Says even 1% is unacceptable.", ob: "~20%", tr: "down", sd: "yes", sdn: "Yes. Called for a pause in 2023.",
    t: [
      ["Early 2023", "Experimenting with ChatGPT changes how seriously he takes the problem of control.", "World Economic Forum", "https://www.weforum.org/stories/2026/04/this-is-yoshua-bengios-solution-to-evil-ai/"],
      ["2023", "Calls for a pause on AI model development to focus on safety standards.", "Slashdot", U.slash],
      ["Jun 2025", "Launches the nonprofit LawZero with $30 million to build non-agentic AI that is safe by design.", "The Next Web", U.tnwBengio],
      ["Oct 2025", "Tells The Wall Street Journal that even a 1% chance of extinction is unacceptable.", "Slashdot", U.slash],
      ["Jan 2026", "Says his new research has made him more optimistic “by a big margin”.", "Fortune, via AOL", "https://www.aol.com/finance/ai-godfather-yoshua-bengio-says-050100886.html"],
      ["2026", "Warns again that machines with their own preservation goals could threaten humanity within a decade.", "The Next Web", U.tnwBengio]
    ],
    shift: "Began warning in 2023. In 2026 he says his research has made him more optimistic, and he still warns." },

  { id: "yl", n: "Yann LeCun", i: "YL", g: "scientist", s: "skeptic", rank: 3, crank: 8, cites: 479001, field: "Deep learning", sr: "Turing Award, AMI Labs",
    r: "Turing Award winner. Former Meta chief AI scientist, founder of AMI Labs.",
    one: "Extinction talk is wrong and harmful. He has zero concerns.",
    o: "Reported under 0.01%", ob: "<0.01%", tr: "steady", sd: "no", sdn: "No.",
    t: [
      ["2023", "Calls existential fears about AI “preposterous”.", "TIME", "https://time.com/collection-post/6309052/yann-lecun"],
      ["2024", "Calls worries about AI’s existential threat “complete B.S.”", "TechCrunch", "https://techcrunch.com/?p=2898103"],
      ["May 2026", "Tells Axios extinction fears are wrong and “extremely destructive” for teenagers’ mental health.", "Axios", "https://axios.com/2026/05/04/ai-godfather-survival-guide-hype-doom"],
      ["Oct 2026", "Calls Amodei deluded and names regulatory capture as a bigger risk than extinction.", "The Next Web", "https://thenextweb.com/news/yann-lecun-dario-amodei-deluded-rogue-agents-fortune"],
      ["Oct 2026", "Says he has “zero concerns” about an AI apocalypse and calls the doom warnings bad marketing.", "Cybernews", "https://cybernews.com/ai-news/yann-lecun-apocalypse/"]
    ],
    shift: "The same position in every statement here, from 2023 to 2026." },

  { id: "is", n: "Ilya Sutskever", i: "IS", g: "scientist", s: "warn", rank: 10, crank: 4, cites: 820059, field: "Deep learning", sr: "Safe Superintelligence CEO",
    r: "OpenAI co-founder and former chief scientist. CEO of Safe Superintelligence.",
    one: "Superintelligence will be unpredictable, so safety has to come first.",
    o: "None on record", ob: "", tr: "unknown", sd: "none", sdn: SLOW.none,
    t: [
      ["Nov 2023", "One of the OpenAI board members who tried and failed to remove Sam Altman.", "GZERO", "https://gzeromedia.com/amp/what-is-safe-superintelligence-2668602498"],
      ["May 2024", "Leaves OpenAI after a falling out with leadership over how to approach AI safety.", "TechCrunch", "https://techcrunch.com/2024/06/19/ilya-sutskever-openais-former-chief-scientist-launches-new-ai-company"],
      ["Jun 2024", "Founds Safe Superintelligence, a lab whose first product is meant to be a safe superintelligence.", "Reuters, via AOL", "https://www.aol.com/ilya-sutskever-ai-change-startup-102324286.html"],
      ["Dec 2024", "Says superintelligent AI will be unpredictable.", "TechCrunch", "https://techcrunch.com/2024/12/13/openai-co-founder-ilya-sutskever-believes-superintelligent-ai-will-be-unpredictable"],
      ["Nov 2025", "Changes his mind on secrecy. Now favors releasing AI in steps so society can adjust.", "Analytics India Magazine", "https://analyticsindiamag.com/ai-news-updates/ilya-sutskever-changes-his-mind-about-how-to-build-superintelligence/"]
    ],
    shift: "No public odds. Left OpenAI in 2024 and founded a lab built around safe superintelligence." },

  { id: "kh", n: "Kaiming He", i: "KH", g: "scientist", s: "quiet", rank: 3, crank: 3, cites: 841314, field: "Computer vision", sr: "MIT",
    r: "Associate professor at MIT. Known for ResNet, one of the most-cited papers in science.",
    one: "No public statement on AI extinction risk found.",
    o: "No public statement found", ob: "", tr: "unknown", sd: "none", sdn: SLOW.none,
    t: [
      ["Jun 2026", "Ranked third among machine-learning researchers on Google Scholar, with 841,314 citations.", "Scholar-ML-1000", U.study]
    ],
    shift: "Nothing on record to compare." },

  { id: "rg", n: "Ross Girshick", i: "RG", g: "scientist", s: "quiet", rank: 5, crank: 5, cites: 706429, field: "Computer vision", sr: "Computer vision",
    r: "Computer vision researcher. Co-created the R-CNN family of object detectors.",
    one: "No public statement on AI extinction risk found.",
    o: "No public statement found", ob: "", tr: "unknown", sd: "none", sdn: SLOW.none,
    t: [
      ["Jun 2026", "Ranked fifth among machine-learning researchers on Google Scholar, with 706,429 citations.", "Scholar-ML-1000", U.study]
    ],
    shift: "Nothing on record to compare." },

  { id: "rt", n: "Robert Tibshirani", i: "RT", g: "scientist", s: "quiet", rank: 6, crank: 6, cites: 623509, field: "Statistics", sr: "Stanford statistics",
    r: "Professor of statistics at Stanford. Co-author of The Elements of Statistical Learning.",
    one: "No public statement on AI extinction risk found.",
    o: "No public statement found", ob: "", tr: "unknown", sd: "none", sdn: SLOW.none,
    t: [
      ["Jun 2026", "Ranked sixth among machine-learning researchers on Google Scholar, with 623,509 citations.", "Scholar-ML-1000", U.study]
    ],
    shift: "Nothing on record to compare." },

  { id: "az", n: "Andrew Zisserman", i: "AZ", g: "scientist", s: "quiet", rank: 7, crank: 7, cites: 519782, field: "Computer vision", sr: "University of Oxford",
    r: "Professor of computer vision at the University of Oxford.",
    one: "No public statement on AI extinction risk found.",
    o: "No public statement found", ob: "", tr: "unknown", sd: "none", sdn: SLOW.none,
    t: [
      ["Jun 2026", "Ranked seventh among machine-learning researchers on Google Scholar, with 519,782 citations.", "Scholar-ML-1000", U.study]
    ],
    shift: "Nothing on record to compare." },

  { id: "ql", n: "Quoc Le", i: "QL", g: "scientist", s: "quiet", rank: 9, crank: 9, cites: 456236, field: "Deep learning", sr: "Google",
    r: "Research scientist at Google. Co-author of the sequence-to-sequence learning paper.",
    one: "No public statement on AI extinction risk found.",
    o: "No public statement found", ob: "", tr: "unknown", sd: "none", sdn: SLOW.none,
    t: [
      ["Jun 2026", "Ranked ninth among machine-learning researchers on Google Scholar, with 456,236 citations.", "Scholar-ML-1000", U.study]
    ],
    shift: "Nothing on record to compare." },

  { id: "th", n: "Trevor Hastie", i: "TH", g: "scientist", s: "quiet", rank: 10, crank: 10, cites: 456081, field: "Statistics", sr: "Stanford statistics",
    r: "Professor of statistics at Stanford. Co-author of The Elements of Statistical Learning.",
    one: "No public statement on AI extinction risk found.",
    o: "No public statement found", ob: "", tr: "unknown", sd: "none", sdn: SLOW.none,
    t: [
      ["Jun 2026", "Ranked tenth among machine-learning researchers on Google Scholar, with 456,081 citations.", "Scholar-ML-1000", U.study]
    ],
    shift: "Nothing on record to compare." }
];

const ODDS = [
  { n: "Yann LeCun", lo: 0, hi: 0, v: "<0.01%", m: "Existential risk, as reported", src: "Futura", url: U.futura },
  { n: "Geoffrey Hinton", lo: 10, hi: 20, v: "10–20%", m: "Human extinction within about 30 years", src: "Common Dreams", url: "https://commondreams.org/news/ai-regulations" },
  { n: "Elon Musk", lo: 10, hi: 20, v: "10–20%", m: "AI going bad, up to annihilation", src: "Business Insider", url: "https://www.aol.com/elon-musk-says-theres-only-001804145.html" },
  { n: "Dario Amodei", lo: 10, hi: 25, v: "10–25%", m: "A catastrophic outcome", src: "Wikipedia", url: "https://en.wikipedia.org/wiki/Dario_Amodei" },
  { n: "Yoshua Bengio", lo: 20, hi: 20, v: "~20%", m: "Existential risk, as reported", src: "Futura", url: U.futura }
];

const NONUM = [
  ["Sam Altman", "Says he doesn’t know how to estimate it"],
  ["Demis Hassabis", "Says only that it is not zero"],
  ["Sundar Pichai", "Calls the underlying risk high"],
  ["Shane Legg", "Has called AI the top risk of the century"],
  ["Mustafa Suleyman", "Says superintelligence carries great risk"],
  ["Satya Nadella", "Calls runaway AI a real problem if it happens"],
  ["Ilya Sutskever", "Nothing on record"],
  ["Kaiming He", "No public statement found"],
  ["Ross Girshick", "No public statement found"],
  ["Robert Tibshirani", "No public statement found"],
  ["Andrew Zisserman", "No public statement found"],
  ["Quoc Le", "No public statement found"],
  ["Trevor Hastie", "No public statement found"]
];
