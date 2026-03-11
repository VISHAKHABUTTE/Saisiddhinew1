import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Counter({ end }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 50);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 50);

    return () => clearInterval(timer);
  }, [end]);

  return <span>{count}</span>;
}

function Stats() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const statsData = [
    { count: 3000, label: "सदस्य", suffix: "+" },
    { count: 100, label: "ठेव", prefix: "₹ ", suffix: " Cr" },
    { count: 3000, label: "कर्ज ग्राहक", suffix: "+" },
    { count: 15, label: "वर्ष अनुभव", suffix: "+" },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="row g-4 text-center">
          {statsData.map((stat, index) => (
            <div
              className="col-md-3"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="stat-card p-4 rounded shadow-sm bg-white">
                <h2 className="text-primary display-5 fw-bold">
                  {stat.prefix || ""} 
                  <Counter end={stat.count} /> 
                  {stat.suffix || ""}
                </h2>
                <p className="mt-2 fs-6">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;