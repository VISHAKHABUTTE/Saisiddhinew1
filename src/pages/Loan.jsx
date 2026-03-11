import { useState,useEffect } from "react";
import { Pie } from "react-chartjs-2";
import AOS from "aos";
import "aos/dist/aos.css";
import {
Chart as ChartJS,
ArcElement,
Tooltip,
Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Loan(){
useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // 1s animation, triggers once
  }, []);
const [amount,setAmount] = useState("");
const [rate,setRate] = useState("");
const [months,setMonths] = useState("");

const [emi,setEmi] = useState(0);
const [interest,setInterest] = useState(0);
const [total,setTotal] = useState(0);

const calculateEMI = () => {

if(!amount || !rate || !months) return;

let P = parseFloat(amount);
let r = parseFloat(rate)/12/100;
let n = parseFloat(months);

let EMI = (P*r*(1+r)**n)/((1+r)**n-1);

let totalPayment = EMI*n;
let totalInterest = totalPayment-P;

setEmi(EMI.toFixed(0));
setInterest(totalInterest.toFixed(0));
setTotal(totalPayment.toFixed(0));
}

const chartData = {
labels:["Principal","Interest"],
datasets:[
{
data:[amount || 0, interest || 0],
backgroundColor:["#0d6efd","#ffc107"]
}
]
}

return(

<div>
{/* Banner Section */}
<section
  className="banner-section text-center text-white d-flex align-items-center justify-content-center"
  style={{
    backgroundImage: "url('/image/Loan.jpg')", // note /images/
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "300px",
    width: "100%",
  }}
>
  <h1 className="display-4 fw-bold banner-title">आपले कर्ज योजना</h1>
</section>
{/* Loan Cards */}

<section className="loan-section container py-5">

<h2 className="text-center mb-5">कर्ज योजना</h2>

<div className="row g-4">

<div className="col-md-4" data-aos="fade-up">
<div className="loan-card text-center p-4">
<i className="fa-solid fa-user loan-icon"></i>
<h5>वैयक्तिक कर्ज</h5>
<p>व्याजदर</p>
<span>15%</span>
</div>
</div>

<div className="col-md-4" data-aos="fade-up" data-aos-delay="100">
<div className="loan-card text-center p-4">
<i className="fa-solid fa-briefcase loan-icon"></i>
<h5>व्यवसाय कर्ज</h5>
<p>व्याजदर</p>
<span>15%</span>
</div>
</div>

<div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
<div className="loan-card text-center p-4">
<i className="fa-solid fa-bolt loan-icon"></i>
<h5>तातडीचे कर्ज</h5>
<p>व्याजदर</p>
<span>15%</span>
</div>
</div>

<div className="col-md-4" data-aos="fade-up" data-aos-delay="300">
<div className="loan-card text-center p-4">
<i className="fa-solid fa-coins loan-icon"></i>
<h5>सोने तारण कर्ज</h5>
<p>व्याजदर</p>
<span>12%</span>
</div>
</div>

<div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
<div className="loan-card text-center p-4">
<i className="fa-solid fa-car loan-icon"></i>
<h5>वाहन कर्ज</h5>
<p>व्याजदर</p>
<span>15%</span>
</div>
</div>

<div className="col-md-4" data-aos="fade-up" data-aos-delay="500">
<div className="loan-card text-center p-4">
<i className="fa-solid fa-house loan-icon"></i>
<h5>गृह कर्ज</h5>
<p>व्याजदर</p>
<span>15%</span>
</div>
</div>

</div>

</section>

{/* EMI Calculator */}

<section className="emi-section py-5 bg-light" data-aos="fade-up">

<div className="container">

<h2 className="text-center mb-5">EMI Calculator</h2>

<div className="row">

<div className="col-md-6">

<label>Loan Amount (₹)</label>

<input
type="number"
className="form-control mb-3"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>

<label>Select Loan Scheme</label>

<select
className="form-select mb-3"
value={rate}
onChange={(e)=>setRate(e.target.value)}
>

<option value="">Choose Scheme</option>
<option value="15">Personal Loan (15%)</option>
<option value="15">Business Loan (15%)</option>
<option value="15">Emergency Loan (15%)</option>
<option value="12">Gold Loan (12%)</option>
<option value="15">Vehicle Loan (15%)</option>
<option value="15">Home Loan (15%)</option>

</select>

<label>Loan Tenure (Months)</label>

<input
type="number"
className="form-control mb-3"
value={months}
onChange={(e)=>setMonths(e.target.value)}
/>

<button
className="btn btn-primary w-100"
onClick={calculateEMI}
>

Calculate EMI

</button>

<div className="mt-4">

<p>Monthly EMI : <strong>₹ {emi}</strong></p>
<p>Total Interest : <strong>₹ {interest}</strong></p>
<p>Total Payment : <strong>₹ {total}</strong></p>

</div>

</div>

<div className="col-md-6">

<Pie data={chartData} />

</div>

</div>

</div>

</section>

</div>

)

}

export default Loan