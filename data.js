/* The record: every person, statement and source on the page. */
const STANCE = { warn: "Warn of serious risk", other: "See it differently", skeptic: "Say the fear is overblown", quiet: "No public statement found" };
const STANCE_ONE = { warn: "Warns of serious risk", other: "Sees it differently", skeptic: "Says the fear is overblown", quiet: "No public statement found" };

/* Photos: add a file to faces/ and list it here, e.g. da: "faces/da.jpg". Anyone not listed shows initials. */
const PHOTOS = { da: "faces/da.jpg", sa: "faces/sa.jpg", dh: "faces/dh.jpg", sl: "faces/sl.jpg", sp: "faces/sp.jpg", em: "faces/em.jpg", mz: "faces/mz.jpg", zp: "faces/zp.jpg", am: "faces/am.jpg", ms: "faces/ms.jpg", sn: "faces/sn.jpg", gh: "faces/gh.jpg", yb: "faces/yb.jpg", yl: "faces/yl.jpg", is: "faces/is.jpg", kh: "faces/kh.jpg", rg: "faces/rg.jpg", rt: "faces/rt.jpg", az: "faces/az.jpg", ql: "faces/ql.jpg", th: "faces/th.jpg", aj: "faces/aj.jpg", cm: "faces/cm.jpg", rr: "faces/rr.jpg", ji: "faces/ji.jpg", mo: "faces/mo.jpg", gg: "faces/gg.jpg" };
const TREND = {
  up: ["↗", "More worried"], steady: ["→", "Steady"], swing: ["↔", "Back and forth"],
  down: ["↘", "More hopeful"], unknown: ["·", "Too little to tell"]
};
const SLOW = { yes: "Yes", open: "Open to it", no: "No", none: "No clear position found" };

const U = {
  fli: "https://futureoflife.org/wp-content/uploads/2026/07/AI-Safety-Index-Summer-2026-Digital.pdf",
  adsi: "https://www.adscientificindex.com/citation-ranking/",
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
    o: "10–25% chance of catastrophe", ob: "10–25%", tr: "up", sd: "yes", sdn: "Yes. Asked labs to slow in September 2026 and delayed his own next model in November.",
    t: [
      ["2016", "Lead author of “Concrete Problems in AI Safety”. It argues safety can be studied without invoking extreme superintelligence scenarios.", "arXiv", "https://arxiv.org/abs/1606.06565"],
      ["2016", "On a podcast, says he is glad someone studies extreme scenarios but prefers problems he can test on today’s systems.", "Future of Life Institute", "https://futureoflife.org/2016/08/31/transcript-concrete-problems-ai-safety-dario-amodei-seth-baum/"],
      ["2017", "Sees no reason in principle AGI couldn’t destroy humanity. Rejects the idea that this is the default outcome and calls it a “tail risk”.", "80,000 Hours", "https://80000hours.org/podcast/episodes/the-world-needs-ai-researchers-heres-how-to-become-one/"],
      ["2023", "Signs the one-line statement that extinction risk from AI should be a global priority.", "AP", U.ctv],
      ["2025", "Says there is a 25% chance things go “really, really badly”.", "TechRadar", "https://www.techradar.com/ai-platforms-assistants/claude/anthropics-ceo-gives-a-25-percent-chance-things-go-really-really-badly-with-ai"],
      ["Sep 2026", "Publishes an essay asking labs to deliberately slow model progress while safeguards catch up.", "NBC News", U.nbc],
      ["Nov 2026", "Delays training of Anthropic’s next model by at least six weeks for security and safety work, and asks Congress for laws to slow the frontier.", "TechCrunch", "https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/"],
      ["Dec 2026", "Says he would back a global, verifiable pause if China joined, and that neither Anthropic nor the US should pause alone.", "TechXplore (AFP)", "https://techxplore.com/news/2026-12-anthropic-boss-global-ai-china.html"]
    ],
    shift: "From a tail risk worth studying to stated odds, a call to slow down and a delayed model." },

  { id: "sa", n: "Sam Altman", i: "SA", g: "leader", s: "warn", rank: 9, sr: "OpenAI CEO",
    r: "CEO of OpenAI since 2019. Earlier, president of Y Combinator.",
    one: "Catastrophic risk is unacceptable. Smaller harms are a price worth paying.",
    o: "No number. Says a 10% risk would be unacceptable.", ob: "", tr: "swing", sd: "yes", sdn: "Yes. Backed pacing in September 2026 and shared limits on superintelligence in November. Prefers lighter regulation than Anthropic.",
    t: [
      ["2015", "Writes that superhuman machine intelligence is probably the greatest threat to humanity’s continued existence.", "Sam Altman’s blog", "https://blog.samaltman.com/machine-intelligence-part-1"],
      ["Jun 2015", "Says on stage at Airbnb’s Open Air conference that AI will most likely lead to the end of the world, but that there will be great companies in the meantime.", "Future of Life Institute", "https://futureoflife.org/recent-news/sam-altman-investing-in-ai-safety-research/"],
      ["2023", "Signs the extinction-risk statement.", "WebProNews", U.webpro],
      ["Jun 2025", "Publishes an essay describing a “gentle singularity”.", "StartupHub", "https://www.startuphub.ai/news/figure-sam-altman-public-position-evolution-2026-06-13"],
      ["Sep 2026", "Tells Fortune a 10% extinction risk this decade would be “unacceptable”. Backs Amodei’s call to pace the frontier.", "Reuters", U.jpost],
      ["Oct 2026", "Tells Politico the world should accept some bad things for AI’s benefits, and that OpenAI wants lighter regulation than Anthropic. Sets truly catastrophic risks, such as losing control of AI, apart as needing far more caution.", "TechRepublic", "https://www.techrepublic.com/article/news-sam-altman-ai-risk-benefits/"],
      ["Nov 2026", "Co-signs an OpenAI essay saying the company would rather never build superintelligence than give up human control of the future, and asks every lab to accept shared limits.", "The Next Web", "https://thenextweb.com/news/openai-superintelligence-limits-human-control-altman-brockman"],
      ["Dec 2026", "Says humanity is “on the eve of the singularity”, and that common limits are needed on how fast and how far AI improves itself.", "Yahoo Tech", "https://tech.yahoo.com/ai/articles/humanity-eve-singularity-altman-predicts-100002582.html"]
    ],
    shift: "His starkest statements here date from 2015, before he ran OpenAI. His later ones pointed both ways until late 2026, when he asked for limits on superintelligence." },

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
      ["Jul 2026", "Calls for government oversight and, potentially, a mandated pause on frontier research.", "Semafor", "https://www.semafor.com/article/07/14/2026/deepminds-hassabis-calls-for-ai-government-oversight"],
      ["Dec 2026", "Tells a Buckingham Palace reception that humans should always be in control, and that AI should be a tool for science rather than a fully autonomous entity.", "BBC, via MyJoyOnline", "https://www.myjoyonline.com/tech-giants-agree-to-10-rules-for-ai-development-after-meeting-with-the-king/"]
    ],
    shift: "Told others to calm down in 2017. Asked for a possible mandated pause in 2026." },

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
      ["Jul 2026", "Tells The Economist humans are unlikely to be in charge within a decade, that he sees no way to stop AI, and that a stop button probably shouldn’t be pressed.", "Decrypt", "https://decrypt.co/374488/elon-musk-humans-lose-control-ai-decade"],
      ["Dec 2026", "Tells Tim Pool “we’re in the Singularity now”, and that good outcomes are likely even if the disruption is uncomfortable.", "Daily Caller", "https://dailycaller.com/2026/12/07/elon-musk-singularity-artificial-intelligence-tim-pool/"]
    ],
    shift: "The fear has stayed the same. What changed is that he now builds AI and argues stopping is impossible." },

  { id: "mz", n: "Mark Zuckerberg", i: "MZ", g: "leader", s: "other", rank: 3, sr: "Meta CEO",
    r: "Founder and chief executive of Meta.",
    one: "Doomsday talk is irresponsible. The danger is superintelligence held by a few.",
    o: "No number. Names concentrated power as the danger.", ob: "", tr: "steady", sd: "no", sdn: "No. Says each lab can set its own pace.",
    t: [
      ["Jul 2017", "Says on Facebook Live that people who drum up doomsday scenarios about AI are “pretty irresponsible”.", "CNBC", "https://www.cnbc.com/2017/07/25/elon-musk-mark-zuckerberg-ai-knowledge-limited.html"],
      ["Apr 2024", "Tells The Verge that nothing being built in the next year is in the range of existential risk.", "Obsolete", "https://www.obsolete.pub/p/a-compilation-of-tech-executives"],
      ["Jul 2025", "Writes that superintelligence will raise new safety concerns and that Meta will be careful about what it open-sources.", "TechCrunch", "https://techcrunch.com/2025/07/30/zuckerberg-says-meta-likely-wont-open-source-all-of-its-superintelligence-ai-models"],
      ["Aug 2026", "Publishes an essay arguing that the most dangerous scenario is leading labs training powerful models and keeping them to themselves, and that a balance of power is what keeps AI safe.", "Meta", "https://about.fb.com/news/2026/08/the-future-is-for-everyone/"],
      ["Sep 2026", "Says every lab has the responsibility and the incentive to train its models safely at its own pace, days after Amodei asked labs to slow down.", "Carrier Management", "https://www.carriermanagement.com/news/2026/09/16/291989.htm"]
    ],
    shift: "Dismissed doomsday talk in 2017. Since 2025 he has written about superintelligence safety, and he names concentrated power as the danger." },

  { id: "zp", n: "Zhang Peng", sn: "Zhang", i: "ZP", g: "leader", s: "warn", rank: 4, sr: "Z.ai CEO",
    r: "Chief executive of Z.ai (Zhipu AI), the Beijing lab spun out of Tsinghua University.",
    one: "Signed the call to ban superintelligence until it can be built safely and controllably.",
    o: "No number.", ob: "", tr: "unknown", sd: "yes", sdn: "Yes. Signed the October 2025 call to ban superintelligence until it is safe.",
    t: [
      ["Sep 2025", "Says superintelligence is too vague an idea to put a date on, and that AI may beat humans in some areas by 2030 while falling far short in others.", "Malay Mail (Reuters)", "https://www.malaymail.com/news/tech-gadgets/2025/09/30/chinas-zhipu-ai-says-full-artificial-superintelligence-unlikely-by-2030/192939"],
      ["Oct 2025", "Signs the Statement on Superintelligence, which calls for a ban on developing it until it can be done safely and controllably, with public support.", "Future of Life Institute", "https://newsletter.futureoflife.org/p/fli-newsletter-october-2025"]
    ],
    shift: "Too little on record to show a change." },

  { id: "am", n: "Arthur Mensch", i: "AM", g: "leader", s: "skeptic", rank: 2, sr: "Mistral AI CEO",
    r: "Co-founder and chief executive of Mistral AI in Paris. Earlier a researcher at Google DeepMind.",
    one: "Calls the drive for superhuman AI “very religious”, and says US safety warnings cover for rivals.",
    o: "No number.", ob: "", tr: "steady", sd: "no", sdn: "No. Says Mistral has no plans to slow down.",
    t: [
      ["Apr 2024", "Tells The New York Times that tech leaders’ talk of AI surpassing humans is a “very religious” fascination.", "Fortune", "https://fortune.com/europe/2024/04/12/millennial-boss-french-openai-challenger-tech-ceos-obsession-ai-outsmarting-humans-very-religious-fascination-agi/"],
      ["Sep 2026", "Tells Le Monde that American labs use fear of AI to squeeze out competitors.", "Il Foglio", "https://www.ilfoglio.it/en/economy/2026/09/25/news/mistral-versus-the-prophets-of-the-ai-apocalypse--408644"],
      ["Sep 2026", "Tells CNBC the US safety debate is a cover for some rivals’ negligence, and that Mistral will not slow down.", "TNW", "https://thenextweb.com/news/mistral-ceo-mensch-ai-safety-debate-negligence-cnbc"]
    ],
    shift: "Dismissive of extreme-risk warnings in 2024 and in 2026." },

  { id: "gh", n: "Geoffrey Hinton", i: "GH", g: "scientist", s: "warn", rank: 2, crank: 2, cites: 1117924, field: "Neural networks", sr: "Nobel laureate",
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

  { id: "yb", n: "Yoshua Bengio", i: "YB", g: "scientist", s: "warn", rank: 3, crank: 1, cites: 1129859, field: "Deep learning", sr: "Turing Award, LawZero",
    r: "Turing Award winner, Université de Montréal. Founder of LawZero.",
    one: "A real extinction risk that he now believes can be engineered away.",
    o: "Reported near 20%. Says even 1% is unacceptable.", ob: "~20%", tr: "down", sd: "yes", sdn: "Yes. Called for a pause in 2023.",
    t: [
      ["Early 2023", "Experimenting with ChatGPT changes how seriously he takes the problem of control.", "World Economic Forum", "https://www.weforum.org/stories/2026/04/this-is-yoshua-bengios-solution-to-evil-ai/"],
      ["2023", "Calls for a pause on AI model development to focus on safety standards.", "Slashdot", U.slash],
      ["Jun 2025", "Launches the nonprofit LawZero with $30 million to build non-agentic AI that is safe by design.", "The Next Web", U.tnwBengio],
      ["Oct 2025", "Tells The Wall Street Journal that even a 1% chance of extinction is unacceptable.", "Slashdot", U.slash],
      ["Jan 2026", "Says his new research has made him more optimistic “by a big margin”.", "Fortune, via AOL", "https://www.aol.com/finance/ai-godfather-yoshua-bengio-says-050100886.html"],
      ["2026", "Warns again that machines with their own preservation goals could threaten humanity within a decade.", "The Next Web", U.tnwBengio],
      ["Nov 2026", "Tells CBS News “we’re racing towards huge dangers” and calls for a slowdown in building more capable systems.", "CBS News", "https://www.cbsnews.com/news/ai-yoshua-bengio-warns-dangers-artificial-intelligence/"]
    ],
    shift: "Began warning in 2023. In 2026 he says his research has made him more optimistic, and he still warns." },

  { id: "yl", n: "Yann LeCun", i: "YL", g: "scientist", s: "skeptic", rank: 3, crank: 50, cites: 516153, field: "Deep learning", sr: "Turing Award, AMI Labs",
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

  { id: "is", n: "Ilya Sutskever", i: "IS", g: "scientist", s: "warn", rank: 10, crank: 5, cites: 887739, field: "Deep learning", sr: "Safe Superintelligence CEO",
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
    shift: "No public odds. Left OpenAI in 2024 and founded a lab built around safe superintelligence." }
];

const ODDS = [
  { n: "Yann LeCun", lo: 0, hi: 0, v: "<0.01%", m: "Existential risk, as reported", src: "Futura", url: U.futura },
  { n: "Geoffrey Hinton", lo: 10, hi: 20, v: "10–20%", m: "Human extinction within about 30 years", src: "Common Dreams", url: "https://commondreams.org/news/ai-regulations" },
  { n: "Elon Musk", lo: 10, hi: 20, v: "10–20%", m: "AI going bad, up to annihilation", src: "Business Insider", url: "https://www.aol.com/elon-musk-says-theres-only-001804145.html" },
  { n: "Dario Amodei", lo: 10, hi: 25, v: "10–25%", m: "A catastrophic outcome", src: "Wikipedia", url: "https://en.wikipedia.org/wiki/Dario_Amodei" },
  { n: "Yoshua Bengio", lo: 20, hi: 20, v: "~20%", m: "Existential risk, as reported", src: "Futura", url: U.futura }
];

const NONUM = [
  ["Mark Zuckerberg", "Names concentrated power as the danger"],
  ["Zhang Peng", "Signed the call to ban superintelligence"],
  ["Arthur Mensch", "Says US labs use fear to squeeze out rivals"],
  ["Sam Altman", "Says he doesn’t know how to estimate it"],
  ["Demis Hassabis", "Says only that it is not zero"],
  ["Ilya Sutskever", "Nothing on record"]
];

/* The most-cited scientists alive, all fields, by career Google Scholar citations.
   AD Scientific Index world citation ranking, read 4 December 2026. The index shows no entry at rank 10. */
/* pic: the file name in faces/ for people not profiled, e.g. pic: "aj" -> PHOTOS.aj = "faces/aj.jpg". */
const CITED = [
  { rank: 1, n: "Yoshua Bengio", field: "AI", detail: "Deep learning", cites: 1129859, id: "yb" },
  { rank: 2, n: "Geoffrey Hinton", field: "AI", detail: "Neural networks", cites: 1117924, id: "gh" },
  { rank: 3, n: "Ahmedin Jemal", field: "Cancer epidemiology", cites: 1040760, pic: "aj" },
  { rank: 4, n: "Kaiming He", field: "AI", detail: "Computer vision", cites: 905993, s: "quiet", pic: "kh" },
  { rank: 5, n: "Ilya Sutskever", field: "AI", detail: "Deep learning", cites: 887739, id: "is" },
  { rank: 6, n: "Christopher Murray", field: "Global health", cites: 867894, pic: "cm" },
  { rank: 7, n: "Richard M. Ryan", field: "Psychology", cites: 826093, pic: "rr" },
  { rank: 8, n: "John Ioannidis", field: "Medical statistics", cites: 771897, pic: "ji" },
  { rank: 9, n: "Ross Girshick", field: "AI", detail: "Computer vision", cites: 760443, s: "quiet", pic: "rg" },
  { rank: 11, n: "Ali Mokdad", field: "Epidemiology", cites: 724585, pic: "mo" },
  { rank: 12, n: "Gordon Guyatt", field: "Evidence-based medicine", cites: 718850, pic: "gg" }
];
