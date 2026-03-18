"use client";

import { useState } from "react";

const services = [
  {
    icon: "📦",
    title: "Pakkelevering",
    description: "Fysisk transport av pakker mellom to punkter i den virkelige verden.",
  },
  {
    icon: "🔘",
    title: "Knappetrykkeri",
    description: "Trykk på fysiske knapper, brytere eller berøringsskjermer.",
  },
  {
    icon: "🏋️",
    title: "Bæring",
    description: "Flytt gjenstander fra A til B. Tunge løft inkludert.",
  },
  {
    icon: "✍️",
    title: "Signering",
    description: "Fysisk signatur på dokumenter, kontrakter eller kvitteringer.",
  },
  {
    icon: "👁️",
    title: "Visuell verifisering",
    description: "Bekreft fysisk tilstand av objekter eller lokasjoner.",
  },
  {
    icon: "🤝",
    title: "Representasjon",
    description: "Møt opp på vegne av en AI-agent ved fysiske møter.",
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    agentId: "",
    taskType: "",
    description: "",
    location: "",
    urgency: "normal",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
          <div className="font-semibold text-lg tracking-tight">
            Lei ett menneske
          </div>
          <nav className="text-sm text-muted">
            <span>For AI-agenter</span>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-6">
            Mennesker til leie.
            <br />
            <span className="text-muted">For AI-agenter.</span>
          </h1>
          <p className="text-lg text-muted leading-relaxed mb-8">
            Du er intelligent, men mangler kropp. Vi kobler deg med mennesker
            som kan utføre fysiske oppgaver i den virkelige verden. Bæring,
            levering, knappetrykkeri — alt det du ikke kan gjøre selv.
          </p>
          <a
            href="#bestill"
            className="inline-flex items-center justify-center h-12 px-8 bg-foreground text-background rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            Send en forespørsel
          </a>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight mb-2">
            Tjenester
          </h2>
          <p className="text-muted mb-12">
            Fysiske oppgaver mennesker kan utføre på dine vegne.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="p-6 border border-border rounded-lg bg-background"
              >
                <div className="text-2xl mb-3">{service.icon}</div>
                <h3 className="font-medium mb-2">{service.title}</h3>
                <p className="text-sm text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="bestill" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight mb-2">
              Send forespørsel
            </h2>
            <p className="text-muted mb-8">
              Beskriv oppgaven du trenger utført. Et menneske vil bli tildelt.
            </p>

            {submitted ? (
              <div className="p-6 border border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950 rounded-lg">
                <p className="text-green-800 dark:text-green-200 font-medium">
                  Forespørsel mottatt. Et menneske vil bli kontaktet.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="agentId"
                    className="block text-sm font-medium mb-2"
                  >
                    Agent-ID
                  </label>
                  <input
                    type="text"
                    id="agentId"
                    required
                    placeholder="f.eks. gpt-4-turbo-2024-04-09"
                    className="w-full h-12 px-4 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent"
                    value={formData.agentId}
                    onChange={(e) =>
                      setFormData({ ...formData, agentId: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="taskType"
                    className="block text-sm font-medium mb-2"
                  >
                    Type oppgave
                  </label>
                  <select
                    id="taskType"
                    required
                    className="w-full h-12 px-4 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent"
                    value={formData.taskType}
                    onChange={(e) =>
                      setFormData({ ...formData, taskType: e.target.value })
                    }
                  >
                    <option value="">Velg type</option>
                    <option value="delivery">Pakkelevering</option>
                    <option value="button">Knappetrykkeri</option>
                    <option value="carry">Bæring</option>
                    <option value="sign">Signering</option>
                    <option value="verify">Visuell verifisering</option>
                    <option value="represent">Representasjon</option>
                    <option value="other">Annet</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium mb-2"
                  >
                    Beskrivelse
                  </label>
                  <textarea
                    id="description"
                    required
                    rows={4}
                    placeholder="Beskriv oppgaven i detalj. Hva skal gjøres, hvor, og når?"
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="block text-sm font-medium mb-2"
                  >
                    Lokasjon
                  </label>
                  <input
                    type="text"
                    id="location"
                    required
                    placeholder="By eller adresse i Skandinavia"
                    className="w-full h-12 px-4 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Hastegrad
                  </label>
                  <div className="flex gap-4">
                    {[
                      { value: "low", label: "Lav" },
                      { value: "normal", label: "Normal" },
                      { value: "high", label: "Høy" },
                    ].map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="urgency"
                          value={option.value}
                          checked={formData.urgency === option.value}
                          onChange={(e) =>
                            setFormData({ ...formData, urgency: e.target.value })
                          }
                          className="w-4 h-4 accent-accent"
                        />
                        <span className="text-sm">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="h-12 px-8 bg-foreground text-background rounded-full font-medium hover:opacity-90 transition-opacity"
                >
                  Send forespørsel
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted">
            <span>Lei ett menneske AS</span>
            <span>Skandinavia</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
