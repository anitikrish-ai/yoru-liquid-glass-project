import { useMemo, useState } from "react";
import { Search, Sun, Moon, Bookmark, Play, Sparkles, SlidersHorizontal } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { GlassBadge } from "@/components/liquid-glass/glass-badge";

type Anime = {
  id: number; title: string; genre: string; year: number; score: string;
  image: string; description: string; status: string;
};

const catalogue: Anime[] = [
  { id: 1, title: "Frieren: Beyond Journey's End", genre: "Fantasy", year: 2023, score: "9.8", status: "MASTERPIECE", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900&q=85", description: "A quiet, beautiful journey through memory, magic and the meaning of time." },
  { id: 2, title: "Jujutsu Kaisen", genre: "Action", year: 2020, score: "9.2", status: "TRENDING", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900&q=85", description: "A dangerous world of curses, impossible battles and unbreakable bonds." },
  { id: 3, title: "Demon Slayer", genre: "Action", year: 2019, score: "9.1", status: "FAN FAVOURITE", image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&q=85", description: "A heartfelt quest across a world filled with demons and dazzling swordplay." },
  { id: 4, title: "Your Name", genre: "Romance", year: 2016, score: "9.4", status: "MOVIE", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=85", description: "Two strangers become connected by a mystery that bends time and distance." },
  { id: 5, title: "Attack on Titan", genre: "Action", year: 2013, score: "9.5", status: "ICONIC", image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=900&q=85", description: "Humanity fights for survival behind walls hiding a terrible truth." },
  { id: 6, title: "Violet Evergarden", genre: "Drama", year: 2018, score: "9.3", status: "EMOTIONAL", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&q=85", description: "A former soldier learns to understand love through the letters she writes." },
  { id: 7, title: "Haikyuu!!", genre: "Sports", year: 2014, score: "9.0", status: "HYPE", image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=900&q=85", description: "A high-energy volleyball story about teamwork, ambition and growth." },
  { id: 8, title: "Death Note", genre: "Mystery", year: 2006, score: "9.2", status: "THRILLER", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900&q=85", description: "A supernatural notebook sparks a battle of minds and morality." },
  { id: 9, title: "Spy x Family", genre: "Comedy", year: 2022, score: "8.9", status: "FEEL GOOD", image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=900&q=85", description: "An unusual fake family tries to keep its secrets while saving the day." },
  { id: 10, title: "Chainsaw Man", genre: "Action", year: 2022, score: "8.8", status: "DARK", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900&q=85", description: "A broke young devil hunter gets pulled into a brutal new life." },
];

const genres = ["All", "Action", "Fantasy", "Romance", "Drama", "Sports", "Mystery", "Comedy"];

export default function App() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [saved, setSaved] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem("yoru-watchlist") || "[]"); }
    catch { return []; }
  });
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("Discover");

  const filtered = useMemo(() => catalogue.filter(a =>
    (genre === "All" || a.genre === genre) &&
    a.title.toLowerCase().includes(query.toLowerCase())
  ), [genre, query]);

  function toggleSaved(id: number) {
    const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    setSaved(next);
    localStorage.setItem("yoru-watchlist", JSON.stringify(next));
  }

  const watchlist = catalogue.filter(a => saved.includes(a.id));

  return (
    <div className={`app ${dark ? "dark" : "light"}`}>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-icon">夜</span><span>yoru</span></a>
        <nav className="nav-links">
          {["Discover", "Trending", "My List"].map(item =>
            <button key={item} className={active === item ? "nav-link active" : "nav-link"}
              onClick={() => { setActive(item); document.getElementById(item === "My List" ? "watchlist" : item.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); }}>
              {item}
            </button>
          )}
        </nav>
        <div className="top-actions">
          <label className="search-wrap"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search anime..." /></label>
          <GlassButton className="theme-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">
            {dark ? <Sun size={18}/> : <Moon size={18}/>}
          </GlassButton>
        </div>
      </header>

      <main className="page">
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-vignette" />
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14}/> CURATED WORLDS · 2026</div>
            <h1>Find your next<br/><em>obsession.</em></h1>
            <p>Stories that stay with you. Discover unforgettable worlds, characters and moments worth getting lost in.</p>
            <div className="hero-tags"><span>Adventure</span><span>Fantasy</span><span>New discoveries</span></div>
            <div className="hero-buttons">
              <GlassButton material="tinted" className="hero-cta" onClick={() => document.getElementById("trending")?.scrollIntoView({behavior:"smooth"})}><Play size={16} fill="currentColor"/> Explore anime</GlassButton>
              <GlassButton className="hero-secondary" onClick={() => document.getElementById("discover")?.scrollIntoView({behavior:"smooth"})}>Browse collection</GlassButton>
            </div>
          </div>
          <div className="hero-index"><span>01</span><i/> FEATURED COLLECTION</div>
        </section>

        <section className="section" id="discover">
          <div className="section-heading">
            <div><div className="overline">YOUR NEXT CHAPTER</div><h2>Discover anime</h2><p>Find something worth staying up for.</p></div>
            <div className="result-count"><SlidersHorizontal size={15}/> {filtered.length} TITLES</div>
          </div>
          <div className="genre-row">
            {genres.map(g => <button key={g} onClick={() => setGenre(g)} className={`genre-chip ${genre === g ? "selected" : ""}`}>{g}</button>)}
          </div>
          <div className="anime-grid">
            {filtered.map(a => <AnimeTile key={a.id} anime={a} saved={saved.includes(a.id)} onSave={() => toggleSaved(a.id)} />)}
            {!filtered.length && <div className="empty">No titles found. Try a different search or genre.</div>}
          </div>
        </section>

        <section className="section" id="trending">
          <div className="section-heading"><div><div className="overline">THE COMMUNITY IS WATCHING</div><h2>Trending picks</h2><p>Popular stories to add to your list.</p></div></div>
          <div className="anime-grid">{catalogue.slice(0,5).map(a => <AnimeTile key={a.id} anime={a} saved={saved.includes(a.id)} onSave={() => toggleSaved(a.id)} />)}</div>
        </section>

        <section className="section" id="watchlist">
          <div className="section-heading"><div><div className="overline">KEEP THEM CLOSE</div><h2>Your watchlist</h2><p>Your saved anime, ready when you are.</p></div></div>
          <div className="anime-grid">
            {watchlist.map(a => <AnimeTile key={a.id} anime={a} saved onSave={() => toggleSaved(a.id)} />)}
            {!watchlist.length && <div className="empty">Your list is waiting. Save an anime to see it here.</div>}
          </div>
        </section>
        <footer><span className="footer-brand">夜 yoru</span><span>Made for the love of stories.</span><span>Anime discovery concept · Not a streaming service</span></footer>
      </main>
    </div>
  );
}

function AnimeTile({ anime, saved, onSave }: { anime: Anime; saved: boolean; onSave: () => void }) {
  return (
    <article className="anime-tile">
      <div className="poster" style={{ backgroundImage: `linear-gradient(180deg,transparent 35%,#080811dd 100%),url("${anime.image}")` }}>
        <div className="poster-top"><GlassBadge>{anime.status}</GlassBadge><span className="score">★ {anime.score}</span></div>
        <div className="poster-bottom"><span>{anime.genre} · {anime.year}</span><h3>{anime.title}</h3></div>
      </div>
      <div className="tile-actions">
        <p>{anime.description}</p>
        <GlassButton className={saved ? "save-button saved" : "save-button"} onClick={onSave}>
          <Bookmark size={15} fill={saved ? "currentColor" : "none"}/>{saved ? "Saved" : "Add to list"}
        </GlassButton>
      </div>
    </article>
  );
}