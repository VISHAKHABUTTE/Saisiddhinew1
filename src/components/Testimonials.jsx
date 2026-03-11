import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "./Testimonials.css"; // Custom styles

function Testimonials() {
  const testimonials = [
    { name: "राम पाटील", text: "खूप चांगली सेवा आणि विश्वासार्ह संस्था." },
    { name: "सुनील शिंदे", text: "कर्ज प्रक्रिया खूप जलद झाली." },
    { name: "अमोल देशमुख", text: "सभासदांसाठी उत्कृष्ट योजना." },
  ];

  return (
    <section className="py-5 testimonial-section bg-light">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold">ग्राहक प्रतिक्रिया</h2>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 3500 }}
          pagination={{ clickable: true }}
          loop={true}
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="testimonial-card text-center p-4">
                {/* Optional Icon instead of photo */}
                <div className="testimonial-icon mb-3">
                  <i className="bi bi-person-circle fs-1 text-primary"></i>
                </div>

                <p className="testimonial-text mt-3">
                  "{t.text}"
                </p>

                <div className="stars mb-2">
                  {[...Array(5)].map((_, idx) => (
                    <i key={idx} className="bi bi-star-fill text-warning"></i>
                  ))}
                </div>

                <h6 className="mt-2 fw-semibold">{t.name}</h6>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Testimonials;