import { PopupFormButton } from '@/app/components/Form'
import TrackedCtaLink from '@/app/components/TrackedCtaLink'
import {
  FiArrowRight,
  FiGrid,
  FiMapPin,
  FiCheckCircle,
  FiFileText,
  FiSearch,
  FiUsers,
  FiHome,
  FiLayers,
  FiArrowUpRight
} from 'react-icons/fi'
import styles from './EventDetails.module.css'
import SuccessfulEvents from './SuccessfulEvents'
import successfulEvents from './successfulEvents.data'
const topicIcons = [FiGrid, FiHome, FiMapPin, FiFileText, FiUsers]

const eventTopics = [
  "Discover Dholera's Latest Developments",
  'Explore Residential Plot Investment Opportunities',
  'Understand Plot Locations & Pricing',
  'Get Clarity on Legal Documents & Approvals',
  'Connect Directly with Dholera Experts'
]

const foundations = [
  'Livable Homes',
  'Habitation',
  'Real Development',
  'The Basics of a Future City'
]

const foundationIcons = [FiHome, FiUsers, FiGrid, FiLayers]

const services = [
  'Verified Dholera Opportunities',
  'Legal and Documentation Support',
  'Due Diligence Team',
  'Expert Guidance',
  'Site Visit Assistance',
  'Villa Construction'
]

const serviceIcons = [
  FiCheckCircle,
  FiFileText,
  FiSearch,
  FiUsers,
  FiMapPin,
  FiHome
]

export default function EventDetails () {
  return (
    <>
      <section
        id='why-attend'
        aria-labelledby='why-attend-title'
        className={`content-section ${styles.attend}`}
      >
        <div className={styles.attendLayout}>
          <div className={styles.intro} data-reveal>
            <h1 id='why-attend-title' className={styles.title}>
              Why attend the Dholera investor event?
            </h1>
            <p className={styles.description}>
              The Dholera investor event helps investors understand Dholera's
              development, explore investment potential to make informed
              decisions.
            </p>
          </div>
          <ul className={styles.topics}>
            {eventTopics.map((topic, index) => {
              const Icon = topicIcons[index]
              return (
                <li
                  key={topic}
                  data-reveal
                  style={{ '--reveal-delay': `${index * 70}ms` }}
                  className={styles.topic}
                >
                  <span className={styles.topicIcon}>
                    <Icon aria-hidden='true' />
                  </span>
                  <span>{topic}</span>
                </li>
              )
            })}
          </ul>
          <div className={styles.action} data-reveal>
            <TrackedCtaLink
              href="https://wa.me/919910994247?text=Hi%20I'm%20Registering%20for%20Event"
              target="_blank"
              rel="noopener"
              className={styles.cta}
              gtmCtaName='reserve_your_slot_today'
              gtmLocation='why_attend'
              gtmDestination='whatsapp'
            >
              Reserve Your Slot Today <FiArrowRight aria-hidden='true' />
            </TrackedCtaLink>
          </div>
        </div>
      </section>
      <SuccessfulEvents events={successfulEvents} />
      <section
        id='trendsetter'
        aria-labelledby='trendsetter-title'
        className={`content-section ${styles.trendsetter}`}
      >
        <div className={styles.trendsetterLayout}>
          <ol
            className={styles.foundations}
            aria-label='Our city-building foundations'
          >
            {foundations.map((foundation, index) => {
              const Icon = foundationIcons[index]
              return (
                <li
                  key={foundation}
                  data-reveal
                  className={styles.foundation}
                  style={{ '--reveal-delay': `${index * 80}ms` }}
                >
                  <span className={styles.foundationIcon}>
                    <Icon aria-hidden='true' />
                  </span>
                  <h3>{foundation}</h3>
                  <span className={styles.foundationRule} aria-hidden='true' />
                </li>
              )
            })}
          </ol>
          <div data-reveal='right' className={styles.trendsetterDetails}>
            <p className={styles.eyebrow}>Who We Are?</p>
            <h2 id='trendsetter-title' className={styles.trendsetterTitle}>
              A Trendsetter in{' '}
              <span className={styles.titleAccent}>Dholera</span>
            </h2>
            <p className={styles.trendsetterDescription}>
              We are a real-estate and development company focused on shaping
              livable, well-planned communities in Dholera. From early
              infrastructure to everyday living, we bring together development,
              people, and opportunity to build a future-ready city.
            </p>
          </div>
        </div>
      </section>

      <section
        id='services'
        aria-labelledby='services-title'
        className={`content-section ${styles.attend}`}
      >
        <div className={`${styles.attendLayout} ${styles.servicesLayout}`}>
          <div className={styles.intro} data-reveal>
            <h2 id='services-title' className={styles.title}>
              Helping You Invest in Dholera with Confidence
            </h2>
          </div>

          <ul className={styles.topics}>
            {services.map((service, index) => {
              const Icon = serviceIcons[index]
              return (
                <li
                  key={service}
                  data-reveal
                  className={styles.topic}
                  style={{ '--reveal-delay': `${index * 90}ms` }}
                >
                  <span className={styles.topicIcon}>
                    <Icon aria-hidden='true' />
                  </span>
                  <span>{service}</span>
                </li>
              )
            })}
          </ul>
          <div className={styles.action} data-reveal>
            <PopupFormButton
              className={styles.cta}
              gtmCtaName='reserve_your_session'
              gtmLocation='services'
            >
              Reserve Your Session <FiArrowRight aria-hidden='true' />
            </PopupFormButton>
          </div>
        </div>
      </section>
    </>
  )
}
