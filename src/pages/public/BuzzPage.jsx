import { useState } from 'react';
import {
  Sparkles,
  RefreshCw,
  ExternalLink,
  Utensils,
  Radio,
  Flame,
  ChevronLeft,
  ChevronRight,
  Compass,
  Lightbulb,
  MapPin,
  ChevronDown,
  ChevronUp,
  Search,
} from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { SocialShareIcons } from '../../components/common/SocialShareIcons';
import { usePrototype } from '../../context/PrototypeContext';

const WEIRD_FACTS = [
  {
    text: 'In Switzerland, it is illegal to own just one guinea pig; they must be kept in pairs because they get lonely.',
    source: 'Swiss Animal Protection',
  },
  {
    text: 'A town in Alaska called Talkeetna elected a cat named Stubbs as honorary mayor for 20 years.',
    source: 'Alaska Historical Archive',
  },
  {
    text: 'Honey never spoils. Archaeologists have found 3,000-year-old honey in Egyptian tombs that was still perfectly edible.',
    source: 'Smithsonian Magazine',
  },
];

const EXPLORE_MORE = [
  {
    title: 'Fun Trivia',
    description: 'Thousands of trivia quizzes covering every topic imaginable.',
    url: 'https://www.funtrivia.com',
    domain: 'funtrivia.com',
  },
  {
    title: 'Click Orlando',
    description: 'Local news, weather, and breaking stories from Orlando and Central Florida.',
    url: 'https://www.clickorlando.com',
    domain: 'clickorlando.com',
  },
  {
    title: 'Today in History',
    description: 'Important events that happened on this date throughout history.',
    url: 'https://www.history.com/this-day-in-history',
    domain: 'history.com',
  },
  {
    title: 'Fact Monster',
    description: 'Reference site packed with facts, trivia, and educational content.',
    url: 'https://www.factmonster.com',
    domain: 'factmonster.com',
  },
  {
    title: 'Kissimmee Weather',
    description: 'Live 10-day & hourly forecast for Kissimmee, FL.',
    url: 'https://weather.com/weather/today/l/Kissimmee+FL',
    domain: 'weather.com',
  },
];

const BOING_BOING_STORIES = [
  {
    id: 'bb-1',
    title: 'These 3D-printed toy foods look better than store-bought ones',
    summary:
      'This tech-savvy parent has 3D-printed an entire play kitchen for their kid, including an egg that cracks open and pours out.',
    author: 'Popkin',
    date: 'Dec 15, 2026',
    url: 'https://boingboing.net',
  },
  {
    id: 'bb-2',
    title: 'Vintage Florida roadside postcards digitized in high resolution',
    summary:
      'A collector spent three years scanning 1950s and 1960s Highway 192 citrus stand and motor-court postcards across Central Florida.',
    author: 'Boing Boing',
    date: 'Dec 14, 2026',
    url: 'https://boingboing.net',
  },
  {
    id: 'bb-3',
    title: 'How solar backyard weather stations are mapping neighborhood microclimates',
    summary:
      'Compact porch sensors now log afternoon rain bursts and wind gusts down to individual cul-de-sacs.',
    author: 'Boing Boing',
    date: 'Dec 13, 2026',
    url: 'https://boingboing.net',
  },
];

const DID_YOU_KNOW = [
  'Honey never spoils. Archaeologists have found 3,000-year-old honey in Egyptian tombs that was still perfectly edible.',
  'A group of flamingos is called a "flamboyance", which is very on-brand for Florida.',
  'Octopuses have three hearts, blue blood, and can taste with their arms.',
  'The average person walks about 100,000 miles in their lifetime, roughly four trips around the Earth.',
];

const FLORIDA_FUN_FACTS = [
  'Florida is the only state in the continental U.S. where you can find both alligators and crocodiles living in the wild.',
  'Kissimmee, our very own backyard, is one of the most visited cities in the entire United States.',
  'Florida has no natural lakes over 10 feet deep; most are shallow sinkholes formed over thousands of years.',
  'The state of Florida is wider than it is tall: it spans 361 miles east to west but only 160 miles north to south.',
];

const ODD_NEWS = [
  'A man in Japan once returned a library book that was 50 years overdue. The fine was waived.',
  'Scientists discovered that cows have best friends and get stressed when separated from them.',
  'A town in Alaska called Talkeetna elected a cat named Stubbs as honorary mayor for 20 years.',
  'In Switzerland, it is illegal to own just one guinea pig; they must be kept in pairs because they get lonely.',
];

const FLORIDA_ORIGINALS = [
  {
    name: 'Florida Key Lime Pie',
    group: 'Florida Originals',
    text: 'Mix 3 egg yolks with 14 oz sweetened condensed milk and 1/2 cup Key lime juice. Pour into a graham cracker crust and bake at 350°F for 15 min. Chill and top with whipped cream.',
  },
  {
    name: 'Cuban Black Beans & Rice',
    group: 'Florida Originals',
    text: 'Sauté onion, green pepper, and garlic in olive oil. Add black beans, cumin, oregano, bay leaf, and a splash of vinegar. Simmer 20 min and serve over white rice.',
  },
  {
    name: 'Florida Stone Crab Dip',
    group: 'Florida Originals',
    text: 'Blend cream cheese, mayo, Old Bay seasoning, lemon juice, and flaked stone crab meat. Chill 1 hour and serve with crackers or toasted baguette slices.',
  },
  {
    name: 'Mango Salsa',
    group: 'Florida Originals',
    text: 'Dice 2 ripe mangoes, 1/2 red onion, 1 jalapeño, and fresh cilantro. Toss with lime juice and a pinch of salt. Perfect with grilled fish or tortilla chips.',
  },
];

const ONLINE_RECIPES = [
  { name: 'Turkey Chili', group: 'Online Sources', text: 'Lean ground turkey, kidney beans, corn, and crushed tomatoes simmered with chili powder. Ready in 45 minutes.' },
  { name: 'Tunisian Shakshuka', group: 'Online Sources', text: 'Eggs poached in a spiced tomato sauce with harissa, bell pepper, and lemon. 30 minutes, one pan.' },
  { name: 'Verde Pozole (Green Pozole)', group: 'Online Sources', text: 'Tender pork and hominy in a vibrant tomatillo-poblano broth, garnished with avocado and lime.' },
  { name: 'Sweet Potato Black Bean Empanadas', group: 'Online Sources', text: 'Wholesome baked empanadas stuffed with sweet potato and black beans. Great for a gathering.' },
  { name: 'Mango Lassi', group: 'Online Sources', text: 'Frozen mango, plain yogurt, honey, and cardamom blended smooth for a hot Florida afternoon.' },
  { name: 'Peach & Blueberry Crisp with Oat Topping', group: 'Online Sources', text: 'Fresh or frozen peaches and blueberries under a golden oat crumble. Baked in 30 minutes.' },
  { name: 'Sweet Potato Pie Bars', group: 'Online Sources', text: 'Creamy sweet potato filling on a whole wheat oat crust, topped with maple-glazed pecans.' },
  { name: 'Mango Strawberry Pops', group: 'Online Sources', text: 'Layered mango and strawberry popsicles with honey and lemon. Blend, pour, and freeze overnight.' },
  { name: 'Tropical Fruit Salad in Ginger Syrup', group: 'Online Sources', text: 'Oranges, mango, and banana tossed in a light homemade ginger syrup with coconut.' },
  { name: 'Strawberry Pineapple Refresco', group: 'Online Sources', text: 'Fresh strawberries and pineapple blended with lime and honey, topped with sparkling water.' },
];

const ALL_RECIPES = [...FLORIDA_ORIGINALS, ...ONLINE_RECIPES];

export function BuzzPage() {
  const { designVersion } = usePrototype();
  const [factIdx, setFactIdx] = useState(0);
  const [bbIdx, setBbIdx] = useState(0);

  // Version A state
  const [aFactTab, setAFactTab] = useState('didyouknow');
  const [openOnlineIdx, setOpenOnlineIdx] = useState(0);

  // Version B state
  const [bRecipeFilter, setBRecipeFilter] = useState('All');

  // Version C state
  const [cTab, setCTab] = useState('highlights'); // 'highlights' | 'facts' | 'recipes' | 'share'
  const [cRecipeSearch, setCRecipeSearch] = useState('');
  const [cRecipeGroup, setCRecipeGroup] = useState('All');

  // Interactive Resident Poll
  const [pollVote, setPollVote] = useState(null);
  const [pollCounts, setPollCounts] = useState({
    recipes: 12,
    events: 9,
    wildlife: 14,
    trivia: 7,
  });

  const handlePollVote = (option) => {
    if (pollVote === option) return;
    setPollCounts((prev) => ({
      ...prev,
      ...(pollVote ? { [pollVote]: prev[pollVote] - 1 } : {}),
      [option]: prev[option] + 1,
    }));
    setPollVote(option);
  };

  const totalVotes = Object.values(pollCounts).reduce((sum, n) => sum + n, 0);

  const currentFact = WEIRD_FACTS[factIdx];
  const currentBb = BOING_BOING_STORIES[bbIdx];

  return (
    <div>
      <PageHeader
        section={designVersion === 'A' ? 'resources' : 'news'}
        eyebrow="Community Fun"
        title="The Hamlet Buzz"
        description="Your daily dose of weird facts, Boing Boing curiosities, Florida facts, odd news, and community recipes."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'The Hamlet Buzz' }]}
      />

      <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================
            VERSION A: Warm Editorial Magazine & Accordion Digest
           ================================================================ */}
        {designVersion === 'A' && (
          <div className="space-y-10">
            {/* Editorial 2-Col Lead: Pull-Quote Left + Stacked Boing Boing Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 bg-card border-2 border-primary/15 rounded-3xl p-7 flex flex-col justify-between gap-6 shadow-sm">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      Weird Fact of the Day
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">7,700+ FL Lakes</span>
                  </div>
                  <blockquote className="text-2xl font-heading font-bold text-primary leading-snug">
                    “{currentFact.text}”
                  </blockquote>
                  <p className="text-xs text-muted-foreground">{currentFact.source}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setFactIdx((i) => (i + 1) % WEIRD_FACTS.length)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold hover:bg-primary/90 self-start"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Read Next Fact</span>
                </button>
              </div>

              <div className="lg:col-span-7 bg-card border border-border rounded-3xl p-6 sm:p-7 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Radio className="w-5 h-5 text-accent" aria-hidden="true" />
                    <h2 className="text-lg font-bold text-primary">Boing Boing: Editorial Picks</h2>
                  </div>
                  <a
                    href="https://boingboing.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-accent hover:underline"
                  >
                    BoingBoing.net →
                  </a>
                </div>
                <div className="divide-y divide-border">
                  {BOING_BOING_STORIES.map((story) => (
                    <div key={story.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span className="font-semibold text-accent">{story.author}</span>
                        <span>{story.date}</span>
                      </div>
                      <h3 className="text-sm font-bold text-primary">{story.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{story.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tabbed Facts & Odd News Reader */}
            <div className="bg-muted/50 border border-border rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-primary">Curiosities &amp; Odd News</h2>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'didyouknow', label: 'Did You Know?', icon: Lightbulb },
                    { id: 'florida', label: 'Florida Fun Facts', icon: MapPin },
                    { id: 'oddnews', label: 'Odd News', icon: Flame },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setAFactTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                          aFactTab === tab.id
                            ? 'bg-primary text-white'
                            : 'bg-card border border-border text-primary hover:bg-muted'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(aFactTab === 'didyouknow'
                  ? DID_YOU_KNOW
                  : aFactTab === 'florida'
                  ? FLORIDA_FUN_FACTS
                  : ODD_NEWS
                ).map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-card border border-border rounded-2xl p-5 flex items-start gap-3"
                  >
                    <span className="text-sm font-bold text-accent">0{idx + 1}</span>
                    <p className="text-sm text-foreground/90 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Explore More Pill Strip */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mr-2">
                <Compass className="w-4 h-4 text-accent" aria-hidden="true" />
                Explore More:
              </span>
              {EXPLORE_MORE.map((item) => (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-card border border-border text-xs font-semibold text-primary hover:border-accent transition-colors"
                >
                  <span>{item.title}</span>
                  <ExternalLink className="w-3 h-3 text-accent" aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* Split Cookbook: Left Florida Originals, Right Accordion Online Recipes */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-accent" aria-hidden="true" />
                  <h2 className="text-xl font-bold text-primary">Florida Originals</h2>
                </div>
                <div className="space-y-3">
                  {FLORIDA_ORIGINALS.map((rec) => (
                    <div
                      key={rec.name}
                      className="bg-card border border-border rounded-2xl p-5 space-y-1 shadow-sm"
                    >
                      <h3 className="text-base font-bold text-primary">{rec.name}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {rec.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <h2 className="text-xl font-bold text-primary">
                  Online Community Recipes ({ONLINE_RECIPES.length})
                </h2>
                <div className="bg-card border border-border rounded-2xl divide-y divide-border overflow-hidden shadow-sm">
                  {ONLINE_RECIPES.map((rec, idx) => {
                    const isOpen = openOnlineIdx === idx;
                    return (
                      <div key={rec.name}>
                        <button
                          type="button"
                          onClick={() => setOpenOnlineIdx(isOpen ? -1 : idx)}
                          className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-muted/40"
                        >
                          <span className="text-sm font-bold text-primary">{rec.name}</span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-accent" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-muted-foreground" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 text-xs text-muted-foreground leading-relaxed">
                            {rec.text}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            VERSION B: Dark-Accent Command Hub & Sticky Sidebar (12-Col)
           ================================================================ */}
        {designVersion === 'B' && (
          <div className="space-y-8">
            {/* Top 3-Widget Architectural Strip */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 bg-primary text-white rounded-2xl p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-widest font-semibold text-accent">
                    Weird Fact of the Day
                  </span>
                  <p className="text-base font-bold leading-snug">“{currentFact.text}”</p>
                  <p className="text-[11px] text-white/70">{currentFact.source}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setFactIdx((i) => (i + 1) % WEIRD_FACTS.length)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline self-start"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Next Fact</span>
                </button>
              </div>

              <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 flex flex-col justify-center text-center">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-accent">
                  By the Numbers
                </p>
                <p className="text-3xl font-bold font-heading text-primary mt-1">7,700+</p>
                <p className="text-xs text-muted-foreground mt-1">Florida Lakes</p>
              </div>

              <div className="lg:col-span-5 bg-card border border-border rounded-2xl p-6 flex flex-col justify-between gap-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                    <Radio className="w-4 h-4 text-accent" aria-hidden="true" />
                    Boing Boing Live
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    LIVE • {bbIdx + 1}/{BOING_BOING_STORIES.length}
                  </span>
                </div>
                <div>
                  <h2 className="text-sm font-bold text-primary">{currentBb.title}</h2>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {currentBb.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <a
                    href={currentBb.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-accent hover:underline"
                  >
                    See all on Boing Boing →
                  </a>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      aria-label="Previous story"
                      onClick={() =>
                        setBbIdx(
                          (i) => (i - 1 + BOING_BOING_STORIES.length) % BOING_BOING_STORIES.length
                        )
                      }
                      className="p-1.5 rounded-lg border border-border hover:bg-muted"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next story"
                      onClick={() => setBbIdx((i) => (i + 1) % BOING_BOING_STORIES.length)}
                      className="p-1.5 rounded-lg border border-border hover:bg-muted"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 12-Col Main Body + Sticky Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-8">
                {/* Explore More Directory Table */}
                <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                  <div className="px-5 py-4 bg-muted/60 border-b border-border flex items-center gap-2">
                    <Compass className="w-4 h-4 text-accent" aria-hidden="true" />
                    <h2 className="text-base font-bold text-primary">Explore More Resources</h2>
                  </div>
                  <div className="sm:hidden divide-y divide-border">
                    {EXPLORE_MORE.map((item) => (
                      <a
                        key={item.title}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-4 space-y-1 hover:bg-muted/30"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-primary">{item.title}</span>
                          <span className="font-semibold text-accent shrink-0">
                            {item.domain} →
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </a>
                    ))}
                  </div>

                  <table className="hidden sm:table w-full text-left text-xs">
                    <tbody className="divide-y divide-border">
                      {EXPLORE_MORE.map((item) => (
                        <tr key={item.title} className="hover:bg-muted/30">
                          <td className="py-3 px-5 font-bold text-primary whitespace-nowrap">
                            {item.title}
                          </td>
                          <td className="py-3 px-5 text-muted-foreground">{item.description}</td>
                          <td className="py-3 px-5 text-right whitespace-nowrap">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-accent hover:underline"
                            >
                              {item.domain} →
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 3-Column Facts Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { title: 'Did You Know?', items: DID_YOU_KNOW },
                    { title: 'Florida Fun Facts', items: FLORIDA_FUN_FACTS },
                    { title: 'Odd News', items: ODD_NEWS },
                  ].map((col) => (
                    <div
                      key={col.title}
                      className="bg-card border border-border rounded-2xl p-5 space-y-3 shadow-sm"
                    >
                      <h3 className="text-sm font-bold text-primary border-b border-border pb-2">
                        {col.title}
                      </h3>
                      <ul className="space-y-2.5 text-xs text-muted-foreground leading-relaxed">
                        {col.items.map((t, i) => (
                          <li key={i}>• {t}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Filterable Recipes Table */}
                <div className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg font-bold text-primary">Community Recipes</h2>
                    <div className="flex gap-1.5">
                      {['All', 'Florida Originals', 'Online Sources'].map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setBRecipeFilter(g)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                            bRecipeFilter === g
                              ? 'bg-primary text-white'
                              : 'bg-muted text-primary hover:bg-muted/80'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="divide-y divide-border">
                    {ALL_RECIPES.filter(
                      (r) => bRecipeFilter === 'All' || r.group === bRecipeFilter
                    ).map((rec) => (
                      <div key={rec.name} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                            {rec.group}
                          </span>
                          <h3 className="text-sm font-bold text-primary">{rec.name}</h3>
                          <p className="text-xs text-muted-foreground">{rec.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
                <div className="bg-primary text-white rounded-2xl p-5 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">
                    Share The Hamlet Buzz
                  </p>
                  <SocialShareIcons />
                </div>
              </aside>
            </div>
          </div>
        )}

        {/* ================================================================
            VERSION C: Interactive Tabbed Workspace + Weird Fact Ticker
           ================================================================ */}
        {designVersion === 'C' && (
          <div className="space-y-6">
            {/* Compact Weird Fact Ticker */}
            <div className="bg-primary text-white rounded-2xl p-4 sm:px-5 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
              <div className="flex items-center justify-between gap-2 sm:contents">
                <span className="px-2.5 py-0.5 rounded bg-accent text-white text-[11px] font-bold uppercase tracking-wider shrink-0 sm:order-1">
                  Weird Fact
                </span>
                <button
                  type="button"
                  onClick={() => setFactIdx((i) => (i + 1) % WEIRD_FACTS.length)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white shrink-0 sm:order-3 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>Next</span>
                </button>
              </div>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed sm:flex-1 sm:order-2">
                {currentFact.text}
              </p>
            </div>

            {/* 4-Tab Workspace Navigation */}
            <div className="flex flex-wrap gap-2 border-b border-border pb-3">
              {[
                { id: 'highlights', label: 'Daily Highlights & Boing Boing' },
                { id: 'facts', label: 'Florida Facts & Odd News (12)' },
                { id: 'recipes', label: `Community Recipes (${ALL_RECIPES.length})` },
                { id: 'share', label: 'Resident Poll & Share' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCTab(t.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    cTab === t.id
                      ? 'bg-accent text-white shadow-sm'
                      : 'bg-card border border-border text-primary hover:bg-muted'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {cTab === 'highlights' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Radio className="w-5 h-5 text-accent" aria-hidden="true" />
                      <h2 className="text-lg font-bold text-primary">Boing Boing: Live Feed</h2>
                    </div>
                    <span className="text-xs font-semibold text-emerald-700">
                      Story {bbIdx + 1} of {BOING_BOING_STORIES.length}
                    </span>
                  </div>
                  <div className="bg-muted/50 border border-border rounded-xl p-5 space-y-2">
                    <h3 className="text-base font-bold text-primary">{currentBb.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {currentBb.summary}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {currentBb.author} • {currentBb.date}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href={currentBb.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline whitespace-nowrap"
                    >
                      <span>Boing Boing</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setBbIdx(
                            (i) => (i - 1 + BOING_BOING_STORIES.length) % BOING_BOING_STORIES.length
                          )
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border text-xs font-semibold text-primary hover:bg-muted whitespace-nowrap"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Prev</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setBbIdx((i) => (i + 1) % BOING_BOING_STORIES.length)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary/90 whitespace-nowrap"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 gap-3">
                  {EXPLORE_MORE.map((item) => (
                    <a
                      key={item.title}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-card border border-border rounded-xl p-4 flex items-center justify-between gap-3 hover:border-accent transition-colors"
                    >
                      <div>
                        <h3 className="text-sm font-bold text-primary">{item.title}</h3>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {cTab === 'facts' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {[
                  { title: 'Did You Know?', icon: Lightbulb, items: DID_YOU_KNOW },
                  { title: 'Florida Fun Facts', icon: MapPin, items: FLORIDA_FUN_FACTS },
                  { title: 'Odd News', icon: Flame, items: ODD_NEWS },
                ].map((col) => {
                  const Icon = col.icon;
                  return (
                    <div
                      key={col.title}
                      className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-5 h-5 text-accent" aria-hidden="true" />
                        <h2 className="text-base font-bold text-primary">{col.title}</h2>
                      </div>
                      <div className="space-y-3">
                        {col.items.map((text, i) => (
                          <div key={i} className="p-3 rounded-xl bg-muted/40 text-xs text-foreground/90 leading-relaxed">
                            {text}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {cTab === 'recipes' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex gap-2">
                    {['All', 'Florida Originals', 'Online Sources'].map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setCRecipeGroup(g)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                          cRecipeGroup === g
                            ? 'bg-primary text-white'
                            : 'bg-card border border-border text-primary hover:bg-muted'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={cRecipeSearch}
                      onChange={(e) => setCRecipeSearch(e.target.value)}
                      placeholder="Search recipes..."
                      aria-label="Search recipes"
                      className="w-full pl-8 pr-3 py-2 rounded-lg border border-border bg-card text-xs text-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {ALL_RECIPES.filter((r) => {
                    if (cRecipeGroup !== 'All' && r.group !== cRecipeGroup) return false;
                    if (cRecipeSearch.trim()) {
                      const q = cRecipeSearch.toLowerCase();
                      return (
                        r.name.toLowerCase().includes(q) || r.text.toLowerCase().includes(q)
                      );
                    }
                    return true;
                  }).map((rec) => (
                    <div
                      key={rec.name}
                      className="bg-card border border-border rounded-2xl p-5 space-y-1.5 shadow-sm"
                    >
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                        {rec.group}
                      </span>
                      <h3 className="text-base font-bold text-primary">{rec.name}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{rec.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {cTab === 'share' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-accent">
                      Resident Quick Poll
                    </p>
                    <h2 className="text-lg font-bold text-primary">
                      What should we feature more in The Hamlet Buzz?
                    </h2>
                    <p className="text-xs text-muted-foreground mt-1">
                      Tap an option to vote ({totalVotes} neighbor votes).
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { id: 'wildlife', label: 'Local Kissimmee Wildlife & Parks' },
                      { id: 'recipes', label: 'Neighbor Recipes & Kitchen Tips' },
                      { id: 'events', label: 'Local Weekend Events & Markets' },
                      { id: 'trivia', label: 'Florida History & Fun Trivia' },
                    ].map((opt) => {
                      const count = pollCounts[opt.id];
                      const pct = totalVotes ? Math.round((count / totalVotes) * 100) : 0;
                      const selected = pollVote === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handlePollVote(opt.id)}
                          className={`w-full text-left rounded-xl border p-3 transition-colors ${
                            selected
                              ? 'border-accent bg-accent/10'
                              : 'border-border bg-background hover:bg-muted/50'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs font-semibold text-primary mb-1.5">
                            <span>{opt.label}</span>
                            <span className="text-accent">{pct}%</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full rounded-full bg-accent transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-primary text-white rounded-2xl p-6 space-y-4">
                  <h2 className="text-lg font-bold">Share The Hamlet Buzz</h2>
                  <p className="text-xs text-white/80">
                    Facts are updated periodically for community entertainment. Sources include NOAA,
                    Florida Fish &amp; Wildlife, and trivia archives.
                  </p>
                  <SocialShareIcons />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
