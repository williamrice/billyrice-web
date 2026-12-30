import { Blocks, GitPullRequestArrow, UsersRound } from 'lucide-react';
import CodeMark from './CodeMark';
import { Reveal } from './PortfolioMotion';

const expertise = [
  {
    icon: GitPullRequestArrow,
    title: 'Implementation',
    lead: 'The last mile matters.',
    body: 'I like taking an idea and seeing it all the way to production: tested, fast, accessible, and easy for the next developer to pick up.',
    detail: 'TypeScript · React · Next.js · Node · .NET · SQL',
  },
  {
    icon: Blocks,
    title: 'Software design',
    lead: 'Proven practices, maintainable code.',
    body: 'I care a lot about doing things the right way up front: clear boundaries, solid data models, sensible APIs, and proven engineering practices. The result is maintainable code that teams can understand, test, and build on without fighting the system.',
    detail: 'Architecture · APIs · Data · Security · Reliability',
  },
  {
    icon: UsersRound,
    title: 'Leadership',
    lead: 'Clear expectations, steady delivery.',
    body: 'I work with engineers and non-technical partners to keep priorities clear and projects on track. Most of the time, that comes down to listening well, sharing context early, and being honest about trade-offs.',
    detail: 'Direction · Mentorship · Communication · Delivery',
  },
];

export default function SkillsSection() {
  return (
    <section className="section-block" id="expertise">
      <div className="site-shell">
        <Reveal className="section-heading">
          <h2>Expertise is more than a stack.</h2>
          <p>
            Strong software comes from the code, the decisions behind it, and
            the environment in which people build it.
          </p>
        </Reveal>
        <div className="mt-16 border-t border-border">
          {expertise.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="expertise-row group">
                  <CodeMark />
                  <div>
                    <Icon
                      className="mb-6 size-7 text-primary"
                      strokeWidth={1.5}
                    />
                    <h3>{item.title}</h3>
                  </div>
                  <div>
                    <p className="mb-3 text-lg font-medium text-foreground">
                      {item.lead}
                    </p>
                    <p className="leading-7 text-muted-foreground">
                      {item.body}
                    </p>
                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[.16em] text-primary/80">
                      {item.detail}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
