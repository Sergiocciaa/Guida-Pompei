import React, { useMemo, useState } from 'react';
import { BookOpen, Info, Search, X } from 'lucide-react';
import { GLOSSARIO_POMPEI } from '../data/pompeiGuide';

export const GlossaryPanel: React.FC = () => {
  const [query, setQuery] = useState('');

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARIO_POMPEI;
    return GLOSSARIO_POMPEI.filter(
      (v) =>
        v.termine.toLowerCase().includes(q) ||
        v.definizione.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-4">
      {/* Glossary Section */}
      <section className="bg-white border border-stone-border rounded-3xl overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-stone-border space-y-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-pompeian" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-bold text-obsidian">
              Glossario archeologico
            </h2>
          </div>
          <p className="text-xs text-slate-ink">
            Termini architettonici e storici contrassegnati con asterisco (*) nella guida ufficiale
          </p>

          <div className="flex items-center bg-travertine border border-stone-border rounded-2xl px-3.5 min-h-[46px] focus-within:border-pompeian">
            <Search className="w-4 h-4 text-slate-ink shrink-0 mr-2.5" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cerca termine (es. atrio, triclinio, larario)..."
              aria-label="Cerca nel glossario"
              className="w-full bg-transparent text-sm text-obsidian placeholder:text-slate-ink/70 focus:outline-none py-2"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Cancella ricerca glossario"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-ink hover:text-obsidian"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <dl className="divide-y divide-stone-border/80">
          {filteredTerms.map((item) => (
            <div key={item.termine} className="px-5 sm:px-6 py-4 space-y-1">
              <dt className="text-[15px] font-bold text-pompeian">{item.termine}</dt>
              <dd className="text-sm text-obsidian leading-relaxed">{item.definizione}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Practical Visitor Rules Summary from Guide p. 141-142 */}
      <section className="bg-white border border-stone-border rounded-3xl p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2">
          <Info className="w-5 h-5 text-pompeian" aria-hidden="true" />
          <h3 className="font-serif text-lg font-bold text-obsidian">
            Informazioni utili per la visita
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-obsidian leading-relaxed pt-1">
          <div className="space-y-1">
            <p className="font-semibold text-obsidian">Ingressi e biglietterie</p>
            <p className="text-slate-ink">
              Porta Marina, Piazza Esedra e Piazza Anfiteatro. Il varco di Villa dei Misteri è di
              sola uscita.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-obsidian">Bagagli e ristoro</p>
            <p className="text-slate-ink">
              Zaini superiori a 30x30x15 cm vanno depositati al guardaroba. Aree ristoro e primo
              soccorso presso il Foro (081 8575404).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
