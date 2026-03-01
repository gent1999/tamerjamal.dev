import { useEffect, useRef, useState } from 'react'
import NavBar from './NavBar.jsx'
import SEO from './components/SEO.jsx'
import twoKOverallsHome from './assets/2koveralls home.jpg'
import twoKOverallsWeb from './assets/2koveralls web.jpg'
import agesRockHome from './assets/agesrock home.jpg'
import agesRockWeb from './assets/agesrock web.jpg'
import cry808Home from './assets/cry808 home.jpg'
import cry808Web from './assets/cry808 web.jpg'
import flushingTechWeb from './assets/flushingtech web.jpg'
import immpressionPhone from './assets/immpression home page iphone.png'
import immpressionWeb from './assets/immpression home page web.png'
import votteDashboard from './assets/votte dashboard.jpg'

const projects = [
  {
    title: 'Immpression',
    description: 'An end to end art platform featuring a React Native mobile app, web marketplace, and internal admin system, enabling artwork discovery, artist onboarding, and integrated commerce workflows.',
    imageUrl: immpressionPhone,
    secondaryImageUrl: immpressionWeb,
    href: '/',
  },
  {
    title: 'Flushing Tech',
    description: 'A community-driven tech platform supporting hackathons, events, and collaboration through a dedicated website and custom-built idea submission and voting system designed to turn concepts into real projects.',
    imageUrl: votteDashboard,
    secondaryImageUrl: flushingTechWeb,
    href: '/',
  },
  {
    title: 'Cry808',
    description: 'An editorial platform spotlighting the underground wave of modern music, highlighting emerging artists and evolving sounds across PluggnB, Hyperpop, Alternative Rap, and beyond.',
    imageUrl: cry808Home,
    secondaryImageUrl: cry808Web,
    href: '/',
  },
  {
    title: '2K Overalls',
    description: 'A music media experience centered around interactive rapper rankings and curated rap news, turning hip-hop discussion into a dynamic, game-inspired ecosystem.',
    imageUrl: twoKOverallsHome,
    secondaryImageUrl: twoKOverallsWeb,
    href: '/',
  },
  {
    title: 'Ages Rock Unlimited',
    description: 'A business website developed for a Queens-based consumer services company, designed to present services clearly while reinforcing trust, accessibility, and customer-focused branding.',
    imageUrl: agesRockHome,
    secondaryImageUrl: agesRockWeb,
    href: '/',
  },
]

function App() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [rotationVersion, setRotationVersion] = useState(0)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches)
    }

    syncPreference()
    mediaQuery.addEventListener('change', syncPreference)

    return () => {
      mediaQuery.removeEventListener('change', syncPreference)
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion || isPaused) {
      return undefined
    }

    timeoutRef.current = window.setTimeout(() => {
      setActiveProjectIndex((currentIndex) => (currentIndex + 1) % projects.length)
    }, 7000)

    return () => {
      window.clearTimeout(timeoutRef.current)
    }
  }, [activeProjectIndex, isPaused, prefersReducedMotion, rotationVersion])

  const handleProjectJump = (nextIndex) => {
    window.clearTimeout(timeoutRef.current)
    setActiveProjectIndex(nextIndex)
    setRotationVersion((currentVersion) => currentVersion + 1)
  }

  const handleProjectBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsPaused(false)
    }
  }

  const handleDotKeyDown = (event, index) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return
    }

    event.preventDefault()

    const direction = event.key === 'ArrowRight' ? 1 : -1
    const nextIndex = (index + direction + projects.length) % projects.length

    handleProjectJump(nextIndex)
  }

  return (
    <div className="stage">
      <SEO />
      <NavBar />
      <div className="fog" />
      <div className="grain" />
      <div className="vignette" />

      <div className="content">
        <div className="brand-column">
          <div className="brand-copy">
            <h1 className="brand-mark">tamerjamal.dev</h1>
            <p className="brand-role">Full-Stack Developer &amp; Product Builder</p>
          </div>
        </div>
        <div className="projects-column">
          <section
            className="project-spotlight"
            aria-label="Featured project"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={handleProjectBlur}
          >
            <div className="feature-projects">
              {projects.map((project, index) => {
                const isActive = index === activeProjectIndex

                return (
                  <article
                    key={project.title}
                    className={`feature-project${isActive ? ' feature-project--active' : ''}`}
                    aria-hidden={isActive ? 'false' : 'true'}
                  >
                    <div className="feature-project__glow" aria-hidden="true" />
                    <div className="feature-project__body">
                      <div className="feature-project__copy">
                        <p className="projects-eyebrow">Featured Project</p>
                        <h2
                          className={`feature-project__title${project.title === 'Ages Rock Unlimited' ? ' feature-project__title--ages' : ''}`}
                        >
                          {project.title}
                        </h2>
                        <p className="feature-project__description">
                          {project.description}
                        </p>
                        <a
                          className="feature-project__action"
                          href={project.href}
                          aria-label={`View ${project.title}`}
                          tabIndex={isActive ? 0 : -1}
                        >
                          View Project <span aria-hidden="true">{'->'}</span>
                        </a>
                      </div>
                      {project.imageUrl ? (
                        <div
                          className={`feature-project__media feature-project__media--phone${project.secondaryImageUrl ? ' feature-project__media--stacked' : ''}${project.title === 'Ages Rock Unlimited' ? ' feature-project__media--ages' : ''}`}
                        >
                          {project.secondaryImageUrl ? (
                            <img
                              className="feature-project__image feature-project__image--backdrop"
                              src={project.secondaryImageUrl}
                              alt=""
                              aria-hidden="true"
                            />
                          ) : null}
                          <img
                            className={`feature-project__image${project.secondaryImageUrl ? ' feature-project__image--phone-front' : ''}`}
                            src={project.imageUrl}
                            alt={`${project.title} project preview`}
                          />
                        </div>
                      ) : null}
                    </div>
                  </article>
                )
              })}
            </div>
            <div className="project-dots" role="tablist" aria-label="Select featured project">
              {projects.map((project, index) => {
                const isActive = index === activeProjectIndex

                return (
                  <button
                    key={project.title}
                    className={`project-dot${isActive ? ' project-dot--active' : ''}`}
                    type="button"
                    role="tab"
                    aria-label={`Show ${project.title}`}
                    aria-selected={isActive}
                    tabIndex={0}
                    onClick={() => handleProjectJump(index)}
                    onKeyDown={(event) => handleDotKeyDown(event, index)}
                  />
                )
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default App
