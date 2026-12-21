import React, { useEffect, useState } from 'react'
import {
  Menu, X, ArrowRight, BookOpen, Heart, ShieldCheck, Star, Crown,
  GraduationCap, Sparkles, Users, Leaf, Palette, Dumbbell, Quote,
  School, Compass, Target, Lightbulb, HandHeart, Clock, CalendarDays, Timer, Image as ImageIcon,
  Building2, Droplets, Monitor, FlaskConical, Utensils, Accessibility,
  HeartPulse, UserCheck, Bus, Siren, ClipboardCheck, LockKeyhole, Music, Trees, Wallet, Award
} from 'lucide-react'

// Shared in-flight request prevents duplicate increments during React StrictMode mounting.
let pagsVisitRequestPromise = null

const primaryNav = [['Home','#home'], ['Our Story','#dream'], ['About School','#about'], ['Academics','#academics'], ['Campus','#campus']]
const moreNav = [['The Society','#society'], ['Leadership','#leadership'], ['Our Inspirations','#anshi'], ['School Life','#gallery'], ['Girls’ Safety','#safety'], ["Founder's Declaration",'#declaration']]
const visionPage = `${import.meta.env.BASE_URL}vision.html`

const societyMembers = [
  { name:'Lakshmi Gupta', role:'President', emblem:'Crown', focus:'Institutional Leadership • Strategic Guidance', description:'Provides overall leadership, helps guide organisational direction and supports the society’s educational objectives and responsible governance.' },
  { name:'Anshika Gupta', role:'Vice President', emblem:'GraduationCap', focus:'Planning • Institutional Development', description:'Supports long-term planning, educational development and the thoughtful implementation of the society’s proposed vision.' },
  { name:'Priya Gupta', role:'General Secretary', emblem:'BookOpen', focus:'Administration • Coordination • Records', description:'Coordinates administrative work, meeting arrangements, official documentation and communication, subject to the society’s governing rules.' },
  { name:'Pranshi', role:'Chairperson', emblem:'Star', focus:'Vision • Educational Inspiration', description:'Symbolises the institution’s commitment to a hopeful future for girls. Any formal appointment would depend on legal eligibility, guardian consent and the final governing documents.' },
  { name:'Aarushi', role:'Treasurer', emblem:'Wallet', focus:'Financial Records • Accountability', description:'The proposed role supports budgeting, financial record-keeping, expenditure monitoring and transparent reporting in accordance with applicable requirements.' },
  { name:'Devika', role:'Joint Secretary', emblem:'Users', focus:'Documentation • Administrative Support', description:'Assists with records, meeting coordination, organisational communication and the day-to-day administrative work assigned under the governing rules.' },
  { name:'Shreya', role:'Executive Member', emblem:'Award', focus:'Educational Initiatives • Student Activities', description:'Contributes ideas and supports educational programmes, student activities and initiatives that encourage learning, confidence and participation.' },
  { name:'Pragya', role:'Executive Member', emblem:'Lightbulb', focus:'Creative Programmes • Student Engagement', description:'Contributes ideas and supports creative learning programmes, educational activities and opportunities for students to explore their interests.' }
]
const nav = [...primaryNav, ...moreNav]

function Logo({small=false}) {
  return <img
    className={`logo-image ${small?'logo-image-small':''}`}
    src={`${import.meta.env.BASE_URL}images/school-logo.png`}
    alt="Princess Anshi Girls' School emblem"
  />
}


const campusFloors = [
  {
    id: 'ground',
    number: 'GROUND FLOOR',
    title: 'Welcome & Early Learning',
    subtitle: 'A warm, secure beginning for the youngest learners.',
    icon: Building2,
    groups: [
      ['Welcome & administration', 'Main reception and visitor waiting', 'Principal / administration office', 'Controlled entry and visitor verification'],
      ['Early-years classrooms', 'Pre-Nursery', 'Nursery', 'LKG', 'UKG'],
      ['Shared learning & care', 'Assembly and multipurpose hall', 'Story, play and discovery zone', 'First-aid / health room', 'Parent meeting space']
    ]
  },
  {
    id: 'first',
    number: 'FIRST FLOOR',
    title: 'Foundation Learning',
    subtitle: 'Curiosity, reading and creativity for Classes I to III.',
    icon: BookOpen,
    groups: [
      ['Primary classrooms', 'Class I', 'Class II', 'Class III'],
      ['Learning zones', 'Children’s library and reading corner', 'Art & craft studio', 'Music and storytelling room', 'Project and activity room'],
      ['Student support', 'Teacher planning space', 'Small-group learning area', 'Quiet reading and reflection corner']
    ]
  },
  {
    id: 'second',
    number: 'SECOND FLOOR',
    title: 'Discovery & Digital Learning',
    subtitle: 'More opportunities to explore, create and collaborate.',
    icon: Monitor,
    groups: [
      ['Primary classrooms', 'Class IV', 'Class V'],
      ['Specialist learning', 'Computer and digital-literacy lab', 'Science and mathematics activity room', 'Indoor sports and movement hall', 'Creative workshop / multipurpose room'],
      ['Student support', 'Teacher / staff workspace', 'Group project and presentation area', 'Equipment and learning-resource storage']
    ]
  }
]

const safetyPrinciples = [
  [UserCheck, 'Female Faculty & Support', 'A strong preference for qualified female teachers and student-facing support staff, with suitable training and clear responsibilities.'],
  [LockKeyhole, 'Secure Entry & Visitors', 'A controlled entry process, visitor register, identity checks and authorised collection procedures.'],
  [ShieldCheck, 'Child Protection', 'A written safeguarding policy, respectful conduct standards, anti-bullying process and a trusted way for children to seek help.'],
  [HeartPulse, 'Health, Hygiene & Care', 'First-aid readiness, clean age-appropriate washrooms, handwashing points, safe drinking water and a planned health-support room.'],
  [Siren, 'Emergency Preparedness', 'Professionally planned fire protection, visible evacuation routes, regular drills and clear emergency responsibilities.'],
  [Bus, 'Safe Arrival & Departure', 'Verified transport arrangements, authorised pickup lists and supervised arrival and dispersal.'],
  [Accessibility, 'Inclusive & Accessible Design', 'Ramps, accessible circulation, suitable washroom planning and thoughtful support for different learning needs.'],
  [ClipboardCheck, 'Privacy & Responsible Supervision', 'Appropriate supervision in shared spaces, careful handling of student information and no cameras in private spaces.']
]

function App(){
  const [open,setOpen]=useState(false)
  const [moreOpen,setMoreOpen]=useState(false)
  const [now,setNow]=useState(() => new Date())
  const [activeFloor,setActiveFloor]=useState('ground')
  const [visitorCount, setVisitorCount] = useState(null)
  const [visitorCountError, setVisitorCountError] = useState(false)
  const close=()=>{setOpen(false);setMoreOpen(false)}
  useEffect(()=>{ const timer=setInterval(()=>setNow(new Date()),1000); return ()=>clearInterval(timer) },[])
  useEffect(()=>{
    let cancelled = false
    const projectUrl = 'https://brlptuyehzdrduslnzeg.supabase.co'
    const publishableKey = 'sb_publishable_qzyAVRpJJ69mHw9Y3PQ30w_LsIgWgg2'
    const headers = {
      apikey: publishableKey,
      Authorization: `Bearer ${publishableKey}`,
      'Content-Type': 'application/json'
    }

    const getCount = async () => {
      const response = await fetch(`${projectUrl}/rest/v1/rpc/pags_get_total_visits`, {
        method: 'POST',
        headers,
        body: '{}'
      })
      if (!response.ok) throw new Error(`Visitor count request failed (${response.status})`)
      return Number(await response.json())
    }

    const recordVisit = async () => {
      const response = await fetch(`${projectUrl}/rest/v1/rpc/pags_record_visit`, {
        method: 'POST',
        headers,
        body: '{}'
      })
      if (!response.ok) throw new Error(`Visitor visit request failed (${response.status})`)
      return Number(await response.json())
    }

    const loadVisitorCount = async () => {
      try {
        let alreadyCounted = false
        try {
          alreadyCounted = sessionStorage.getItem('pags_visit_counted_v1') === 'yes'
        } catch (_) {
          // If browser storage is unavailable, count this page session normally.
        }

        let count
        if (alreadyCounted) {
          count = await getCount()
        } else {
          if (!pagsVisitRequestPromise) {
            pagsVisitRequestPromise = recordVisit().finally(() => {
              pagsVisitRequestPromise = null
            })
          }
          count = await pagsVisitRequestPromise
          try {
            sessionStorage.setItem('pags_visit_counted_v1', 'yes')
          } catch (_) {
            // The counter still works when session storage is blocked.
          }
        }

        if (!cancelled && Number.isFinite(count)) {
          setVisitorCount(count.toLocaleString('en-IN'))
          setVisitorCountError(false)
        }
      } catch (error) {
        console.error('PAGS visitor counter:', error)
        if (!cancelled) setVisitorCountError(true)
      }
    }

    loadVisitorCount()
    return () => { cancelled = true }
  },[])
  const dateText=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',weekday:'long',day:'2-digit',month:'long',year:'numeric'}).format(now)
  const timeText=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).format(now)
  const target=new Date('2040-05-11T00:00:00+05:30')
  const remaining=Math.max(0,target.getTime()-now.getTime())
  const days=Math.floor(remaining/86400000)
  const years=Math.floor(days/365.2425)
  const remDays=Math.floor(days-years*365.2425)
  const hours=Math.floor((remaining%86400000)/3600000)
  const minutes=Math.floor((remaining%3600000)/60000)
  const seconds=Math.floor((remaining%60000)/1000)
  return <>
    <div className="topline premium-topline"><span className="topline-motto">WHERE EVERY LITTLE GIRL SHINES</span><span className="topline-meta">PROPOSED INSTITUTION <b>·</b> VISION 2040</span></div>
    <header className="header premium-header">
      <a href="#home" className="brand" onClick={close}><Logo small/><span><b>PRINCESS ANSHI</b><strong>GIRLS' SCHOOL</strong></span></a>
      <button className="menu" onClick={()=>setOpen(!open)} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="primary-navigation">{open?<X/>:<Menu/>}</button>
      <nav id="primary-navigation" className={open?'nav nav-open':'nav'} aria-label="Main navigation">
        {primaryNav.map(([t,h])=><a href={h} key={t} onClick={close}>{t}</a>)}
        <div className="more-wrap"><button className="more-trigger" type="button" aria-expanded={moreOpen} aria-controls="more-navigation" onClick={()=>setMoreOpen(v=>!v)}>More <span aria-hidden="true">⌄</span></button><div id="more-navigation" className={moreOpen?'more-menu more-menu-open':'more-menu'}>{moreNav.map(([t,h])=><a href={h} key={t} onClick={close}>{t}</a>)}</div></div>
      </nav>
      <a className="header-vision" href={visionPage} onClick={close}>Vision 2040 <ArrowRight size={13}/></a>
    </header>
    <main>
      <section className="hero hero-redesign hero-poster-first" id="home" aria-labelledby="page-title">
        <div className="hero-poster-shell"><img className="hero-poster-full" src={`${import.meta.env.BASE_URL}images/hero-poster.png`} alt="Illustrative Vision 2040 poster for Princess Anshi Girls' School"/></div>
        <div className="hero-title-block"><span className="eyebrow">A PROPOSED SCHOOL FOR THE FUTURE</span><h1 id="page-title">PRINCESS ANSHI <em>GIRLS' SCHOOL</em></h1><p className="hero-tagline">WHERE EVERY LITTLE GIRL SHINES</p><p className="hero-intro">A dream inspired by love, shaped by responsibility, and imagined for every girl who deserves the freedom to learn, grow and shine.</p><div className="hero-actions"><a className="btn-primary" href={visionPage}>Explore Our Vision <ArrowRight size={16}/></a><a className="btn-secondary" href="#dream">The Story Behind the Dream</a></div><span className="hero-note">PRE-PRIMARY TO CLASS V <i/> GIRLS-ONLY LEARNING ENVIRONMENT</span></div>
      </section>

      <section className="promise-strip" aria-label="Our educational promise">
        <a href="#academics"><span className="promise-icon"><GraduationCap/></span><span><b>Pre-Primary to Class V</b><small>A proposed learning journey</small></span></a>
        <a href="#about"><span className="promise-icon"><BookOpen/></span><span><b>Holistic Education</b><small>Learning beyond textbooks</small></span></a>
        <a href="#safety"><span className="promise-icon"><ShieldCheck/></span><span><b>Safe & Nurturing</b><small>Child-first values</small></span></a>
        <a href="#gallery"><span className="promise-icon"><Palette/></span><span><b>Creative Exploration</b><small>Room to imagine and grow</small></span></a>
        <a className="promise-cta" href={visionPage}><span><b>Discover Our Dream</b><small>Meet the vision behind PAGS</small></span><ArrowRight/></a>
      </section>

      <section className="live-dashboard" aria-label="Live school vision dashboard">
        <div className="live-card date-card"><div className="live-icon"><CalendarDays/></div><span className="live-label">TODAY IN INDIA</span><strong>{dateText}</strong><small>Live local date · Asia/Kolkata</small></div>
        <div className="live-card clock-card"><div className="live-icon"><Clock/></div><span className="live-label">LIVE DIGITAL CLOCK</span><strong>{timeText}</strong><small>Indian Standard Time</small></div>
        <div className="live-card countdown-card"><div className="live-icon"><Timer/></div><span className="live-label">VISION COUNTDOWN · 11 MAY 2040</span><strong>{years} years · {remDays} days</strong><small>{String(hours).padStart(2,'0')}h : {String(minutes).padStart(2,'0')}m : {String(seconds).padStart(2,'0')}s remaining · aspirational target</small></div>
      </section>

      <section className="school-title">
        <span className="eyebrow">OUR PROPOSED INSTITUTION</span>
        <h2>Princess Anshi <em>Girls' School</em></h2>
        <p className="tagline">Where Every Little Girl Shines</p>
        <p className="intro">A future school imagined with love, responsibility and a belief in the unlimited potential of every girl.</p>
      </section>

      <section className="section dream" id="dream"><div className="section-head"><span className="eyebrow">THE STORY BEHIND THE IDEA</span><h2>Two inspirations.<br/><em>One wider purpose.</em></h2></div><div className="dream-text"><p className="lead">Every meaningful institution begins somewhere. This one begins with affection, two cherished inspirations, and a hope that one day can become something useful for many families.</p><p>Princess Anshi Girls' School is imagined as more than a building or a name. It is a long-term commitment to creating a place where girls are welcomed with dignity, taught with patience, protected through responsible systems and encouraged to discover their abilities.</p><p>The name <strong>Princess Anshi</strong> is inspired by Anshika, the founder's hoped-for future daughter. Little Pranshi is another cherished inspiration in this journey.</p><p>Their place in the story is personal; the school's purpose, however, is inclusive — to help every girl feel that her dreams matter. The idea is to turn a personal beginning into a wider educational purpose built around equal opportunity, safety and meaningful learning.</p></div></section>

      <section className="section society-section" id="society">
        <div className="section-head"><span className="eyebrow">THE ORGANISATION BEHIND THE DREAM</span><h2>Queen Pri-Anshi <em>Education Society</em></h2><p>An educational society is envisioned as the parent organisation that would guide the proposed school and support its educational purpose.</p></div>
        <div className="society-profile-card">
          <div className="society-emblem"><Crown size={34}/><span>QPES</span></div>
          <div className="society-profile-copy"><span className="eyebrow light">PROPOSED PARENT ORGANISATION</span><h3>QUEEN PRI-ANSHI<br/><em>EDUCATION SOCIETY</em></h3><p>Educate · Empower · Inspire</p><span className="society-status">PROPOSED ORGANISATIONAL FRAMEWORK · NOT A REGISTRATION CLAIM</span></div>
        </div>
        <div className="society-facts">
          <article><small>SOCIETY NAME</small><strong>Queen Pri-Anshi Education Society</strong></article>
          <article><small>NATURE</small><strong>Educational Society</strong></article>
          <article><small>PRIMARY OBJECTIVE</small><strong>Girls' Education & Empowerment</strong></article>
          <article><small>PROPOSED INSTITUTION</small><strong>Princess Anshi Girls' School</strong></article>
        </div>
        <div className="society-purpose"><div><span className="eyebrow">WHY A SOCIETY?</span><h3>Education as a <em>public-serving purpose</em></h3></div><p>The proposed model is intended to place education, student wellbeing and institutional development ahead of private profit. Any permissible surplus would be used for the educational objectives of the organisation, subject to its final legal structure, governing documents and applicable rules. A non-profit model does not automatically mean that education must be free; fees and financial arrangements would need to follow the applicable requirements.</p></div>
        <div className="institution-link"><div className="institution-node society-node"><Crown/><span>QUEEN PRI-ANSHI EDUCATION SOCIETY</span><small>PROPOSED PARENT ORGANISATION</small></div><ArrowRight className="institution-arrow"/><div className="institution-node school-node"><School/><span>PRINCESS ANSHI GIRLS' SCHOOL</span><small>PROPOSED EDUCATIONAL INSTITUTION</small></div></div>
        <p className="disclaimer society-disclaimer">The Society is presented as a proposed concept. Registration, governing-body appointments, eligibility, permissions and school recognition must be completed and verified before any official claim is made.</p>
      </section>

      <section className="section leadership-section" id="leadership">
        <div className="section-head"><span className="eyebrow">PEOPLE & RESPONSIBILITIES</span><h2>Proposed Leadership <em>& Governance</em></h2><p>A preliminary vision of the roles that may support the society's administration and educational purpose, subject to legal formation and each person's informed consent.</p></div>
        <div className="leadership-register-note">Eight proposed members · Distinct responsibilities · One educational purpose</div>
        <div className="leadership-grid">{societyMembers.map(({name,role,emblem,focus,description},index)=>{const Icon=({Crown,BookOpen,Star,GraduationCap,Wallet,Users,Award,Lightbulb})[emblem];return <article className={`leader-card leader-card-${index+1}`} key={name}><span className="leader-index">{String(index+1).padStart(2,'0')}</span><span className="leader-icon"><Icon size={24}/></span><h3>{name}</h3><p className="leader-role">{role}</p><span className="leader-divider"/><h4>{focus}</h4><p className="leader-description">{description}</p><span className="leader-rule"/></article>})}</div>
        <p className="disclaimer">This is a proposed leadership concept, not a record of legally appointed office-bearers. Membership, formal roles, eligibility, age requirements, guardian consent and governing documents must be verified before registration. Role descriptions are illustrative and subject to the society’s final rules.</p>
      </section>

      <section className="inspirations-section" id="anshi"><div className="section-head"><span className="eyebrow">THE PERSONAL INSPIRATIONS</span><h2>TWO LITTLE NAMES. <em>ONE MEANINGFUL DREAM.</em></h2><p>Some inspirations are deeply personal. They remind us why a dream matters — and whom it should ultimately serve.</p></div><div className="inspiration-grid"><article className="inspiration-card anshika-card"><span className="inspiration-kicker">THE FIRST PRINCESS</span><h3>ANSHIKA <em>THE FIRST PRINCESS</em></h3><p>Anshika is the personal inspiration behind the name Princess Anshi. In the founder's heart, she represents the beginning of this dream — a reminder of the future he hopes to build with love, responsibility and purpose.</p><p>He imagines the day when she may stand at the beginning of this journey and, if life and circumstances allow, be part of the school's opening ceremony.</p></article><article className="inspiration-card pranshi-card"><span className="inspiration-kicker">ANOTHER CHERISHED INSPIRATION</span><h3>PRANSHI <em>ANOTHER LITTLE INSPIRATION</em></h3><p>Little Pranshi is another cherished inspiration in this journey. Though she is very young today, the founder hopes that, as she grows, she will understand the meaning of this beginning and feel that she has a place in its story.</p><p>He would be happy to welcome her presence at future milestones, including the opening celebration, if the time is right and she wishes to be part of it.</p></article></div><p className="inspiration-closing">Their names are part of the inspiration. The opportunity, respect and care this school hopes to offer will belong equally to every child.</p></section>

      <section className="section about" id="about">
        <div className="section-head"><span className="eyebrow">WHO WE HOPE TO BECOME</span><h2>About <em>Our School</em></h2><p>A proposed girls' school for the early years of learning, planned with a child-first philosophy.</p></div>
        <div className="about-grid"><article><BookOpen/><h3>Proposed Institution</h3><p>A girls-only school envisioned for Pre-Primary through Class V, subject to future planning and applicable approvals.</p></article><article><Heart/><h3>Child-Centred Learning</h3><p>Age-appropriate learning shaped by curiosity, patience, play, creativity and individual development.</p></article><article><ShieldCheck/><h3>Safety & Respect</h3><p>A respectful environment planned around child protection, wellbeing, privacy and responsible supervision.</p></article><article><Palette/><h3>Whole-Child Growth</h3><p>Opportunities to develop academic foundations, confidence, communication and creativity.</p></article><article><Users/><h3>Equal Opportunity</h3><p>Every girl should be valued, heard and encouraged to participate and learn without discrimination.</p></article><article><Star/><h3>Personal Development</h3><p>Support for independence, kindness, responsibility and the confidence to discover individual strengths.</p></article></div>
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

      <section className="section values" id="vision"><div className="section-head"><span className="eyebrow">WHAT WILL GUIDE US</span><h2>Our Vision, Mission & <em>Values</em></h2></div><div className="vision-mission-grid"><article className="vision-statement"><span className="eyebrow">OUR VISION</span><p>To build a nurturing educational environment where every girl is encouraged to discover her abilities, develop confidence, think independently and grow into a responsible human being.</p></article><article className="mission-statement"><span className="eyebrow">OUR MISSION</span><p>To provide meaningful early education through kindness, curiosity, discipline, creativity, safety and equal opportunity — helping every little girl learn with confidence and shine in her own way.</p></article></div><div className="values-grid">{[[ShieldCheck,'Safety and Dignity','A protective, respectful environment where every child is treated with care.'],[Heart,'Kindness and Respect','Empathy, patience and respect in every relationship.'],[Lightbulb,'Curiosity and Creativity','Space to ask questions, imagine, explore and make.'],[Star,'Confidence and Independence','The courage to express ideas and discover personal strengths.'],[Users,'Equal Opportunity','Every girl valued and encouraged to participate and grow.'],[Target,'Responsibility and Integrity','Thoughtful choices, honesty and accountability.']].map(([I,t,d])=><article key={t}><I/><h3>{t}</h3><p>{d}</p></article>)}</div></section>

      <section className="section campus campus-experience" id="campus">
        <div className="section-head">
          <span className="eyebrow">A CAMPUS DESIGNED FOR EVERY QUEEN</span>
          <h2>The Princess <em>School Experience</em></h2>
          <p>A proposed three-floor campus concept, planned around age-appropriate learning, wellbeing, accessibility and safe movement. Final room allocation will depend on professional architectural design, site conditions and required approvals.</p>
        </div>
        <div className="floor-tabs" role="tablist" aria-label="Explore proposed school floors">
          {campusFloors.map((floor) => {
            const FloorIcon = floor.icon
            return <button key={floor.id} type="button" role="tab" aria-selected={activeFloor===floor.id} className={activeFloor===floor.id?'floor-tab active':'floor-tab'} onClick={()=>setActiveFloor(floor.id)}>
              <FloorIcon size={18}/><span>{floor.number}</span>
            </button>
          })}
        </div>
        {campusFloors.filter(floor=>floor.id===activeFloor).map((floor)=>{
          const FloorIcon = floor.icon
          return <div className="floor-feature" key={floor.id} role="tabpanel">
            <div className="floor-feature-head">
              <span className="floor-icon"><FloorIcon size={28}/></span>
              <div><span className="eyebrow">{floor.number}</span><h3>{floor.title}</h3><p>{floor.subtitle}</p></div>
            </div>
            <div className="floor-groups">
              {floor.groups.map(([heading,...items])=><article className="floor-group" key={heading}>
                <h4>{heading}</h4>
                <ul>{items.map(item=><li key={item}><span className="check-dot">✓</span>{item}</li>)}</ul>
              </article>)}
            </div>
          </div>
        })}
        <div className="every-floor-card">
          <div><Droplets/><h3>Every Floor, Everyday Essentials</h3><p>These provisions are intended on all three floors, with age-appropriate and accessible design.</p></div>
          <div className="essential-chips"><span>Girls’ washrooms</span><span>Safe drinking water</span><span>Handwashing stations</span><span>Accessible circulation</span><span>Clear emergency routes</span><span>Supervised common areas</span></div>
        </div>
        <div className="campus-extra-grid">
          <article><Utensils/><h3>Dining & Nutrition</h3><p>A hygienic dining arrangement and thoughtful food-safety and nutrition planning.</p></article>
          <article><Trees/><h3>Outdoor Play & Green Space</h3><p>A safe play area, shaded seating and opportunities to learn from nature.</p></article>
          <article><Accessibility/><h3>Inclusive Access</h3><p>Ramps, suitable circulation, accessible facilities and an inclusive campus approach.</p></article>
          <article><Dumbbell/><h3>Sports & Movement</h3><p>Age-appropriate indoor and outdoor activities, movement and games.</p></article>
        </div>
        <p className="disclaimer">All floors and facilities shown are planning concepts, not existing campus facilities. Construction, occupancy, fire, sanitation, accessibility and education-related requirements must be reviewed by qualified professionals and relevant authorities before any school operates.</p>
      </section>

      <section className="section safety-section" id="safety">
        <div className="section-head">
          <span className="eyebrow">CARE MUST BE BUILT INTO THE DESIGN</span>
          <h2>Girls’ Safety <em>& Well-being</em></h2>
          <p>A school should feel welcoming because its safety systems, people and daily practices are thoughtfully planned — not because of promises alone.</p>
        </div>
        <div className="safety-grid">
          {safetyPrinciples.map(([Icon,title,description])=><article key={title}>
            <span className="safety-icon"><Icon size={22}/></span>
            <h3>{title}</h3><p>{description}</p>
          </article>)}
        </div>
        <div className="staff-commitment">
          <div className="staff-symbol"><Users size={27}/></div>
          <div><span className="eyebrow">PEOPLE WHO CARE</span><h3>Qualified Teachers. Responsible Staff. A Respectful Culture.</h3>
            <p>The proposed staffing vision places emphasis on qualified female teachers and trained female support staff in student-facing roles, alongside appropriate specialist, administrative and facilities personnel. Recruitment, background checks, training and staff-to-child arrangements will follow applicable rules and professional advice.</p>
          </div>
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
        <div className="declaration-wrap declaration-stacked">
          <div className="declaration-box"><Quote/><span className="eyebrow light">FOUNDER'S INSTITUTIONAL DECLARATION</span><h2>A Dream Guided by <em>Responsibility</em></h2><p>I imagine Princess Anshi Girls' School as more than a building, a nameboard or a collection of classrooms. I imagine it as a promise of patient teaching, thoughtful care, equal respect and meaningful opportunity.</p><p>The name Princess Anshi carries a personal meaning for me. The wider purpose of this proposed institution is much bigger: to create a learning environment where every girl is welcomed with dignity, protected through responsible systems and encouraged to discover her abilities.</p><p>When the dream is ready to become a real institution, I hope it will stand for fairness and possibility. No child should feel less important. Every girl deserves safety, kindness, a voice, quality learning and the confidence to shape her own future.</p><div className="founder-sign"><b>THE FOUNDER OF THE SCHOOL VISION</b><span>Anshika Gupta</span><small>One Dream. A Wider Purpose. A Future for Every Girl.</small></div></div>
          <article className="founder-letter founder-letter-stacked"><span className="eyebrow">A PERSONAL MESSAGE FROM THE FOUNDER</span><h3>A Note to Anshika & Pranshi</h3><p>Dear Anshika and Pranshi,</p><p>This school vision carries a personal inspiration in its beginning, but it is being imagined for the benefit of many girls and families. I hope you both always have the freedom to learn, grow, make your own choices and follow the paths that feel right for you.</p><p>You do not owe anything to this dream. Your happiness, wellbeing and individual choices matter more than any role you might one day have in its story.</p><p>If this idea grows into something meaningful, I hope it will be because it creates real opportunities for children and treats every student with dignity.</p><p className="letter-signoff">With warm wishes,<br/><strong>Anshika Gupta</strong><br/><span>Founder of the School Vision</span></p></article>
        </div>
      </section>

      <section className="section future-queens" id="future-queens">
        <div className="future-queens-card">
          <span className="future-crown"><Crown size={25}/></span>
          <span className="eyebrow">A THOUGHT FOR OUR FUTURE FAMILIES</span>
          <h2>To Our Future Queens <em>& Their Parents</em></h2>
          <p className="future-queens-lead">A beautiful dream is waiting to welcome you.</p>
          <p>To the girls who may one day learn, lead and shine here, and to the families who will guide them: this vision is being shaped with your hopes in mind. We look forward to a future where every child is encouraged to ask questions, discover her strengths and grow with confidence.</p>
          <p className="future-queens-signoff">Until that day, let the dream grow with every heart that believes in it.</p>
          <div className="visitor-counter-card">
            <span className="visitor-counter-icon"><Users size={23}/></span>
            <span className="visitor-counter-label">OUR JOURNEY, VISITED BY</span>
            <div className="visitor-counter-number" aria-live="polite" aria-label="Total website visits">
              {visitorCount === null ? (visitorCountError ? 'Unavailable' : 'Loading…') : visitorCount}
            </div>
            <span className="visitor-counter-caption">TOTAL WEBSITE VISITS RECORDED</span>
          </div>
          <small className="counter-note">Counts one visit per browser tab session. Opening a new session may be counted as another visit; this is not a verified count of individual people.</small>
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
      <p>A proposed educational vision guided by responsibility, equal opportunity and the belief that every girl deserves to learn, lead and shine.</p><p className="footer-society-name">A proposed initiative of Queen Pri-Anshi Education Society</p>
      <div className="footer-nav">{nav.map(([t,h])=><a key={t} href={h}>{t}</a>)}<a href={visionPage}>Vision 2040</a><a href="#leadership">Leadership</a></div>
      <div className="footer-bottom"><span>© Princess Anshi Girls' School</span><span>PROPOSED INSTITUTION · VISION 2040</span><span>Learn · Grow · Shine</span></div>
    </footer>
  </>
}
export default App
