/* The record: every person, statement and source on the page. */
const STANCE = { warn: "Warn of serious risk", other: "See it differently", skeptic: "Say the fear is overblown" };
const STANCE_ONE = { warn: "Warns of serious risk", other: "Sees it differently", skeptic: "Says the fear is overblown" };
const TREND = {
  up: ["↗", "More worried"], steady: ["→", "Steady"], swing: ["↔", "Back and forth"],
  down: ["↘", "More hopeful"], unknown: ["·", "Too little to tell"]
};
const SLOW = { yes: "Yes", open: "Open to it", no: "No", none: "No clear position found" };

const U = {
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

  { id: "mz", n: "Mark Zuckerberg", i: "MZ", g: "leader", s: "other", rank: 3, sr: "Meta CEO",
    r: "Founder and CEO of Meta.",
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

  { id: "jh", n: "Jensen Huang", i: "JH", g: "leader", s: "skeptic", rank: 3, sr: "Nvidia CEO",
    r: "Co-founder and CEO of Nvidia.",
    one: "Puts the chance of AI ending the world by 2030 at 0%. Calls doom forecasts unscientific.",
    o: "0% chance AI ends the world by 2030", ob: "0%", tr: "steady", sd: "no", sdn: "No. Says to move fast and apply existing laws.",
    t: [
      ["Nov 2023", "Says AI development should speed up, not pause, because safety itself requires better technology.", "Goldman Sachs", "https://www.goldmansachs.com/insights/articles/nvidia-ceo-huang-urges-faster-ai-development-to-make-it-safer"],
      ["Nov 2023", "Tells The New Yorker that no AI should be able to learn without a human in the loop, while dismissing doomsday scenarios.", "Obsolete", "https://www.obsolete.pub/p/a-compilation-of-tech-executives"],
      ["Jul 2026", "Warns Washington not to let “science fiction” fears about AI drive policy.", "Axios", "https://axios.com/2026/07/23/nvidia-ceo-kimi-ai-fears-trump-washington"],
      ["Sep 2026", "Tells CBS News there is a “0% chance” that AI ends the world by 2030.", "Entrepreneur", "https://www.entrepreneur.com/business-news/nvidias-jensen-huang-says-theres-a-0-chance-ai-wipes-out-humanity-by-2030"],
      ["Sep 2026", "Tells Ezra Klein that labs should not release what they cannot fix, and that labs unable to contain their experiments must be shut down.", "The Hans India", "https://www.thehansindia.com/tech/nvidia-ceo-takes-a-firm-stand-labs-unable-to-control-ai-must-shut-down-1125273"]
    ],
    shift: "Has rejected doomsday forecasts in every statement here, from 2023 to 2026." },

  { id: "gh", n: "Geoffrey Hinton", i: "GH", g: "scientist", s: "warn", rank: 2, sr: "Nobel laureate",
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

  { id: "yb", n: "Yoshua Bengio", i: "YB", g: "scientist", s: "warn", rank: 3, sr: "Turing Award, LawZero",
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

  { id: "yl", n: "Yann LeCun", i: "YL", g: "scientist", s: "skeptic", rank: 4, sr: "Turing Award, AMI Labs",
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

  { id: "sr", n: "Stuart Russell", i: "SR", g: "scientist", s: "warn", rank: 4, sr: "UC Berkeley",
    r: "UC Berkeley professor. Co-author of the standard AI textbook.",
    one: "The current race is reckless. The risk has to be cut to near zero first.",
    o: "Declines to give one. Wants the risk cut to background levels.", ob: "", tr: "steady", sd: "yes", sdn: "Yes. Says making systems more capable isn’t sensible.",
    t: [
      ["2016", "Founds the Center for Human-Compatible AI at Berkeley.", "TIME", "https://time.com/collection/time100-ai/6309044/stuart-russell"],
      ["2019", "Publishes Human Compatible, arguing the standard way of building AI could end in catastrophe unless it is rethought.", "TechCrunch", "https://techcrunch.com/2019/10/06/human-compatible-is-a-provocative-prescription-to-re-think-ai-before-its-too-late"],
      ["2023", "Tells the US Senate that AGI carries risks “up to and including human extinction”.", "UC Berkeley", "https://cdss.berkeley.edu/news/stuart-russell-testifies-ai-regulation-us-senate-hearing"],
      ["Dec 2025", "In pre-trial testimony, says extinction risk should be no higher than background risks such as asteroids.", "PC Gamer", "https://www.pcgamer.com/software/ai/the-guy-who-literally-wrote-the-textbook-on-ai-says-when-it-comes-to-the-extinction-scenario-the-human-race-is-cooked-making-these-systems-more-capable-doesnt-seem-like-a-sensible-move/"],
      ["Feb 2026", "Says executives racing to build superintelligence are playing Russian roulette with humanity.", "Fortune, via AOL", "https://www.aol.com/finance/big-tech-execs-playing-russian-174928782.html"],
      ["Sep 2026", "Says the bigger danger in the next year or two is human misuse, such as an AI-enabled terror attack.", "AFP", "https://www.nst.com.my/amp/opinion/columnists/2026/09/1531424/could-ai-really-kill-us-all"]
    ],
    shift: "Consistent from his 2019 book to his 2026 warnings about the race between labs." },

  { id: "is", n: "Ilya Sutskever", i: "IS", g: "scientist", s: "warn", rank: 10, sr: "Safe Superintelligence CEO",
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

  { id: "an", n: "Andrew Ng", i: "AN", g: "scientist", s: "skeptic", rank: 2, sr: "Google Brain co-founder",
    r: "Google Brain and Coursera co-founder. Stanford adjunct professor.",
    one: "Extinction fears are science fiction. Fix the practical risks instead.",
    o: "None. Sees no plausible path to extinction.", ob: "", tr: "steady", sd: "no", sdn: "No.",
    t: [
      ["2015", "Compares worrying about evil AI to worrying about overpopulation on Mars.", "Quote Investigator", "https://quoteinvestigator.com/2020/10/04/mars/"],
      ["Jun 2023", "Responds to the extinction statement: “I don’t get it.”", "The Batch", "https://www.deeplearning.ai/the-batch/existential-risk-i-dont-get-it/"],
      ["Dec 2023", "Tells a US Senate forum that large companies hype fear to win rules that shut out competitors.", "The Next Web", U.tnwNg],
      ["Sep 2026", "Tells Bloomberg TV extinction warnings are “much more science fiction than science”.", "The Next Web", U.tnwNg]
    ],
    shift: "The same position for eleven years." },

  { id: "fl", n: "Fei-Fei Li", i: "FL", g: "scientist", s: "skeptic", rank: 1, sr: "Stanford, World Labs",
    r: "Stanford professor, creator of ImageNet, CEO of World Labs.",
    one: "Extinction risk is overhyped. Human choices decide how this goes.",
    o: "None. Calls extinction risk overhyped.", ob: "", tr: "steady", sd: "none", sdn: SLOW.none,
    t: [
      ["2024", "Says talk of human extinction is “blown out of control” and that immediate harms worry her more.", "Quartz", "https://qz.com/ai-risks-fei-fei-li-bloomberg-technology-summit-1851467054"],
      ["Feb 2025", "Opens the Paris AI summit by warning policymakers against science-fiction sensationalism.", "TechCrunch", "https://techcrunch.com/2025/02/10/ai-pioneer-fei-fei-li-says-governments-should-embrace-a-pragmatic-attitude-instead-of-an-ideological-one-on-ai"],
      ["2025", "Says she is disappointed by hyperbole on both sides, doomsday and utopia.", "Business Insider", "https://www.aol.com/articles/godmother-ai-says-she-disappointed-062400240.html"],
      ["2026", "Calls for more oversight of AI by independent institutions and the public sector. Says any threat, existential included, comes down to human choices.", "AIbase", "https://news.aibase.com/news/31296"]
    ],
    shift: "Still rejects doom talk. In 2026 she also backs more independent oversight." },

  { id: "rs", n: "Richard Sutton", i: "RS", g: "scientist", s: "other", rank: 4, sr: "Turing Award, Oak Lab",
    r: "Turing Award winner, pioneer of reinforcement learning. Founder of Oak Lab.",
    one: "AI will succeed humanity. Prepare for it instead of fearing it.",
    o: "None. Expects AI to succeed humans.", ob: "", tr: "steady", sd: "no", sdn: "No. Says the bigger risk is clamping down.",
    t: [
      ["Jul 2023", "Says in a talk that we should not fear succession by AI. We should embrace it and prepare for it.", "OfficeChai", "https://officechai.com/ai/humans-should-welcome-being-succeeded-by-ai-as-a-part-of-evolution-turing-award-winner-richard-sutton/"],
      ["Mar 2025", "On winning the Turing Award, calls AI doomers “out of line”.", "BetaKit", "https://betakit.com/new-turing-award-winner-richard-sutton-calls-doomers-out-of-line-talks-path-to-human-like-ai/"],
      ["Mar 2025", "Warns with co-winner Andrew Barto that companies release AI without enough testing.", "Heise", "https://heise.de/-10306495"],
      ["Sep 2025", "Says fear of AI is exaggerated and stoked by people who benefit from it.", "China Daily", "https://english.shanghai.gov.cn/en-2025InclusionConference/20250911/e193f66b83754554b147bb68fa25caad.html"],
      ["2025", "Tells Dwarkesh Patel that succession to AI or AI-augmented humans is inevitable, with good and bad outcomes both possible.", "Dwarkesh Podcast", "https://www.dwarkesh.com/p/richard-sutton"]
    ],
    shift: "Thinks humans will be succeeded, and that this need not be a tragedy." },

  { id: "ak", n: "Andrej Karpathy", i: "AK", g: "scientist", s: "other", rank: 1, sr: "OpenAI founding member",
    r: "OpenAI founding member. Former director of AI at Tesla.",
    one: "No sudden doom. A slow loss of control and understanding.",
    o: "None. Expects a gradual loss of control.", ob: "", tr: "steady", sd: "none", sdn: SLOW.none,
    t: [
      ["2025", "Says to “keep AI on the leash” because agents still make mistakes no human would.", "Business Insider", "https://www.aol.com/keep-ai-leash-because-far-035005777.html"],
      ["Oct 2025", "Says AGI is about a decade away, far later than most industry forecasts.", "The Neuron", "https://www.theneuron.ai/explainer-articles/andrej-karpathy-told-dwarkesh-that-agi-is-still-a-decade-away"],
      ["Oct 2025", "Says the likeliest superintelligence risk is a gradual loss of control and understanding, not a single all-powerful system.", "The Neuron", "https://www.theneuron.ai/explainer-articles/andrej-karpathy-told-dwarkesh-that-agi-is-still-a-decade-away"]
    ],
    shift: "A slower timeline and a quieter worry. Erosion, not sudden catastrophe." },

  { id: "ey", n: "Eliezer Yudkowsky", i: "EY", g: "scientist", s: "warn", rank: 1, sr: "MIRI founder",
    r: "Founder of the Machine Intelligence Research Institute.",
    one: "If anyone builds superintelligence with today’s methods, everyone dies.",
    o: "About 99.5%, as told to a New York Times reporter", ob: "99.5%", tr: "steady", sd: "yes", sdn: "Yes. Wants an international halt.",
    t: [
      ["2000s", "Builds the case, mostly online, that a superintelligence with the wrong goals would be fatal.", "The New York Times", U.nyt],
      ["2022", "Announces a “death with dignity” strategy for his institute.", "The New York Times", U.nyt],
      ["Sep 2025", "Publishes If Anyone Builds It, Everyone Dies with Nate Soares, arguing that building superintelligence would end in human extinction.", "Semafor", "https://www.semafor.com/article/09/12/2025/researchers-give-doomsday-warning-about-building-ai-too-fast"]
    ],
    shift: "The highest stated odds on this page. He has argued the case since the 2000s." }
];

const ODDS = [
  { n: "Jensen Huang", lo: 0, hi: 0, v: "0%", m: "AI ending the world by 2030", src: "Entrepreneur", url: "https://www.entrepreneur.com/business-news/nvidias-jensen-huang-says-theres-a-0-chance-ai-wipes-out-humanity-by-2030" },
  { n: "Yann LeCun", lo: 0, hi: 0, v: "<0.01%", m: "Existential risk, as reported", src: "Futura", url: U.futura },
  { n: "Geoffrey Hinton", lo: 10, hi: 20, v: "10–20%", m: "Human extinction within about 30 years", src: "Common Dreams", url: "https://commondreams.org/news/ai-regulations" },
  { n: "Elon Musk", lo: 10, hi: 20, v: "10–20%", m: "AI going bad, up to annihilation", src: "Business Insider", url: "https://www.aol.com/elon-musk-says-theres-only-001804145.html" },
  { n: "Dario Amodei", lo: 10, hi: 25, v: "10–25%", m: "A catastrophic outcome", src: "Wikipedia", url: "https://en.wikipedia.org/wiki/Dario_Amodei" },
  { n: "Yoshua Bengio", lo: 20, hi: 20, v: "~20%", m: "Existential risk, as reported", src: "Futura", url: U.futura },
  { n: "Eliezer Yudkowsky", lo: 99.5, hi: 99.5, v: "99.5%", m: "AI killing everyone, told to a reporter", src: "The New York Times", url: U.nyt }
];

const NONUM = [
  ["Sam Altman", "Says he doesn’t know how to estimate it"],
  ["Demis Hassabis", "Says only that it is not zero"],
  ["Sundar Pichai", "Calls the underlying risk high"],
  ["Shane Legg", "Has called AI the top risk of the century"],
  ["Mustafa Suleyman", "Says superintelligence carries great risk"],
  ["Satya Nadella", "Calls runaway AI a real problem if it happens"],
  ["Mark Zuckerberg", "Names concentrated power as the danger"],
  ["Stuart Russell", "Wants it cut to background levels"],
  ["Ilya Sutskever", "Nothing on record"],
  ["Andrew Ng", "Sees no plausible path to extinction"],
  ["Fei-Fei Li", "Calls extinction risk overhyped"],
  ["Richard Sutton", "Says the fear is exaggerated"],
  ["Andrej Karpathy", "Nothing on record"]
];
