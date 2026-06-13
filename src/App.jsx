import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  CircuitBoard,
  Database,
  Download,
  ExternalLink,
  FileText,
  Footprints,
  Github,
  Glasses,
  Hand,
  HardHat,
  LockKeyhole,
  Menu,
  MonitorSmartphone,
  MousePointer2,
  Play,
  Radio,
  ScanLine,
  ShieldCheck,
  Rotate3D,
  Users,
  Video,
  Wifi,
  X,
  XCircle,
} from 'lucide-react'

const githubUrl = 'https://github.com/emirgit/smart-ppe-inspection-station'
const releaseUrl =
  'https://github.com/emirgit/smart-ppe-inspection-station/releases/tag/v1.0.0'

const reveal = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
}

const heroReveal = {
  hidden: { opacity: 1, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
}

const story = [
  {
    id: '01',
    label: 'IDENTIFY',
    title: 'Identity starts the inspection.',
    copy: 'A worker scans an RFID badge. The station verifies the card and retrieves the worker profile in real time.',
    signal: 'RFID UID / A3F2-C1D4',
    icon: Radio,
    status: 'Worker found',
  },
  {
    id: '02',
    label: 'PERSONALIZE',
    title: 'Safety rules follow the role.',
    copy: 'Required PPE is resolved from the worker’s assigned role, so every inspection is specific to the work being performed.',
    signal: 'TECHNICIAN / 3 ITEMS',
    icon: Users,
    status: 'Requirements loaded',
  },
  {
    id: '03',
    label: 'INSPECT',
    title: 'Edge AI sees what matters.',
    copy: 'The camera frame is analyzed on the Raspberry Pi. Detected equipment is mapped to the PPE catalog with confidence data.',
    signal: 'HELMET 0.93 / VEST 0.96',
    icon: ScanLine,
    status: 'Inference complete',
  },
  {
    id: '04',
    label: 'DECIDE',
    title: 'Compliance becomes a physical decision.',
    copy: 'Detected equipment is compared with the role requirements. The station grants access only when every required item is present.',
    signal: 'ALL REQUIRED PPE PRESENT',
    icon: ShieldCheck,
    status: 'Access granted',
  },
  {
    id: '05',
    label: 'RECORD',
    title: 'Every attempt stays accountable.',
    copy: 'The result, worker, detection details, missing items, and inspection time are saved for operations and safety reporting.',
    signal: 'ENTRY LOG / PASS',
    icon: Database,
    status: 'Audit trail updated',
  },
]

const modules = [
  {
    id: '01',
    title: 'AI Vision',
    copy: 'PPE detection, confidence scoring, and annotated camera output on the edge.',
    tech: 'Python · YOLO · NCNN · OpenCV',
    icon: ScanLine,
  },
  {
    id: '02',
    title: 'Turnstile',
    copy: 'A servo-driven transparent gate turns digital compliance into physical access.',
    tech: 'PCA9685 · PWM · CAD · Servo',
    icon: LockKeyhole,
  },
  {
    id: '03',
    title: 'IoT Orchestrator',
    copy: 'The Raspberry Pi coordinates RFID, camera, AI, display, backend, and gate state.',
    tech: 'Raspberry Pi 5 · ESP32 · WebSocket',
    icon: CircuitBoard,
  },
  {
    id: '04',
    title: 'Backend',
    copy: 'A central API manages workers, role requirements, inspection results, and audit data.',
    tech: 'Express · PostgreSQL · Prisma · REST',
    icon: Database,
  },
  {
    id: '05',
    title: 'Interfaces',
    copy: 'A turnstile display guides workers while the admin panel gives operators control.',
    tech: 'React · TypeScript · Vite · Capacitor',
    icon: MonitorSmartphone,
  },
]

const equipment = [
  { key: 'helmet', label: 'Helmet', icon: HardHat },
  { key: 'vest', label: 'Hi-vis vest', icon: ShieldCheck },
  { key: 'goggles', label: 'Goggles', icon: Glasses },
  { key: 'gloves', label: 'Gloves', icon: Hand },
  { key: 'boots', label: 'Safety boots', icon: Footprints },
]

const roles = {
  Visitor: ['helmet', 'vest'],
  Technician: ['helmet', 'vest', 'goggles'],
  'Construction worker': ['helmet', 'vest', 'gloves', 'boots'],
}

const docs = [
  {
    title: 'Project proposal',
    meta: 'Vision, methodology, scope and success criteria',
    href: '/docs/project-proposal.pdf',
  },
  {
    title: 'Module documentation',
    meta: 'Detailed engineering and implementation reference',
    href: '/docs/module-documentation.pdf',
  },
  {
    title: 'Module requirements',
    meta: 'Interfaces, communication contracts and system requirements',
    href: '/docs/module-requirements.pdf',
  },
  {
    title: 'PPE dataset report',
    meta: 'Dataset analysis and class-level model performance',
    href: '/docs/dataset-report.pdf',
  },
]

const team = [
  'Muhammed Emir Kara',
  'Mümincan Durak',
  'Hüseyin Elyesa Yeşilyurt',
  'Alperen Söylen',
  'Ahmet Emre Kurt',
  'Zeynep Etik',
  'Emre İlhan Şenel',
  'Tarık Saeede',
]

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span className="brand-helmet" />
      <span className="brand-brim" />
    </span>
  )
}

function SectionLabel({ children }) {
  return (
    <div className="section-label">
      <span />
      {children}
    </div>
  )
}

function Navigation() {
  const [open, setOpen] = useState(false)
  const links = [
    ['System', '#system'],
    ['Demo', '#demo'],
    ['Modules', '#modules'],
    ['Hardware', '#hardware'],
    ['Docs', '#docs'],
  ]

  return (
    <header className="nav-wrap">
      <a className="brand" href="#top" aria-label="Smart PPE home">
        <BrandMark />
        <span>
          SMART PPE
          <small>INSPECTION STATION</small>
        </span>
      </a>
      <nav className={open ? 'nav-links nav-links-open' : 'nav-links'}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-github" href={githubUrl} target="_blank" rel="noreferrer">
          <Github size={16} />
          GitHub
        </a>
      </nav>
      <button
        className="menu-button"
        type="button"
        aria-label="Toggle navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}

function StatusChip({ icon: Icon, children, tone = 'yellow' }) {
  return (
    <span className={`status-chip status-${tone}`}>
      <Icon size={14} />
      {children}
    </span>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={heroReveal} className="hero-kicker">
            <span className="live-dot" />
            AI-POWERED · ROLE-AWARE · EDGE-FIRST
          </motion.div>
          <motion.h1 variants={heroReveal}>
            Access,
            <br />
            <span>verified.</span>
          </motion.h1>
          <motion.p variants={heroReveal} className="hero-lede">
            A smart industrial safety gate that identifies workers, inspects
            role-specific PPE with edge AI, and controls physical access in one
            connected flow.
          </motion.p>
          <motion.div variants={heroReveal} className="hero-actions">
            <a className="button button-primary" href="#demo">
              <Play size={17} fill="currentColor" />
              Watch the demo
            </a>
            <a className="button button-ghost" href="#system">
              Explore the system
              <ArrowDown size={17} />
            </a>
          </motion.div>
          <motion.div variants={heroReveal} className="hero-status-row">
            <StatusChip icon={Wifi} tone="green">
              System online
            </StatusChip>
            <StatusChip icon={CircuitBoard}>Raspberry Pi edge node</StatusChip>
            <StatusChip icon={ShieldCheck} tone="green">
              Gate secured
            </StatusChip>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 1, scale: 0.94, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-visual-ring ring-one" />
          <div className="hero-visual-ring ring-two" />
          <div className="phone-shell">
            <div className="phone-top">
              <span />
              LIVE INSPECTION
              <b>01</b>
            </div>
            <video autoPlay muted loop playsInline poster="/media/demo-poster.jpg">
              <source src="/media/hero-loop.mp4" type="video/mp4" />
            </video>
            <div className="scan-beam" />
            <div className="target-frame target-one">
              <span>HELMET</span>
              <b>0.93</b>
            </div>
            <div className="target-frame target-two">
              <span>VEST</span>
              <b>0.96</b>
            </div>
            <div className="phone-result">
              <CheckCircle2 size={18} />
              <span>
                PPE COMPLIANT
                <small>ACCESS GRANTED</small>
              </span>
            </div>
          </div>
          <div className="float-card float-card-top">
            <span>INSPECTION STATE</span>
            <strong>GRANTED</strong>
            <small>All required PPE present</small>
          </div>
          <div className="float-card float-card-bottom">
            <Radio size={17} />
            <span>
              RFID VERIFIED
              <small>Technician · A3F2-C1D4</small>
            </span>
          </div>
        </motion.div>
      </div>
      <a className="scroll-hint" href="#system">
        <span>SCROLL TO INSPECT</span>
        <ArrowDown size={16} />
      </a>
    </section>
  )
}

function MetricStrip() {
  const items = [
    ['05', 'Integrated modules'],
    ['05', 'Detectable PPE types'],
    ['03', 'Core access outcomes'],
    ['01', 'Connected safety flow'],
  ]
  return (
    <section className="metric-strip">
      <div className="metric-strip-inner">
        {items.map(([value, label]) => (
          <div className="metric-item" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function StoryVisual({ active }) {
  const current = story[active]
  const Icon = current.icon

  return (
    <div className="story-visual">
      <div className="story-terminal">
        <div className="terminal-head">
          <span>
            <i />
            SYSTEM CONTROL
          </span>
          <b>LIVE</b>
        </div>
        <div className="terminal-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="stage-content"
              initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.06, filter: 'blur(8px)' }}
              transition={{ duration: 0.42 }}
            >
              <div className="stage-icon">
                <Icon />
                <span />
                <span />
              </div>
              <small>{current.label}</small>
              <strong>{current.status}</strong>
              <code>{current.signal}</code>
            </motion.div>
          </AnimatePresence>
          <div className="stage-grid" />
        </div>
        <div className="terminal-progress">
          {story.map((item, index) => (
            <div className={index <= active ? 'progress-done' : ''} key={item.id}>
              <span>{item.id}</span>
              <i />
            </div>
          ))}
        </div>
      </div>
      <div className="story-orbit orbit-one" />
      <div className="story-orbit orbit-two" />
    </div>
  )
}

function InspectionStory() {
  const [active, setActive] = useState(0)
  const refs = useRef([])

  useEffect(() => {
    const observers = refs.current.map((element, index) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(index)
        },
        { rootMargin: '-38% 0px -38% 0px', threshold: 0 },
      )
      if (element) observer.observe(element)
      return observer
    })
    return () => observers.forEach((observer) => observer.disconnect())
  }, [])

  return (
    <section className="story-section" id="system">
      <div className="section-intro">
        <SectionLabel>THE INSPECTION FLOW</SectionLabel>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          One scan. One decision.
          <br />
          <span>Every layer connected.</span>
        </motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          The station turns a worker’s identity and equipment into a fast,
          explainable access decision.
        </motion.p>
      </div>
      <div className="story-layout">
        <div className="story-copy-column">
          {story.map((item, index) => {
            const Icon = item.icon
            return (
              <article
                className={active === index ? 'story-step story-step-active' : 'story-step'}
                key={item.id}
                ref={(element) => {
                  refs.current[index] = element
                }}
              >
                <div className="story-step-number">{item.id}</div>
                <div>
                  <span className="story-step-label">
                    <Icon size={15} />
                    {item.label}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <code>{item.signal}</code>
                </div>
              </article>
            )
          })}
        </div>
        <div className="story-sticky">
          <StoryVisual active={active} />
        </div>
      </div>
    </section>
  )
}

function DemoSection() {
  return (
    <section className="demo-section" id="demo">
      <div className="demo-copy">
        <SectionLabel>PRODUCT IN ACTION</SectionLabel>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          From missing equipment
          <br />
          <span>to verified entry.</span>
        </motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          Watch the complete station demo: worker introduction, PPE preparation,
          RFID verification, inspection, and physical passage through the gate.
        </motion.p>
        <div className="demo-points">
          {[
            ['01', 'Role-specific PPE requirements'],
            ['02', 'RFID identity verification'],
            ['03', 'Physical access control'],
          ].map(([number, label]) => (
            <div key={number}>
              <strong>{number}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <motion.div
        className="demo-video-frame"
        initial={{ opacity: 0, y: 50, rotate: 2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="demo-frame-head">
          <span>
            <Video size={15} />
            FULL SYSTEM DEMO
          </span>
          <small>01:37</small>
        </div>
        <div className="demo-video-shell">
          <video controls playsInline preload="metadata" poster="/media/demo-poster.jpg">
            <source src="/media/full-demo.mp4" type="video/mp4" />
          </video>
          <div className="video-side-panel">
            <span>DEMO SEQUENCE</span>
            {['Introduction', 'PPE preparation', 'RFID scan', 'Gate passage'].map(
              (label, index) => (
                <div key={label}>
                  <b>0{index + 1}</b>
                  <p>{label}</p>
                  <i />
                </div>
              ),
            )}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function ComplianceSimulator() {
  const [role, setRole] = useState('Technician')
  const [selected, setSelected] = useState(['helmet', 'vest', 'goggles'])
  const required = roles[role]
  const missing = required.filter((item) => !selected.includes(item))
  const granted = missing.length === 0

  function toggle(item) {
    setSelected((current) =>
      current.includes(item)
        ? current.filter((value) => value !== item)
        : [...current, item],
    )
  }

  return (
    <section className="simulator-section">
      <div className="section-intro compact">
        <SectionLabel>ROLE-AWARE BY DESIGN</SectionLabel>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          Safety is not
          <br />
          <span>one-size-fits-all.</span>
        </motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          Choose a role, change the equipment, and see how the station makes the
          decision.
        </motion.p>
      </div>
      <motion.div
        className="simulator"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="simulator-controls">
          <span className="sim-label">01 / SELECT WORKER ROLE</span>
          <div className="role-tabs">
            {Object.keys(roles).map((name) => (
              <button
                key={name}
                type="button"
                className={role === name ? 'role-active' : ''}
                onClick={() => {
                  setRole(name)
                  setSelected(roles[name])
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <span className="sim-label">02 / EQUIPMENT PRESENT</span>
          <div className="equipment-grid">
            {equipment.map((item) => {
              const Icon = item.icon
              const checked = selected.includes(item.key)
              const isRequired = required.includes(item.key)
              return (
                <button
                  key={item.key}
                  type="button"
                  className={checked ? 'equipment-card equipment-checked' : 'equipment-card'}
                  onClick={() => toggle(item.key)}
                >
                  <Icon />
                  <span>{item.label}</span>
                  <small>{isRequired ? 'REQUIRED' : 'OPTIONAL'}</small>
                  <i>{checked ? <Check size={14} /> : null}</i>
                </button>
              )
            })}
          </div>
        </div>
        <div className={granted ? 'decision decision-granted' : 'decision decision-denied'}>
          <div className="decision-grid" />
          <AnimatePresence mode="wait">
            <motion.div
              key={`${role}-${granted}-${missing.join('-')}`}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.28 }}
              className="decision-content"
            >
              {granted ? <CheckCircle2 /> : <XCircle />}
              <span>INSPECTION RESULT</span>
              <h3>{granted ? 'Access granted' : 'Access denied'}</h3>
              <p>
                {granted
                  ? `All PPE required for ${role.toLowerCase()} is present.`
                  : `Missing ${missing.length} required item${missing.length > 1 ? 's' : ''}.`}
              </p>
              <div className="decision-list">
                {required.map((key) => {
                  const item = equipment.find((candidate) => candidate.key === key)
                  const ok = selected.includes(key)
                  return (
                    <span key={key} className={ok ? 'item-ok' : 'item-missing'}>
                      {ok ? <Check size={13} /> : <X size={13} />}
                      {item.label}
                    </span>
                  )
                })}
              </div>
              <button
                type="button"
                onClick={() => setSelected(granted ? [] : required)}
                className="decision-action"
              >
                {granted ? 'Remove all equipment' : 'Equip required PPE'}
                <ArrowRight size={16} />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  )
}

function ModulesSection() {
  return (
    <section className="modules-section" id="modules">
      <div className="section-intro modules-intro">
        <SectionLabel>THE CONNECTED SYSTEM</SectionLabel>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          Five modules.
          <br />
          <span>One safety decision.</span>
        </motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          Hardware, software, and interfaces converge at the Raspberry Pi edge
          node to keep the critical inspection flow coordinated.
        </motion.p>
      </div>
      <div className="module-network">
        <div className="network-lines" aria-hidden="true">
          <span className="line-a" />
          <span className="line-b" />
          <span className="line-c" />
          <span className="line-d" />
          <span className="line-e" />
        </div>
        <motion.div
          className="network-core"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <CircuitBoard />
          <span>EDGE CONTROL</span>
          <strong>RASPBERRY PI 5</strong>
          <small>STATE: IDLE</small>
          <i className="core-pulse" />
        </motion.div>
        {modules.map((module, index) => {
          const Icon = module.icon
          return (
            <motion.article
              key={module.id}
              className={`module-card module-card-${index + 1}`}
              initial={{ opacity: 0, scale: 0.82 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.55 }}
            >
              <div>
                <span>{module.id}</span>
                <Icon />
              </div>
              <h3>{module.title}</h3>
              <p>{module.copy}</p>
              <code>{module.tech}</code>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

function HardwareSection() {
  return (
    <section className="hardware-section" id="hardware">
      <div className="hardware-copy">
        <SectionLabel>BUILT IN THE REAL WORLD</SectionLabel>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          Designed, fabricated,
          <br />
          <span>and put in motion.</span>
        </motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          The physical station combines a custom chassis, transparent gates,
          3D-printed mechanical components, and dual servo actuation.
        </motion.p>
        <div className="hardware-specs">
          {[
            ['Dual servo', 'Gate actuation'],
            ['Transparent', 'Access panels'],
            ['Custom CAD', 'Printed mounts'],
            ['Auto-close', 'Controlled passage'],
          ].map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <a className="text-link" href="/media/gate-mechanism.mp4" target="_blank">
          Watch gate mechanism
          <ExternalLink size={15} />
        </a>
      </div>
      <div className="hardware-gallery">
        <motion.figure
          className="gallery-main"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
        >
          <img src="/media/turnstile-front.jpg" alt="Front view of the Smart PPE turnstile" />
          <figcaption>
            <span>01 / COMPLETE STATION</span>
            <b>Physical access layer</b>
          </figcaption>
        </motion.figure>
        <motion.figure
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.1 }}
        >
          <img src="/media/servo-detail.jpg" alt="Servo and 3D printed gate mechanism" />
          <figcaption>
            <span>02 / ACTUATION</span>
            <b>Servo mechanism</b>
          </figcaption>
        </motion.figure>
        <motion.figure
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.2 }}
        >
          <img src="/media/turnstile-angle.jpg" alt="Angled view of the turnstile prototype" />
          <figcaption>
            <span>03 / PROTOTYPE</span>
            <b>Custom fabrication</b>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}

function TurnstileModelViewer() {
  const hostRef = useRef(null)
  const canvasRef = useRef(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let disposed = false
    let animationFrame
    let resizeObserver
    let renderer
    let controls
    let geometry
    let material

    Promise.all([
      import('three'),
      import('three/examples/jsm/loaders/STLLoader.js'),
      import('three/examples/jsm/controls/OrbitControls.js'),
    ])
      .then(([THREE, { STLLoader }, { OrbitControls }]) => {
        if (disposed || !hostRef.current || !canvasRef.current) return

        const host = hostRef.current
        const scene = new THREE.Scene()
        scene.fog = new THREE.FogExp2(0x0d0f0c, 0.055)

        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
        camera.position.set(4.7, 2.6, 5.7)

        renderer = new THREE.WebGLRenderer({
          canvas: canvasRef.current,
          antialias: true,
          alpha: true,
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setClearColor(0x0d0f0c, 0)
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.15

        controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true
        controls.dampingFactor = 0.055
        controls.autoRotate = true
        controls.autoRotateSpeed = 0.7
        controls.minDistance = 3.4
        controls.maxDistance = 10
        controls.target.set(0, -0.1, 0)

        scene.add(new THREE.HemisphereLight(0xffe89b, 0x1b2219, 2.5))

        const keyLight = new THREE.DirectionalLight(0xffd43b, 4.5)
        keyLight.position.set(4, 6, 5)
        scene.add(keyLight)

        const rimLight = new THREE.DirectionalLight(0x8ee36b, 2.3)
        rimLight.position.set(-5, 2, -4)
        scene.add(rimLight)

        const grid = new THREE.GridHelper(12, 28, 0x806a17, 0x242820)
        grid.position.y = -2
        scene.add(grid)

        const loader = new STLLoader()
        loader.load(
        '/models/turnike.stl',
        (loadedGeometry) => {
          if (disposed) {
            loadedGeometry.dispose()
            return
          }

          geometry = loadedGeometry
          geometry.center()
          geometry.computeVertexNormals()
          geometry.computeBoundingBox()

          const size = new THREE.Vector3()
          geometry.boundingBox.getSize(size)
          const scale = 3.75 / Math.max(size.x, size.y, size.z)
          geometry.scale(scale, scale, scale)

          material = new THREE.MeshStandardMaterial({
            color: 0xd3ae25,
            metalness: 0.68,
            roughness: 0.32,
          })

          const model = new THREE.Mesh(geometry, material)
          model.rotation.x = -Math.PI / 2
          scene.add(model)

          const modelBounds = new THREE.Box3().setFromObject(model)
          model.position.y += -1.82 - modelBounds.min.y
          controls.target.set(0, -0.15, 0)
          setStatus('ready')
        },
        undefined,
        () => setStatus('error'),
        )

        const resize = () => {
          const width = host.clientWidth
          const height = host.clientHeight
          camera.aspect = width / height
          camera.updateProjectionMatrix()
          renderer.setSize(width, height, false)
        }

        resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(host)
        resize()

        const render = () => {
          controls.update()
          renderer.render(scene, camera)
          animationFrame = requestAnimationFrame(render)
        }
        render()
      })
      .catch(() => {
        if (!disposed) setStatus('error')
      })

    return () => {
      disposed = true
      cancelAnimationFrame(animationFrame)
      resizeObserver?.disconnect()
      controls?.dispose()
      geometry?.dispose()
      material?.dispose()
      renderer?.dispose()
    }
  }, [])

  return (
    <div className="model-viewer">
      <div className="model-viewer-head">
        <span>TURNSTILE / CAD MODEL</span>
        <b className={`model-status model-status-${status}`}>
          <i />
          {status === 'ready' ? 'MODEL ONLINE' : status === 'error' ? 'LOAD ERROR' : 'LOADING MODEL'}
        </b>
      </div>
      <div className="model-canvas-wrap" ref={hostRef}>
        <canvas ref={canvasRef} aria-label="Interactive 3D model of the Smart PPE turnstile" />
        <div className="model-reticle" aria-hidden="true" />
        <div className="model-controls-hint">
          <MousePointer2 size={14} />
          Drag to rotate
          <span />
          Scroll to zoom
        </div>
      </div>
      <div className="model-viewer-foot">
        <span>80,453 TRIANGLES</span>
        <span>LIVE WEBGL VIEW</span>
        <span>STL / 4.0 MB</span>
      </div>
    </div>
  )
}

function ModelSection() {
  return (
    <section className="model-section" id="model">
      <div className="model-copy">
        <SectionLabel>INTERACTIVE CAD</SectionLabel>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          Explore every
          <br />
          <span>engineered angle.</span>
        </motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          Inspect the complete station geometry directly in the browser. Rotate,
          zoom, and examine the physical architecture behind controlled access.
        </motion.p>
        <div className="model-facts">
          <div>
            <strong>1,516 mm</strong>
            <span>Station height</span>
          </div>
          <div>
            <strong>1,105 mm</strong>
            <span>Station width</span>
          </div>
          <div>
            <strong>800 mm</strong>
            <span>Station depth</span>
          </div>
        </div>
        <a className="text-link" href="/models/turnike.stl" download>
          Download CAD model
          <Download size={15} />
        </a>
      </div>
      <motion.div
        className="model-stage"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="model-stage-orbit">
          <Rotate3D />
        </div>
        <TurnstileModelViewer />
      </motion.div>
    </section>
  )
}

function OperationsSection() {
  return (
    <section className="operations-section">
      <div className="operations-visual">
        <div className="ops-window">
          <div className="ops-sidebar">
            <BrandMark />
            {[BarChart3, Users, ShieldCheck, FileText].map((Icon, index) => (
              <span className={index === 0 ? 'ops-nav-active' : ''} key={index}>
                <Icon size={17} />
              </span>
            ))}
          </div>
          <div className="ops-main">
            <div className="ops-head">
              <span>Safety operations</span>
              <b>
                <i />
                LIVE
              </b>
            </div>
            <div className="ops-stats">
              {[
                ['84.2%', 'Compliance rate', 'up'],
                ['128', 'Total scans', ''],
                ['19', 'Failed checks', 'down'],
              ].map(([value, label, tone]) => (
                <div key={label}>
                  <small>{label}</small>
                  <strong>{value}</strong>
                  <i className={tone} />
                </div>
              ))}
            </div>
            <div className="ops-chart">
              <div className="chart-grid" />
              {[42, 62, 50, 76, 68, 88, 72, 94, 84, 100].map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className="ops-log">
              <div>
                <span className="log-avatar">AY</span>
                <p>Ahmet Yılmaz<small>Construction worker · just now</small></p>
                <b className="pass">PASS</b>
              </div>
              <div>
                <span className="log-avatar">FD</span>
                <p>Fatma Demir<small>Technician · 2 min ago</small></p>
                <b className="fail">FAIL</b>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="operations-copy">
        <SectionLabel>FROM GATE TO OPERATIONS</SectionLabel>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          See safety as
          <br />
          <span>operational data.</span>
        </motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          The admin panel makes every access attempt visible and actionable,
          from worker registration to compliance trends.
        </motion.p>
        <ul className="feature-list">
          {[
            'Manage workers, RFID cards, and profile photos',
            'Assign different PPE requirements to every role',
            'Review entry logs and missing equipment',
            'Track compliance trends and worker history',
          ].map((item) => (
            <li key={item}>
              <CheckCircle2 size={17} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function DocsSection() {
  return (
    <section className="docs-section" id="docs">
      <div className="docs-head">
        <div>
          <SectionLabel>OPEN ENGINEERING</SectionLabel>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            Built to be
            <br />
            <span>understood.</span>
          </motion.h2>
        </div>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          Explore the full implementation, system contracts, engineering
          decisions, and the stable integrated release.
        </motion.p>
      </div>
      <div className="docs-grid">
        {docs.map((doc, index) => (
          <motion.a
            key={doc.title}
            href={doc.href}
            target="_blank"
            className="doc-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            <div>
              <FileText />
              <span>PDF / 0{index + 1}</span>
            </div>
            <h3>{doc.title}</h3>
            <p>{doc.meta}</p>
            <span className="doc-arrow">
              Open document
              <ExternalLink size={14} />
            </span>
          </motion.a>
        ))}
      </div>
      <div className="github-banner">
        <div className="github-icon">
          <Github />
        </div>
        <div>
          <span>STABLE INTEGRATED RELEASE</span>
          <h3>Smart PPE Inspection Station · v1.0.0</h3>
          <p>
            Source code for AI vision, IoT orchestration, backend, interfaces,
            tests, and documentation.
          </p>
        </div>
        <div className="github-actions">
          <a className="button button-primary" href={githubUrl} target="_blank" rel="noreferrer">
            View repository
            <ArrowRight size={16} />
          </a>
          <a className="button button-ghost" href={releaseUrl} target="_blank" rel="noreferrer">
            Release notes
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}

function TeamSection() {
  return (
    <section className="team-section">
      <div>
        <SectionLabel>GROUP 11 · SPRING 2026</SectionLabel>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          One system,
          <br />
          <span>built together.</span>
        </motion.h2>
        <p>
          Developed at Gebze Technical University, Department of Computer
          Engineering, for CSE 396 Computer Engineering Project.
        </p>
      </div>
      <div className="team-grid">
        {team.map((name, index) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.04 }}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{name}</strong>
            <ChevronRight size={15} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <BrandMark />
        <div>
          <strong>SMART PPE</strong>
          <span>INSPECTION STATION</span>
        </div>
      </div>
      <p>Identity verified. Equipment inspected. Access controlled.</p>
      <div className="footer-links">
        <a href={githubUrl} target="_blank" rel="noreferrer">
          <Github size={15} />
          GitHub
        </a>
        <a href="#top">
          Back to top
          <ArrowDown className="footer-up" size={15} />
        </a>
      </div>
    </footer>
  )
}

function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Navigation />
      <main>
        <Hero />
        <MetricStrip />
        <InspectionStory />
        <DemoSection />
        <ComplianceSimulator />
        <ModulesSection />
        <HardwareSection />
        <ModelSection />
        <OperationsSection />
        <DocsSection />
        <TeamSection />
      </main>
      <Footer />
    </>
  )
}

export default App
