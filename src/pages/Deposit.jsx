function Deposit(){

return(

<div>

{/* Banner */}

<section className="deposit-banner d-flex align-items-center text-white">

<div className="container text-center">

<h1 className="fw-bold display-5">
<i className="fa-solid fa-piggy-bank me-2"></i>
ठेव योजना
</h1>

<p className="lead">
आमच्या विविध ठेव योजनांचा लाभ घ्या
</p>

</div>

</section>


{/* Deposit Section */}

<div className="container my-5">

<h2 className="text-center fw-bold mb-4 section-title">
<i className="fa-solid fa-piggy-bank me-2"></i>
ठेव योजना
</h2>


<div className="accordion custom-accordion" id="depositAccordion">

{/* ================= Term Deposit ================= */}

<div className="accordion-item">

<h2 className="accordion-header">

<button
className="accordion-button"
type="button"
data-bs-toggle="collapse"
data-bs-target="#termDeposit"
>

<i className="fa-solid fa-coins me-2"></i>
मुदत ठेव योजना

</button>

</h2>

<div
id="termDeposit"
className="accordion-collapse collapse show"
data-bs-parent="#depositAccordion"
>

<div className="accordion-body row align-items-center">

<div className="col-md-4 text-center">
<img
src="/image/term.jpg"
className="img-fluid scheme-img"
alt="Term Deposit"
/>
</div>

<div className="col-md-8">

<table className="table table-hover table-striped text-center">

<thead>

<tr>
<th>कालावधी</th>
<th>व्याज दर</th>
</tr>

</thead>

<tbody>

<tr><td>15 to 45 days</td><td>5.00%</td></tr>
<tr><td>46 to 90 days</td><td>6.00%</td></tr>
<tr><td>91 to 180 days</td><td>7.00%</td></tr>
<tr><td>181 to 364 days</td><td>8.00%</td></tr>
<tr><td>1 Year to 14 Months</td><td>9.00%</td></tr>

</tbody>

</table>

</div>

</div>

</div>

</div>


{/* ================= Lakhpati Scheme ================= */}

<div className="accordion-item">

<h2 className="accordion-header">

<button
className="accordion-button collapsed"
type="button"
data-bs-toggle="collapse"
data-bs-target="#lakhpatiScheme"
>

<i className="fa-solid fa-sack-dollar me-2"></i>
लखपती ठेव योजना

</button>

</h2>

<div
id="lakhpatiScheme"
className="accordion-collapse collapse"
data-bs-parent="#depositAccordion"
>

<div className="accordion-body row align-items-center">

<div className="col-md-4 text-center">

<img
src="/image/lakhpati.jpg"
className="img-fluid scheme-img"
alt="Lakhpati Scheme"
/>

</div>

<div className="col-md-8">

<table className="table table-striped text-center">

<thead>

<tr>
<th>मासिक ठेव</th>
<th>परिपक्व रक्कम</th>
<th>कालावधी</th>
</tr>

</thead>

<tbody>

<tr><td>₹500</td><td>₹25,543</td><td>43 months</td></tr>
<tr><td>₹1,000</td><td>₹51,087</td><td>43 months</td></tr>
<tr><td>₹1,500</td><td>₹76,631</td><td>43 months</td></tr>
<tr><td>₹2,000</td><td>₹1,02,175</td><td>43 months</td></tr>

</tbody>

</table>

</div>

</div>

</div>

</div>


{/* ================= Bal Utkarsh Scheme ================= */}

<div className="accordion-item">

<h2 className="accordion-header">

<button
className="accordion-button collapsed"
type="button"
data-bs-toggle="collapse"
data-bs-target="#balUtkarsh"
>

<i className="fa-solid fa-child me-2"></i>
बाल उत्कर्ष ठेव योजना

</button>

</h2>

<div
id="balUtkarsh"
className="accordion-collapse collapse"
data-bs-parent="#depositAccordion"
>

<div className="accordion-body row align-items-center">

<div className="col-md-4 text-center">

<img
src="/image/bal.jpg"
className="img-fluid scheme-img"
alt="Bal Utkarsh"
/>

</div>

<div className="col-md-8">

<table className="table table-striped text-center">

<thead>

<tr>
<th>ठेव रक्कम</th>
<th>10 Years</th>
<th>15 Years</th>
<th>20 Years</th>
<th>25 Years</th>
</tr>

</thead>

<tbody>

<tr><td>₹10000</td><td>24782</td><td>39013</td><td>61416</td><td>96684</td></tr>
<tr><td>₹20000</td><td>49564</td><td>78026</td><td>122832</td><td>193368</td></tr>
<tr><td>₹30000</td><td>74346</td><td>117039</td><td>184248</td><td>290052</td></tr>
<tr><td>₹40000</td><td>99128</td><td>156052</td><td>245664</td><td>386736</td></tr>
<tr><td>₹50000</td><td>123910</td><td>195065</td><td>307080</td><td>483420</td></tr>
<tr><td>₹100000</td><td>247820</td><td>390130</td><td>614160</td><td>966840</td></tr>

</tbody>

</table>

</div>

</div>

</div>

</div>


{/* ================= Recurring Deposit ================= */}

<div className="accordion-item">

<h2 className="accordion-header">

<button
className="accordion-button collapsed"
type="button"
data-bs-toggle="collapse"
data-bs-target="#recurringDeposit"
>

<i className="fa-solid fa-chart-line me-2"></i>
पुनरावृत्ती ठेव योजना

</button>

</h2>

<div
id="recurringDeposit"
className="accordion-collapse collapse"
data-bs-parent="#depositAccordion"
>

<div className="accordion-body row align-items-center">

<div className="col-md-4 text-center">

<img
src="/image/recurring.jpg"
className="img-fluid scheme-img"
alt="Recurring Deposit"
/>

</div>

<div className="col-md-8">

<table className="table table-hover table-striped text-center">

<thead>

<tr>
<th>ठेव रक्कम</th>
<th>1 Year</th>
<th>2 Year</th>
<th>3 Year</th>
<th>4 Year</th>
</tr>

</thead>

<tbody>

<tr>
<td>₹500</td>
<td>6276</td>
<td>13151</td>
<td>20704</td>
<td>21064</td>
</tr>

<tr>
<td>₹1000</td>
<td>12552</td>
<td>26303</td>
<td>41408</td>
<td>58128</td>
</tr>

</tbody>

</table>

</div>

</div>

</div>

</div>

</div>

</div>

</div>

)

}

export default Deposit