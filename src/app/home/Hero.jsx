import Image from "next/image";
import { Fragment } from "react";
import heroimg from "@/assets/bgImg.webp";
import mobileHeroimg from "@/assets/bgImg-mobile.webp";
import smallMobileHeroimg from "@/assets/bgImg-mobile-640.webp";
import HeroRegistrationForm from "@/app/components/HeroRegistrationForm";
import EventCountdown from "@/app/components/EventCountdown.jsx";
import { EVENT_VENUE, getEventSchedule } from "@/app/components/eventCountdown.mjs";
import { FaCalendarDays, FaClock, FaLocationDot } from "react-icons/fa6";
import styles from "./Hero.module.css";

const { dates, timings } = getEventSchedule();
const [eventDay, eventMonth, eventYear] = dates.length === 1 ? dates[0].label.split(" ") : [];

function HeroEventSchedule() {
  return (
    <>
      <div className={styles.countdown}>
        <EventCountdown />
      </div>

      <div className={styles.schedule} role="group" aria-label="Event details">
        <div className={`${styles.detail} ${styles.date}`}>
          <span className={styles.icon}><FaCalendarDays aria-hidden="true" /></span>
          <dl className={styles.detailText}>
            <dt className="sr-only">Date</dt>
            <dd className={styles.value}>
              {eventYear ? (
                <time dateTime={dates[0].date}>
                  <span className="lg:sr-only">{eventDay} {eventMonth.slice(0, 3)} {eventYear}</span>
                  <span className={styles.ticketDate} aria-hidden="true">
                    <span className={styles.day}>{eventDay.padStart(2, "0")}</span>
                    <span>{eventMonth.slice(0, 3)}<br />{eventYear}</span>
                  </span>
                </time>
              ) : dates.map(({ date, label }, index) => (
                <Fragment key={date}>
                  {index > 0 && (index === dates.length - 1 ? " & " : ", ")}
                  <time dateTime={date}>{label}</time>
                </Fragment>
              ))}
            </dd>
          </dl>
        </div>
        <div className={styles.detail}>
          <span className={styles.icon}><FaClock aria-hidden="true" /></span>
          <dl className={styles.detailText}>
            <dt className={`sr-only lg:not-sr-only ${styles.detailLabel}`}>Time</dt>
            {timings.map(({ date, label, range }) => (
              <dd key={`${date ?? ""}-${range}`} className={styles.value}>
                {label && <><time dateTime={date}>{label}</time>{": "}</>}
                {range.replace(/:00(?= [AP]M)/g, "")} IST
              </dd>
            ))}
          </dl>
        </div>
        <div className={`${styles.detail} ${styles.venue}`}>
          <span className={styles.icon}><FaLocationDot aria-hidden="true" /></span>
          <dl className={styles.detailText}>
            <dt className={`sr-only lg:not-sr-only ${styles.detailLabel}`}>Venue</dt>
            <dd className={styles.value}>{EVENT_VENUE}</dd>
          </dl>
        </div>
      </div>
    </>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate min-h-screen w-full overflow-hidden bg-ink text-[var(--color-base)]">
      <div className="absolute inset-0">
        <picture>
          {/* One small portrait request on mobile; no competing desktop preload. */}
          <source
            media="(max-width: 47.999rem)"
            srcSet={`${smallMobileHeroimg.src} ${smallMobileHeroimg.width}w, ${mobileHeroimg.src} ${mobileHeroimg.width}w`}
            sizes="115vw"
          />
          <Image
            src={heroimg}
            alt=""
            fill
            className="object-cover contrast-110 max-md:origin-[50%_80%] max-md:scale-115 lg:object-bottom"
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
          />
        </picture>
      </div>

      <div className="absolute inset-0 bg-ink/55 md:bg-ink/65" />

      <div className="hero-layout relative z-10 mx-auto grid min-h-screen w-full max-w-[108rem] grid-cols-1 items-center px-[clamp(1rem,5.5vw,6rem)] pt-[calc(var(--header-height)+clamp(1rem,3vw,3rem))] pb-[clamp(4rem,3rem+4vw,8rem)]">
        <div className={`min-w-0 ${styles.content}`}>
          <h1 className={styles.title}>
            <span className={styles.titleLine}>Dholera's biggest</span>{" "}
            <span className={styles.titleLine}>investor meetup in <span className="text-accent">Noida</span></span>
          </h1>
          <p className={styles.subtitle}>
            Understand Dholera Before You Invest
          </p>

          <HeroEventSchedule />
        </div>
        <HeroRegistrationForm />
      </div>
    </section>
  );
}
