import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Directors.css";

function Directors() {
  const directors = [
    { name: "मा. आर.आर.उंटवाल", position: "चेअरमन", img: "/image/team1.jpg" },
    { name: "मा. श्री.सर्जेराव बाबासो तांबवेकर", position: "व्हा. चेअरमन", img: "/image/team2.jpg" },
    { name: "मा. श्री. धनपाल बाबुराव चौगुले", position: "संचालक", img: "/image/team3.jpg" },
    { name: "मा. श्री.हाजी अजिज आ.मुजावर", position: "संचालक", img: "/image/team4.jpg" },
    { name: "मा. श्री. विठ्ठल गोविंद तळवलकर", position: "संचालक", img: "/image/team5.jpg" },
    { name: "मा. श्री. राजेंद्र अच्युतराव मळणगांवकर", position: "संचालक", img: "/image/team1.jpg" },
    { name: "मा. श्री. रामप्रसाद सुभाषचंद्र झंवर", position: "संचालक", img: "/image/team5.jpg" },
    { name: "मा. श्री. दिपकराव वसंत साठे", position: "संचालक", img: "/image/team1.jpg" },
  ];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold">संचालक मंडळ</h2>

        {/* Horizontal scroll for mobile */}
        <div className="directors-scroll d-md-none">
          {directors.map((d, i) => (
            <div
              className="director-card text-center p-3 shadow-sm rounded-4"
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <img src={d.img} alt={d.name} className="director-img rounded-circle mb-3" />
              <h5>{d.name}</h5>
              <p className="text-muted">{d.position}</p>
            </div>
          ))}
        </div>

        {/* Desktop grid */}
        <div className="row g-4 d-none d-md-flex">
          {directors.map((d, i) => (
            <div
              className="col-md-4 col-lg-3"
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="director-card text-center p-3 shadow-sm rounded-4">
                <img src={d.img} alt={d.name} className="director-img rounded-circle mb-3" />
                <h5>{d.name}</h5>
                <p className="text-muted">{d.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Directors;