import { liteClient as algoliasearch } from "algoliasearch/lite";
import {
  InstantSearch,
  SearchBox,
  Hits,
  Highlight
} from "react-instantsearch";

const searchClient = algoliasearch(
  import.meta.env.VITE_ALGOLIA_APP_ID,
  import.meta.env.VITE_ALGOLIA_SEARCH_KEY
);

function Hit({ hit }) {
  return (
    <div style={{ padding: "10px 0", borderBottom: "1px solid #eee" }}>
      <strong><Highlight hit={hit} attribute="title" /></strong>
      <div style={{ color: "#777", fontSize: 13 }}>{hit.category}</div>
    </div>
  );
}

function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto" }}>
      <h1>Making Search Human</h1>
      <p style={{ color: "#666" }}>
        Try typos like <b>javscrpt </b> 
        or <b>authentcation</b>; 
        or synonyms like <b>api key</b> vs <b>access token</b>.
      </p>

      <InstantSearch searchClient={searchClient} indexName={import.meta.env.VITE_ALGOLIA_INDEX}>
        <SearchBox placeholder="Search docs…" autoFocus />
        <Hits hitComponent={Hit} />
      </InstantSearch>
    </main>
  );
}

export default App