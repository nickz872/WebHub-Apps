// The Meet the Team carousel, moved from today's homepage.
//
// This file only draws the cards, so every name, role and introduction is in the
// page itself and stays readable even if scripts fail to load. The movement
// (3D ring, swipe, arrow keys, auto-play, flip to read) is added in the browser
// by TeamCarouselEngine, which runs the same steps as today's team/team.js.
//
// The cards' words live in lib/team.ts. The looks live in team.css.

import { team, fullName, type TeamMember } from "@/lib/team";
import { TeamCarouselEngine } from "./TeamCarouselEngine";
import "./team.css";

// The front of a card's logo circle, with its two turning rings.
function Orb({ member }: { member: TeamMember }) {
  return (
    <div className={`portrait${member.photo ? " photo" : ""}`}>
      <div className="sys">
        <span className="ring a" />
        <span className="ring b" />
        <span className="orb">
          <img
            src={member.logo}
            alt={member.logoAlt}
            width={200}
            height={200}
            decoding="async"
            draggable={false}
          />
        </span>
      </div>
    </div>
  );
}

function Card({ member }: { member: TeamMember }) {
  const name = fullName(member);
  return (
    <article className="card" id={member.id} data-tint={member.tint} aria-label={name}>
      <div className="flip">
        {/* Front: logo, name, role and a short quote */}
        <div className="face front">
          <Orb member={member} />
          <div className="txt">
            <h3>
              {member.name}
              {member.surname && <span> {member.surname}</span>}
            </h3>
            {member.role && <p className="role">{member.role}</p>}
            {member.madeBy && <p className="by">{member.madeBy}</p>}
            <blockquote>{member.quote}</blockquote>
            <button type="button" className="open">
              Read my introduction
            </button>
          </div>
        </div>

        {/* Back: the full introduction */}
        <div className="face back">
          <div className="read" tabIndex={0} role="region" aria-label={`${name}’s introduction`}>
            {member.introduction.map((paragraph, i) =>
              typeof paragraph === "string" ? (
                <p key={i}>{paragraph}</p>
              ) : (
                <p key={i} className="q">
                  {paragraph.question}
                </p>
              ),
            )}
            <p className="sig">
              {member.signature.map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </p>
          </div>
          <button type="button" className="close">
            Back to the front
          </button>
        </div>
      </div>
    </article>
  );
}

export function TeamCarousel() {
  return (
    <div className="team-carousel">
      <div id="stage" tabIndex={0} role="group" aria-roledescription="carousel" aria-label="WebHub Apps team">
        {team.map((member) => (
          <Card key={member.id} member={member} />
        ))}
      </div>

      {/* The galaxy that opens between cards. Its code only loads the first time it plays. */}
      <canvas id="universe" aria-hidden="true" hidden />

      {/* data-keep-clear: the chat button steps aside while these controls are near it */}
      <div className="nav" data-keep-clear>
        <div className="chips" role="group" aria-label="Choose a profile">
          {team.map((member) => (
            <button key={member.id} type="button" className="chip" title={fullName(member)} aria-label={fullName(member)}>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r="22" />
                <circle className="p" cx="24" cy="24" r="22" pathLength={1} />
              </svg>
              <img src={member.logo} alt="" width={22} height={22} />
            </button>
          ))}
        </div>
        <div className="go">
          <button type="button" id="prev" aria-label="Previous profile">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" id="play">
            Pause
          </button>
          <button type="button" id="next" aria-label="Next profile">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <small>
          These profiles describe how Nicolas uses AI at WebHub Apps. Product names and logos belong to their owners
          and don’t imply endorsement.
        </small>
      </div>

      {/* Tells screen-reader users which profile is showing */}
      <div id="say" role="status" />
      <TeamCarouselEngine />
    </div>
  );
}
