import Link from "next/link";
import { ChannelIcon } from "@/components/ui/ChannelIcon";
import { Nav } from "@/components/marketing/Nav";
import { Wordmark } from "@/components/marketing/Logo";
import { Reveal } from "@/components/marketing/Reveal";
import { TodayPreview } from "./TodayPreview";
import s from "./landing.module.css";

const steps = [
  ["Log the call", "Marcus wants to talk on Friday. Save his name and a short note while the call is fresh."],
  ["Choose Friday", "Pick the day you promised to call back. Marcus stays off your list until then."],
  ["Open your daily email", "On Friday, you get his name and your note. Call from your own phone and log how it went."],
];

function Example({ step }: { step: number }) {
  return (
    <div className={s.example} aria-hidden="true">
      <div>
        {step === 0 ? (
          <>
            <div className={s.sampleTitle}><ChannelIcon channel="call"/> Marcus Chen</div>
            <div className={s.note}>“Call back Friday about pricing.”</div>
          </>
        ) : step === 1 ? (
          <>
            <div className={s.sampleTitle}>Next follow-up</div>
            <div className={s.days}>
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) =>
                <span key={day}>{day}<b>{8 + i}</b></span>
              )}
            </div>
          </>
        ) : (
          <>
            <div className={s.sampleTitle}><ChannelIcon channel="email"/> Friday’s follow-ups</div>
            <div className={s.mailLine}>Marcus Chen <span>Today</span></div>
            <div className={s.mailNote}>Call back about pricing</div>
          </>
        )}
      </div>
    </div>
  );
}

function Trial() {
  return (
    <Link href="/signup" className={s.trial}>
      Start free trial
      <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden>
        <path d="M2 10h15m-6-6 6 6-6 6" />
      </svg>
    </Link>
  );
}

export default function LandingPage() {
  return (
    <div className={s.page}>
      <Nav />
      <main>
        <section className={s.hero}>
          <svg className={s.flock} viewBox="0 0 140 62" aria-hidden>
            <path d="M4 32q12-2 18 6 3-11 17-13-12 5-16 18-8-9-19-11"/>
            <path d="M64 13q8-1 14 5 5-8 16-7-11 3-15 11-7-7-15-9"/>
            <path d="M98 41q9-1 14 5 5-7 14-6-10 3-14 10-4-6-14-9"/>
          </svg>
          <div className={s.sunrise}>
            <div className={s.copy}>
              <div className={s.label}>
                <svg width="28" height="22" viewBox="0 0 28 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                  <path d="M2 16h24M6 20h16M7 16a7 7 0 0 1 14 0M14 2v3M4 6l2 2m18-2-2 2M1 12l2 .5m24-.5-2 .5"/>
                </svg>
                For solo founders doing cold outreach
              </div>
              <h1>Know who to<br/><em>follow up with.</em></h1>
              <p>Log a call, email or DM. Pick a date. Duelistt emails you who’s due and where you left off, without the upkeep of a CRM.</p>
              <div className={s.actions}>
                <Trial/>
                <a href="#how">How it works <span aria-hidden>↓</span></a>
              </div>
              <small>7 days free · No credit card required</small>
            </div>
            <TodayPreview/>
          </div>
        </section>

        <section id="how" className={s.section}>
          <Reveal>
            <div className={s.label}>How it works</div>
            <h2>One daily list.<br/><em>No pipeline to manage.</em></h2>
          </Reveal>
          <div className={s.steps}>
            {steps.map(([title, body], index) => (
              <Reveal key={title} delay={index * 80}>
                <Example step={index}/>
                <h3><span>0{index + 1}</span>{title}</h3>
                <p>{body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="pricing" className={s.pricing}>
          <div className={s.section}>
            <Reveal>
              <div className={s.label}>Pricing · Solo plan</div>
              <h2>$6.99 <em>per month</em></h2>
              <p>Try it free for 7 days. No card required.</p>
              <Trial/>
            </Reveal>
            <ul>
              {["Unlimited prospects and contact history", "Calls, emails, DMs and LinkedIn in one list", "Daily email at your preferred local time", "Cancel anytime and keep read access to your history"].map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section id="about" className={s.section}>
          <Reveal>
            <div className={s.label}>About Duelistt</div>
            <h2>Why I built <em>Duelistt.</em></h2>
          </Reveal>
          <div className={s.story}>
            <p>I sent a demo to a cold prospect. He called me back, which almost never happens. Then I forgot to follow up.</p>
            <p>I wanted one thing from a CRM. When I open my inbox in the morning, show me who’s waiting and what we talked about. I can take it from there.</p>
          </div>
        </section>
      </main>
      <footer className={s.section}>
        <Wordmark/>
        <Link href="/login">Sign in</Link>
      </footer>
    </div>
  );
}
