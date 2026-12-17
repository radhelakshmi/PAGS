import React, { useEffect, useState } from 'react'
import {
  Menu, X, ArrowRight, BookOpen, Heart, ShieldCheck, Star, Crown,
  GraduationCap, Sparkles, Users, Leaf, Palette, Dumbbell, Quote,
  School, Compass, Target, Lightbulb, HandHeart, Clock, CalendarDays, Timer, Image as ImageIcon
} from 'lucide-react'

const nav = [
  ['Home','#home'], ['Our Story','#dream'], ['About School','#about'],
  ['Anshi & The Name','#anshi'], ['School Life','#gallery'], ['Academics','#academics'],
  ['Campus','#campus'], ['Our Vision','#vision'], ['Declaration','#declaration']
]

function Logo({small=false}) {
  return <img
    className={`logo-image ${small?'logo-image-small':''}`}
    src={`${import.meta.env.BASE_URL}images/school-logo.png`}
    alt="Princess Anshi Girls' School emblem"
  />
}

function App(){
  const [open,setOpen]=useState(false)
  const [now,setNow]=useState(() => new Date())
  const close=()=>setOpen(false)
  useEffect(()=>{ const timer=setInterval(()=>setNow(new Date()),1000); return ()=>clearInterval(timer) },[])
  const dateText=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',weekday:'long',day:'2-digit',month:'long',year:'numeric'}).format(now)
  const timeText=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).format(now)
  const target=new Date('2040-01-01T00:00:00+05:30')
  const remaining=Math.max(0,target.getTime()-now.getTime())
  const days=Math.floor(remaining/86400000)
  const years=Math.floor(days/365.2425)
  const remDays=Math.floor(days-years*365.2425)
  const hours=Math.floor((remaining%86400000)/3600000)
  const minutes=Math.floor((remaining%3600000)/60000)
  const seconds=Math.floor((remaining%60000)/1000)
  return <>
    <div className="topline premium-topline"><span className="topline-motto"><Crown size={14}/> <i/> WHERE EVERY LITTLE GIRL SHINES</span><span className="topline-meta"><Clock size={12}/> {timeText} IST <b>·</b> PROPOSED INSTITUTION <b>·</b> VISION 2040 <a href="#vision">Explore the Vision <ArrowRight size={12}/></a></span></div>
    <header className="header premium-header">
      <a href="#home" className="brand" onClick={close}><Logo small/><span><b>PRINCESS ANSHI</b><strong>GIRLS' SCHOOL</strong><small>EDUCATE · EMPOWER · INSPIRE</small></span></a>
      <button className="menu" onClick={()=>setOpen(!open)} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open}>{open?<X/>:<Menu/>}</button>
      <nav className={open?'nav nav-open':'nav'} aria-label="Main navigation">{nav.map(([t,h])=><a href={h} key={t} onClick={close}>{t}</a>)}</nav>
      <a className="header-vision" href="#vision"><Crown size={14}/> Vision 2040</a>
    </header>

    <main>
      <section className="hero" id="home" aria-labelledby="page-title">
        <h1 id="page-title" className="visually-hidden">Princess Anshi Girls' School — Where Every Little Girl Shines</h1>
        <div className="poster-image-frame">
          <img
            className="hero-poster-image"
            src={`${import.meta.env.BASE_URL}images/hero-poster.png`}
            alt="Princess Anshi Girls' School — A Dream for 2040"
          />
        </div>
        <div className="hero-caption"><span>THE DREAM HAS A NAME</span><i/><span>THE FUTURE HAS A PURPOSE</span></div>
      </section>

      <section className="promise-strip" aria-label="Our educational promise">
        <a href="#academics"><span className="promise-icon"><GraduationCap/></span><span><b>Pre-Primary to Class V</b><small>A proposed learning journey</small></span></a>
        <a href="#about"><span className="promise-icon"><BookOpen/></span><span><b>Holistic Education</b><small>Learning beyond textbooks</small></span></a>
        <a href="#vision"><span className="promise-icon"><ShieldCheck/></span><span><b>Safe & Nurturing</b><small>Child-first values</small></span></a>
        <a href="#gallery"><span className="promise-icon"><Palette/></span><span><b>Creative Exploration</b><small>Room to imagine and grow</small></span></a>
        <a className="promise-cta" href="#declaration"><span><b>Discover Our Dream</b><small>Meet the vision behind PAGS</small></span><ArrowRight/></a>
      </section>

      <section className="live-dashboard" aria-label="Live school vision dashboard">
        <div className="live-card date-card"><div className="live-icon"><CalendarDays/></div><span className="live-label">TODAY IN INDIA</span><strong>{dateText}</strong><small>Live local date · Asia/Kolkata</small></div>
        <div className="live-card clock-card"><div className="live-icon"><Clock/></div><span className="live-label">LIVE DIGITAL CLOCK</span><strong>{timeText}</strong><small>Indian Standard Time</small></div>
        <div className="live-card countdown-card"><div className="live-icon"><Timer/></div><span className="live-label">VISION COUNTDOWN · 1 JANUARY 2040</span><strong>{years} years · {remDays} days</strong><small>{String(hours).padStart(2,'0')}h : {String(minutes).padStart(2,'0')}m : {String(seconds).padStart(2,'0')}s remaining · aspirational target</small></div>
      </section>

      <section className="school-title">
        <span className="eyebrow">OUR PROPOSED INSTITUTION</span>
        <h2>Princess Anshi <em>Girls' School</em></h2>
        <p className="tagline">Where Every Little Girl Shines</p>
        <p className="intro">A future school imagined with love, responsibility and a belief in the unlimited potential of every girl.</p>
      </section>

      <section className="section dream" id="dream">
        <div className="section-head"><span className="eyebrow">THE STORY BEHIND THE IDEA</span><h2>A dream that began<br/><em>with a name.</em></h2></div>
        <div className="dream-text">
          <p className="lead">Some dreams begin with a plan. Some begin with a feeling. This school began with the thought of a future daughter — and the wish to create something meaningful in her name.</p>
          <p>Princess Anshi Girls' School is imagined as more than an educational building. It is a founder's long-term dream: to create a place where girls are welcomed with dignity, taught with patience, protected with care and encouraged to discover what they can become.</p>
          <p>The name <strong>Princess Anshi</strong> is inspired by the founder's dream of a future daughter, Anshika. The name represents affection, hope and a promise to build an institution whose purpose reaches beyond one family and serves many children.</p>
        </div>
      </section>

      <section className="anshi-section" id="anshi">
        <div className="anshi-card">
          <div className="anshi-emblem"><Logo/></div>
          <div className="anshi-copy">
            <span className="eyebrow light">THE HEART OF THE NAME</span>
            <h2>Anshika — The First Princess<br/><em>of a Dream</em></h2>
            <p>In the founder's vision, Anshika — his future daughter — will hold a special place in the story of this school. She is imagined as its <strong>First Princess</strong>: the child whose name inspired the dream and gave it a personal meaning.</p>
            <p>The founder hopes that, when the school is ready and the moment arrives, Anshika will be invited to inaugurate the institution and take part in its opening ceremony. It is an aspiration for the future, not a present-day event or confirmed commitment.</p>
            <p>She is also envisioned as the school's first student — a symbolic beginning to a journey intended for many girls. The deeper purpose is not to place one child above others, but to honour the inspiration behind the dream while giving every student equal dignity and opportunity.</p>
          </div>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="section-head"><span className="eyebrow">WHO WE HOPE TO BECOME</span><h2>About <em>Our School</em></h2><p>A proposed girls' school for the early years of learning, planned with a child-first philosophy.</p></div>
        <div className="about-grid">
          <article><BookOpen/><h3>Our Purpose</h3><p>To make quality foundational education accessible, joyful and meaningful for young girls.</p></article>
          <article><Heart/><h3>Our Philosophy</h3><p>Every child deserves kindness, patience, respect and encouragement — not fear or comparison.</p></article>
          <article><ShieldCheck/><h3>Our Commitment</h3><p>To plan for a safe, inclusive and supportive environment, with child protection at its centre.</p></article>
        </div>
      </section>

      <section className="section gallery" id="gallery">
        <div className="section-head"><span className="eyebrow">A GLIMPSE OF THE LEARNING WORLD</span><h2>Little Moments, <em>Bright Futures</em></h2><p>Illustrative scenes representing the joyful, creative and caring school environment we hope to build.</p></div>
        <div className="gallery-grid">
          <article className="gallery-card gallery-library"><div className="gallery-photo"/><div className="gallery-copy"><BookOpen/><div><h3>Little Readers</h3><p>Discovering stories, books and new ideas.</p></div></div></article>
          <article className="gallery-card gallery-play"><div className="gallery-photo"/><div className="gallery-copy"><Dumbbell/><div><h3>Play & Explore</h3><p>Friendship, movement and outdoor joy.</p></div></div></article>
          <article className="gallery-card gallery-study"><div className="gallery-photo"/><div className="gallery-copy"><GraduationCap/><div><h3>Young Scholars</h3><p>Curiosity and confidence in learning.</p></div></div></article>
          <article className="gallery-card gallery-art"><div className="gallery-photo"/><div className="gallery-copy"><Palette/><div><h3>Creative Princesses</h3><p>Art, imagination and learning together.</p></div></div></article>
        </div>
        <p className="gallery-note">These are fictional illustrations, not photographs of actual students or an operating school.</p>
      </section>

      <section className="section academics" id="academics">
        <div className="section-head"><span className="eyebrow">THE LEARNING JOURNEY</span><h2>Academic <em>Structure</em></h2><p>The initial vision is to serve children from Pre-Primary through Class V.</p></div>
        <div className="academic-grid">
          <article><span className="num">01</span><Sparkles/><small>EARLY CHILDHOOD</small><h3>Pre-Primary Wing</h3><p>Play-way learning, stories, movement, exploration and early language and number skills.</p><div className="chips"><b>Nursery</b><b>LKG</b><b>UKG</b></div></article>
          <article><span className="num">02</span><GraduationCap/><small>FOUNDATION YEARS</small><h3>Primary Wing</h3><p>Strong foundations in languages, mathematics, environmental awareness, creativity and communication.</p><div className="chips"><b>Class I</b><b>Class II</b><b>Class III</b><b>Class IV</b><b>Class V</b></div></article>
        </div>
        <p className="disclaimer">Final curriculum, board affiliation, staffing and operating arrangements will be decided through formal planning and applicable approvals.</p>
      </section>

      <section className="section values" id="vision">
        <div className="section-head"><span className="eyebrow">WHAT WILL GUIDE US</span><h2>Our Values & <em>Vision</em></h2><p>We hope to nurture capable learners and thoughtful human beings.</p></div>
        <div className="values-grid">
          {[[BookOpen,'Knowledge','A strong foundation and a love of learning.'],[Heart,'Kindness','Empathy, care and compassion.'],[ShieldCheck,'Safety','A protective and respectful environment.'],[Star,'Confidence','The courage to express ideas and ask questions.'],[Users,'Equality','Every student valued without discrimination.'],[Crown,'Leadership','Responsibility, initiative and service.']].map(([I,t,d])=><article key={t}><I/><h3>{t}</h3><p>{d}</p></article>)}
        </div>
      </section>

      <section className="section campus" id="campus">
        <div className="section-head"><span className="eyebrow">A PLACE TO LEARN AND PLAY</span><h2>Campus <em>Concept</em></h2><p>The campus layout is a preliminary dream concept, subject to land, architectural, accessibility and safety requirements.</p></div>
        <div className="campus-list">
          <div><span>GROUND FLOOR</span><h3>Welcome & Junior Learning</h3><p>Proposed reception, administration and early-years classrooms.</p></div>
          <div><span>FIRST FLOOR</span><h3>Movement & Activities</h3><p>Proposed indoor sports and multipurpose activity area.</p></div>
          <div><span>SECOND FLOOR</span><h3>Primary Learning & Creativity</h3><p>Proposed classrooms, reading corner and creative learning spaces.</p></div>
        </div>
      </section>

      <section className="section daily-thought"><div className="thought-card"><Sparkles/><span className="eyebrow">A THOUGHT FOR EVERY DAY</span><h2>“Every little step in learning can open a bigger world.”</h2><p>Educate · Empower · Inspire</p><small>DAILY SCHOOL THOUGHT · VISION 2040</small></div></section>

      <section className="section timeline">
        <div className="section-head"><span className="eyebrow">A LONG-TERM COMMITMENT</span><h2>The Road to <em>2040</em></h2><p>A dream needs preparation, responsible decisions and time.</p></div>
        <div className="steps">
          <div><b>01</b><span>PERSONAL FOUNDATION</span><h3>Learn & Prepare</h3><p>Complete education, build professional capability and develop the character to serve responsibly.</p></div>
          <div><b>02</b><span>PLANNING</span><h3>Build the Institution Plan</h3><p>Study feasibility, finances, educational design, governance and the legal framework.</p></div>
          <div><b>03</b><span>ESTABLISHMENT</span><h3>Prepare the Campus</h3><p>Secure suitable premises, professional design, safety measures and required permissions.</p></div>
          <div><b>04</b><span>ASPIRATIONAL TARGET</span><h3>2040 — Opening Dream</h3><p>The hoped-for opening year, subject to readiness, resources and all applicable approvals.</p></div>
        </div>
      </section>

      <section className="declaration section" id="declaration">
        <div className="declaration-box">
          <Quote/>
          <span className="eyebrow light">A DECLARATION FROM THE FOUNDER</span>
          <h2>My Dream. My Purpose.<br/><em>My Promise.</em></h2>
          <p className="quote">“I dream of creating a school where every little girl feels that her dreams matter, her voice deserves to be heard and her future is full of possibilities.”</p>
          <p>I want this institution to stand for more than classrooms and examinations. I hope it will become a place where a child is treated with patience, where learning is not frightening, where kindness is practised, and where every girl is encouraged to become independent and confident.</p>
          <p>The name carries a personal story. Anshika, my hoped-for future daughter, is the inspiration behind the name Princess Anshi. I imagine her as the First Princess of this dream and hope she may one day inaugurate the school. But the purpose of the institution will always be larger than one name: to offer opportunity, respect and a brighter learning journey to every girl who enters its doors.</p>
          <p>This is a dream I wish to work towards with responsibility — step by step, and only when the time, resources and permissions are right.</p>
          <div className="founder-sign"><b>THE FOUNDER</b><span>Princess Anshi Girls' School</span><small>“Where Every Little Girl Shines”</small></div>
        </div>
      </section>

      <section className="future section" id="contact">
        <div className="future-icon"><Compass/></div><span className="eyebrow">UNTIL THE DREAM TAKES SHAPE</span>
        <h2>Our address belongs<br/><em>to the future.</em></h2>
        <p>Official address, contact information, social media and school announcements will be added here when the institution enters its formal establishment phase.</p>
        <div className="future-line">Please wait for our future Queen Princess.</div>
        <small>CONTACT & ADDRESS · TO BE ANNOUNCED IN THE FUTURE</small>
      </section>
    </main>

    <footer className="footer">
      <div className="footer-brand"><Logo small/><div><b>PRINCESS ANSHI</b><strong>GIRLS' SCHOOL</strong><small>WHERE EVERY LITTLE GIRL SHINES</small></div></div>
      <p>A founder's dream for a future school — inspired by a name, guided by values and intended for the growth of every girl.</p>
      <div className="footer-nav">{nav.map(([t,h])=><a key={t} href={h}>{t}</a>)}</div>
      <div className="footer-bottom"><span>© Princess Anshi Girls' School</span><span>PROPOSED INSTITUTION · VISION 2040</span><span>Learn · Grow · Shine</span></div>
    </footer>
  </>
}
export default App
