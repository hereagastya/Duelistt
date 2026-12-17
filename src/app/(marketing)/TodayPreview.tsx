"use client";

import { useRef, useState } from "react";
import { ChannelIcon } from "@/components/ui/ChannelIcon";
import { CHANNEL_LABELS, OUTCOMES_BY_CHANNEL, OUTCOME_LABELS } from "@/lib/types";
import s from "./landing.module.css";

const contacts = [
  ["email", "Olivia Bennett", "Sent proposal", "3 days ago", "1 day overdue"],
  ["call", "Marcus Chen", "Requested a callback", "Yesterday", "Today"],
  ["linkedin", "Priya Shah", "Asked for pricing", "2 days ago", "Today"],
  ["dm", "Theo Martin", "Shared demo", "4 days ago", "Today"],
] as const;
const dates = ["Tomorrow", "In 3 days", "In a week"];

export function TodayPreview() {
  const [selected, setSelected] = useState<number | null>(null);
  const [logged, setLogged] = useState<Record<string, string>>({});
  const [when, setWhen] = useState(dates[0]);
  const list = useRef<HTMLDivElement>(null);
  const count = contacts.length - Object.keys(logged).length;
  const contact = selected === null ? null : contacts[selected];

  function back() {
    setSelected(null);
    list.current?.focus({ preventScroll: true });
  }

  return (
    <div className={s.stack} role="group" aria-label="Try the tracker with sample contacts">
      <div className={s.sheet} onKeyDown={event => {
        if (event.key === "Escape" && contact) back();
      }}>
        <svg className={s.clip} viewBox="0 0 28 70" fill="none" aria-hidden>
          <linearGradient id="steel">
            <stop stopColor="#78869c"/><stop offset=".28" stopColor="#e0e6ef"/><stop offset=".6" stopColor="#8395ab"/><stop offset="1" stopColor="#526179"/>
          </linearGradient>
          <path d="M3 19V14a11 11 0 0 1 22 0v41a9 9 0 0 1-18 0V26a6 6 0 0 1 12 0v26" stroke="url(#steel)" strokeWidth="3.7" strokeLinecap="round"/>
        </svg>
        <div className={s.heading} ref={list} tabIndex={-1}>
          Today
          <span aria-live="polite">
            {count ? count + (count === 1 ? " follow-up" : " follow-ups") : "All caught up"}
          </span>
        </div>
        {contact ? (
          <form className={s.editor} onSubmit={event => {
            event.preventDefault();
            const outcome = new FormData(event.currentTarget).get("outcome");
            setLogged({ ...logged, [contact[1]]: outcome + " · " + when });
            back();
          }}>
            <button type="button" onClick={back} autoFocus>← Back to list</button>
            <strong>{contact[1]} · {CHANNEL_LABELS[contact[0]]}</strong>
            <label>What happened?
              <select name="outcome">
                {OUTCOMES_BY_CHANNEL[contact[0]].map(value =>
                  <option key={value}>{OUTCOME_LABELS[value]}</option>
                )}
              </select>
            </label>
            <fieldset>
              <legend>Follow up again</legend>
              {dates.map(date => (
                <button key={date} type="button" aria-pressed={when === date}
                  onClick={() => setWhen(date)}>{date}</button>
              ))}
            </fieldset>
            <button className={s.save} type="submit">Log follow-up</button>
          </form>
        ) : (
          <ul>
            {contacts.map(([channel, name, note, time, due], index) => (
              <li key={name}>
                <button className={s.row} data-done={!!logged[name]} onClick={() => {
                  if (logged[name]) {
                    const next = { ...logged };
                    delete next[name];
                    setLogged(next);
                  } else {
                    setWhen(dates[0]);
                    setSelected(index);
                  }
                }}>
                  <span className={s.icon} data-channel={channel}>
                    {logged[name] ? "✓" : <ChannelIcon channel={channel}/>}
                    <span className="sr-only">{CHANNEL_LABELS[channel]}</span>
                  </span>
                  <span className={s.person}>
                    <strong>{name}</strong>
                    <small>{logged[name] || note + " · " + time}</small>
                  </span>
                  <span className={s.due}>{logged[name] ? "Undo" : due}</span>
                  {!logged[name] && <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden>
                    <path d="m4 3 4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  </svg>}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className={s.digest}>
          <ChannelIcon channel="email"/> Daily email digest <span>8:00 AM</span>
        </div>
      </div>
      <div className={s.hint}>
        {contact ? "Demo only · Nothing is sent" : count === contacts.length
          ? "Try it — select a contact to log a follow-up"
          : <button onClick={() => { setLogged({}); back(); }}>↺ Reset demo</button>}
      </div>
    </div>
  );
}
