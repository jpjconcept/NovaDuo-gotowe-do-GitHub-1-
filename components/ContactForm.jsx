"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function ContactForm({ source }) {
  const [state, setState] = useState("idle");

  async function submit(event) {
    event.preventDefault();
    if (state === "pending") return;
    const form = event.currentTarget;
    setState("pending");
    try {
      const result = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
        signal: AbortSignal.timeout(20000),
      });
      if (!result.ok || !(await result.json()).ok) throw new Error();
    } catch {
      setState("error");
      return;
    }
    form.reset();
    setState("success");
    trackEvent("generate_lead", { form_name: "kontakt_novaduo" });
  }

  return (
    <form
      action="https://formspree.io/f/mdabrvqe"
      method="POST"
      onSubmit={submit}
      className="rounded-[2rem] bg-white p-5 sm:p-8 text-[#1f241f] shadow-2xl"
    >
      <input
        type="hidden"
        name="source"
        value={source}
      />

      <div className="space-y-4">
        <input
          name="name"
          autoComplete="name"
          aria-label="Imię i nazwisko"
          required
          className="w-full rounded-2xl border border-black/10 px-5 py-4 placeholder:text-black/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3d2b]"
          placeholder="Imię i nazwisko"
        />

        <input
          name="contact"
          aria-label="Telefon lub e-mail"
          required
          className="w-full rounded-2xl border border-black/10 px-5 py-4 placeholder:text-black/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3d2b]"
          placeholder="Telefon lub e-mail"
        />

        <textarea
          name="message"
          aria-label="Wiadomość"
          required
          className="min-h-32 w-full rounded-2xl border border-black/10 px-5 py-4 placeholder:text-black/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f3d2b]"
          placeholder="Wiadomość"
        />

        <label className="flex items-start gap-3 text-xs leading-5 text-black/55">
          <input
            type="checkbox"
            name="rodo"
            required
            className="mt-1 h-5 w-5 shrink-0"
          />

          <span>
            Wyrażam zgodę na kontakt telefoniczny lub mailowy w celu
            przedstawienia informacji dotyczących inwestycji NovaDuo.
          </span>
        </label>

        <details className="text-sm leading-6 text-black/75">
          <summary className="cursor-pointer py-2 font-semibold text-[#1f3d2b] underline underline-offset-4">Jak wykorzystujemy Twoje dane?</summary>
          <p>Administratorem jest JPJ Concept Sp. z o.o., ul. Nowowiejska 58A, 05-850 Pogroszew. Korzystamy z podanego imienia, nazwiska, kontaktu i wiadomości, aby odpowiedzieć na zapytanie o NovaDuo. Formularz obsługuje <a className="underline" href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Formspree</a>.</p>
          <p className="mt-2">Podanie danych jest dobrowolne i potrzebne do wysłania formularza. Zgodę na kontakt możesz wycofać. W sprawie dostępu do danych, ich poprawienia lub usunięcia napisz na <a className="underline" href="mailto:kontakt@jpjconcept.pl">kontakt@jpjconcept.pl</a>.</p>
        </details>
        <button
          type="submit"
          disabled={state === "pending"}
          className="h-12 w-full rounded-full bg-[#1f3d2b] px-5 font-medium text-white transition hover:bg-[#152b1e]"
        >
          {state === "pending" ? "Wysyłanie…" : "Wyślij zapytanie"}
        </button>
        <p role="status" className="text-sm leading-6">
          {state === "success" && "Dziękujemy. Otrzymaliśmy Twoje zapytanie."}
          {state === "error" && "Nie udało się potwierdzić wysyłki. Spróbuj ponownie lub zadzwoń pod numer 600 397 399."}
        </p>
      </div>
    </form>
  );
}
