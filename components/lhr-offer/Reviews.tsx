import styles from "./lhr-offer.module.css";
import { Eyebrow, GOLD, GoldEm, SERIF, SectionHeading } from "./ui";

const sideReviews = [
  {
    initials: "JH",
    name: "jahid husain",
    when: "Google review · 4 months ago",
    text: "Got laser beard shaping at carewell clinic came from bhiwandi.the results have been amazing the beard shape looks very clean and natural the hair growth has reduced a lot after the sessions very happy with the treatment and service.highly recommend",
  },
  {
    initials: "DS",
    name: "Disha Sheregar",
    when: "Google review · 5 months ago",
    text: "He were very patient, listened carefully to my concerns, and explained everything in a clear and simple way. The treatment they suggested has been effective . I would definitely recommend them to anyone looking for reliable skin care advice and treatment",
  },
];

function Avatar({ initials, size, fontSize }: { initials: string; size: number; fontSize: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        background: "#EADBB5",
        color: "#5E4A12",
        fontWeight: 700,
        fontSize,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {initials}
    </span>
  );
}

function RatingRow({ starSize, gSize }: { starSize?: number; gSize: number }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ color: GOLD, fontSize: starSize, letterSpacing: 3 }} aria-label="5 stars">
        ★★★★★
      </span>
      <span style={{ fontWeight: 700, fontSize: gSize, color: "#4285F4" }} aria-label="Google review">
        G
      </span>
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" style={{ background: "linear-gradient(#FFFFFF 0%,#FBF6EA 100%)" }}>
      <div className={styles.container} style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Eyebrow>Patient reviews</Eyebrow>
          <SectionHeading size="clamp(38px,4.6vw,62px)" lineHeight={1.05}>
            Real reviews from
            <br />
            <GoldEm>Carewell patients.</GoldEm>
          </SectionHeading>
        </div>
        <div className={styles.reviewsGrid}>
          <div className={styles.reviewFeatured}>
            <RatingRow starSize={18} gSize={18} />
            <div aria-hidden="true" style={{ fontFamily: SERIF, fontSize: 64, lineHeight: 0.5, color: GOLD, height: 24 }}>
              “
            </div>
            <p className={styles.reviewFeaturedText}>
              My experience with this clinic has been very good. I had taken a full body laser hair reduction package, from which I
              got very good results in just 3-4 sessions and the staff doctors are also very good. I got proper satisfaction after
              getting this treatment done.
            </p>
            <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 12, paddingTop: 12 }}>
              <Avatar initials="TH" size={40} fontSize={14} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Tusharika Handaa</div>
                <div style={{ fontSize: 13, color: "#6B665C" }}>Google review · 6 months ago</div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {sideReviews.map((review) => (
              <div key={review.name} className={styles.reviewCard}>
                <RatingRow gSize={16} />
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#3A3732" }}>{review.text}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Avatar initials={review.initials} size={36} fontSize={13} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{review.name}</div>
                    <div style={{ fontSize: 12, color: "#6B665C" }}>{review.when}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
