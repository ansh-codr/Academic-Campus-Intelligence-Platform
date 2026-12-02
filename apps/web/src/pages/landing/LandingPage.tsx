import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Building2, Compass, GraduationCap, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PlatformShowcase } from '@/components/marketing/PlatformShowcase';
import { Reveal } from '@/components/common/Reveal';
import './landing.css';

const academic = [
  ['Topic timeline', 'See what your class has covered, what’s ongoing, and what comes next.'],
  ['Subjects and resources', 'Find your enrolled subjects and the notes your institution publishes.'],
  ['Practice quizzes', 'Test your understanding with published assessments and review your results.'],
  ['StudyMate AI', 'Work through concepts, revision plans, and speaking practice where AI is configured.'],
];

const campus = [
  ['Maintenance tickets', 'Report a campus issue with its location and follow it through to resolution.'],
  ['Related issues', 'Campus staff can group related reports and coordinate the response.'],
  ['Campus Care AI', 'Get help describing a problem or finding the right next step where AI is configured.'],
  ['Speak Freely', 'Read the privacy guidance for sensitive concerns. Submissions are currently closed.'],
  ['Campus clubs', 'Explore clubs and activities published by your institution.'],
];

const faqs = [
  ['Who can use SolveSphere?', 'Students create an account and complete their institutional profile. Staff use a separate portal to review enrollments, publish resources, and manage campus tickets.'],
  ['Which subjects appear in my portal?', 'Your institution publishes the subjects, syllabus topics, and learning resources available to your cohort.'],
  ['What happens after I report an issue?', 'You get a ticket reference and can follow its status as campus staff review, assign, and resolve it. Related reports may be grouped together.'],
  ['Do I need an AI account?', 'No. Published resources, assessments, and campus tickets are available independently of the optional AI assistants.'],
];

export function LandingPage() {
  return (
    <div className="campus-editorial">
      <section className="editorial-hero editorial-width">
        <div className="hero-copy">
          <p className="editorial-kicker hero-enter"><span /> THE CAMPUS PLATFORM</p>
          <h1 className="hero-enter">Make the most<br />of <em>campus life.</em></h1>
          <p className="hero-intro hero-enter">Keep up with your classes, find what to study next, and get help with the things that make campus work.</p>
          <div className="hero-actions hero-enter">
            <Link to="/auth/register" className="editorial-primary">Get Started Free <ArrowUpRight size={18} /></Link>
            <a href="#features" className="editorial-text-link">Explore the platform <ArrowDown size={16} /></a>
          </div>
        </div>
        <figure className="hero-figure">
          <img src="/campus-courtyard.webp" alt="Students walking through a sunlit brick campus courtyard" srcSet="/campus-courtyard-760.webp 760w, /campus-courtyard.webp 1440w" sizes="(max-width: 760px) calc(100vw - 36px), (max-width: 1050px) 48vw, 625px" width={1440} height={960} />
        </figure>
      </section>
      <div className="editorial-width section-index" id="features">
        <a href="#academic"><BookOpen size={19} /> Academic tools <ArrowDown size={15} /></a>
        <a href="#campus"><Building2 size={19} /> Campus support <ArrowDown size={15} /></a>
        <a href="#how-it-works"><Compass size={19} /> How it works <ArrowDown size={15} /></a>
      </div>

      <Reveal className="editorial-width atlas-section">
        <p className="editorial-kicker">THE CAMPUS GUIDE</p>
        <h2>Where are you headed?</h2>
        <p className="editorial-description">Choose a stop on the map to see what you can do in SolveSphere.</p>
        <PlatformShowcase />
      </Reveal>

      <div className="editorial-band">
        <div className="editorial-width">
          <Reveal className="guide-row">
            <div id="academic">
              <BookOpen size={25} />
              <h2>Find your footing<br />in class.</h2>
              <p>Know where you stand in your syllabus and build a study routine around your own courses.</p>
            </div>
            <FeatureList items={academic} />
          </Reveal>
          <Reveal className="guide-row">
            <div id="campus">
              <Wrench size={25} />
              <h2>Make campus<br />work better.</h2>
              <p>Send a problem to the right team and see what happens after you report it.</p>
            </div>
            <FeatureList items={campus} />
          </Reveal>
        </div>
      </div>

      <Reveal className="editorial-width steps-section">
        <div id="how-it-works">
          <p className="editorial-kicker"><GraduationCap size={18} /> GETTING STARTED</p>
          <h2>From sign-up to your first class.</h2>
        </div>
        <ol className="editorial-steps">
          <li><strong>Create your account</strong><p>Register and verify your email address.</p></li>
          <li><strong>Complete your profile</strong><p>Provide your institution and enrollment details for review.</p></li>
          <li><strong>Open your workspace</strong><p>Find published courses and use the campus tools available to you.</p></li>
        </ol>
      </Reveal>

      <Reveal className="editorial-width questions-section">
        <h2>Good to know.</h2>
        <div>{faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<ArrowDown size={17} /></summary>
            <p>{answer}</p>
          </details>
        ))}</div>
      </Reveal>

      <section className="editorial-close">
        <div className="editorial-width">
          <h2>Your campus awaits.</h2>
          <div className="editorial-close-links">
            <Link to="/auth/register" className="editorial-primary">Create an account <ArrowRight size={18} /></Link>
            <Link to="/portal/overview" className="editorial-text-link">Student workspace <ArrowUpRight size={16} /></Link>
            <Link to="/auth/admin-login" className="editorial-text-link">Staff sign in <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureList({ items }: { items: string[][] }) {
  return <dl className="editorial-features">{items.map(([title, description]) => (
    <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
  ))}</dl>;
}
