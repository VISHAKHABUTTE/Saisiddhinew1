import { useEffect } from "react";
import AOS from "aos";
import { useNavigate } from "react-router-dom";
import "aos/dist/aos.css";
import "./History.css";

function BankHistory() {
  const historyData = [
    { year: "1990", text: "बँकाची स्थापना करण्यात आली. पहिल्या शाखेने ग्राहक सेवा सुरू केली आणि स्थानिक समुदायासाठी वित्तीय स्थिरता प्रदान केली.", id: "foundation" },
    { year: "1995", text: "बँकेने आपले पहिले शाखा नेटवर्क विस्तारित केले. ग्रामीण आणि शहरी भागात सेवा उपलब्ध करून देण्यावर भर दिला.", id: "branch-network" },
    { year: "2000", text: "ऑनलाईन बँकिंग सेवा सुरू केली, ज्यामुळे ग्राहकांना घरबसल्या खात्यांचे व्यवहार करता येऊ लागले.", id: "online-banking" },
    { year: "2010", text: "ATM नेटवर्क विस्तारित केले गेले आणि 24x7 सेवा उपलब्ध झाली, ज्यामुळे बँकेची सुविधा अधिक सुलभ झाली.", id: "atm-network" },
    { year: "2020", text: "मोबाइल बँकिंग अ‍ॅप लाँच केले, जे आधुनिक डिजिटल सुविधांसह ग्राहकांना स्मार्ट बँकिंग अनुभव प्रदान करते.", id: "mobile-app" }
  ];

  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleReadMore = (id) => {
    // Navigate to About Us page and scroll to the section with the given id
    navigate(`/about`);
  };

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-4 fw-bold">बँकेचा इतिहास</h2>
        <div className="table-responsive" data-aos="fade-up">
          <table className="table table-striped table-hover history-table">
            <thead className="table-primary">
              <tr>
                <th scope="col">वर्ष</th>
                <th scope="col">इव्हेंट / माहिती</th>
                <th scope="col">अधिक वाचा</th>
              </tr>
            </thead>
            <tbody>
              {historyData.map((h, i) => (
                <tr key={i}>
                  <td className="fw-semibold">{h.year}</td>
                  <td>{h.text}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => handleReadMore(h.id)}
                    >
                      अधिक वाचा
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default BankHistory;