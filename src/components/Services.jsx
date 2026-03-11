import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Services.css";

function Services() {
  const services = [
    { icon: "bi-bank", title: "ठेव योजना", desc: "उच्च व्याजदर व सुरक्षित गुंतवणूक" },
    { icon: "bi-cash-coin", title: "कर्ज योजना", desc: "जलद कर्ज मंजुरी आणि कमी व्याज" },
    { icon: "bi-phone", title: "SMS बँकिंग", desc: "मोबाइलवर खाते माहिती" },
    { icon: "bi-credit-card", title: "ATM सेवा", desc: "24x7 ATM सुविधा" },
    { icon: "bi-people", title: "सभासद सेवा", desc: "सभासदांसाठी विशेष योजना" },
    { icon: "bi-graph-up", title: "गुंतवणूक योजना", desc: "भविष्यासाठी सुरक्षित योजना" },
    { icon: "bi-lock", title: "लॉकर  सुविधा", desc: "आपल्या मौल्यवान वस्तूंच्या सुरक्षतेसाठी" },
    { icon: "bi-currency-exchange", title: "आरटीजीएस / आयएमपीएस", desc: "ऑनलाईन बँकिंग सुविधा" },
  ];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold">आमच्या सेवा</h2>
        
        {/* Horizontal Scroll Container */}
        <div className="services-scroll d-md-none">
          {services.map((s, i) => (
            <div
              className="service-card text-center p-4 shadow-sm rounded-4"
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <div className="service-icon mb-3">
                <i className={`bi ${s.icon} fs-2 text-primary`}></i>
              </div>
              <h5 className="mt-2 fw-bold">{s.title}</h5>
              <p className="text-muted">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Desktop Grid */}
        <div className="row g-4 d-none d-md-flex">
          {services.map((s, i) => (
            <div className="col-md-6 col-lg-3" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="service-card text-center p-4 shadow-sm rounded-4">
                <div className="service-icon mb-3">
                  <i className={`bi ${s.icon} fs-2 text-primary`}></i>
                </div>
                <h5 className="mt-2 fw-bold">{s.title}</h5>
                <p className="text-muted">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;