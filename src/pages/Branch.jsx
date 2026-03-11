function Branch(){

return(

<div>

{/* Banner */}

<section className="branch-banner d-flex align-items-center text-white">

<div className="container text-center">

<h1 className="fw-bold display-5">आमच्या शाखा</h1>
<p className="lead">आपल्या सेवेसाठी सदैव तत्पर</p>

</div>

</section>


<section className="branch-section py-5">

<div className="container">


{/* ===== Kurla Branch ===== */}

<h3 className="branch-title">कुर्ला शाखा</h3>

<div className="row g-4 mb-5">

{/* Address */}

<div className="col-md-4">

<div className="branch-card p-4 text-center h-100">

<div className="branch-icon">
<i className="fa-solid fa-building"></i>
</div>

<h5 className="mt-3">पत्ता</h5>

<p>

कासमभाई अँड सन्स, बी/4, पहिला मजला,<br/>
विमुक्त शांती निकेतन CHSL,<br/>
एस. जी. बर्वे मार्ग,<br/>
कुर्ला (ई), मुंबई - 400024

</p>

</div>

</div>


{/* Contact */}

<div className="col-md-4">

<div className="branch-card p-4 text-center h-100">

<div className="branch-icon">
<i className="fa-solid fa-phone"></i>
</div>

<h5 className="mt-3">संपर्क</h5>

<p className="fw-bold fs-5">+91 9881531831</p>

<a href="tel:+919881531831" className="btn btn-primary mt-2 w-100">

<i className="fa-solid fa-phone me-2"></i>Call Now

</a>

<a
href="https://maps.google.com/?q=Kasambhai Sons Kurla"
target="_blank"
className="btn btn-outline-primary mt-2 w-100"
>

<i className="fa-solid fa-location-arrow me-2"></i>Get Direction

</a>

</div>

</div>


{/* Timing */}

<div className="col-md-4">

<div className="branch-card p-4 text-center h-100">

<div className="branch-icon">
<i className="fa-solid fa-clock"></i>
</div>

<h5 className="mt-3">Branch Timing</h5>

<ul className="list-unstyled mt-3">

<li>Mon - Fri : 10AM - 6PM</li>
<li>Saturday : 10AM - 2PM</li>
<li className="text-danger fw-bold">Sunday : Closed</li>

</ul>

</div>

</div>

</div>


{/* Map */}

<div className="branch-map mb-5">

<iframe
title="Kurla Map"
src="https://maps.google.com/maps?q=Kurla Mumbai&t=&z=15&ie=UTF8&iwloc=&output=embed"
/>

</div>


{/* ===== Chembur Branch ===== */}

<h3 className="branch-title">चेंबूर शाखा</h3>

<div className="row g-4">

{/* Address */}

<div className="col-md-4">

<div className="branch-card p-4 text-center h-100">

<div className="branch-icon">
<i className="fa-solid fa-building"></i>
</div>

<h5 className="mt-3">पत्ता</h5>

<p>

B/12, दुसरा मजला,<br/>
कस्तुरबा नगर CHSL,<br/>
ठक्कर बाप्पा कॉलनी,<br/>
CST रोड, चेंबूर,<br/>
मुंबई - 400071

</p>

</div>

</div>


{/* Contact */}

<div className="col-md-4">

<div className="branch-card p-4 text-center h-100">

<div className="branch-icon">
<i className="fa-solid fa-phone"></i>
</div>

<h5 className="mt-3">संपर्क</h5>

<p className="fw-bold fs-5">+91 9766079817</p>

<a href="tel:+919766079817" className="btn btn-primary mt-2 w-100">

<i className="fa-solid fa-phone me-2"></i>Call Now

</a>

<a
href="https://maps.google.com/?q=Chembur Mumbai"
target="_blank"
className="btn btn-outline-primary mt-2 w-100"
>

<i className="fa-solid fa-location-arrow me-2"></i>Get Direction

</a>

</div>

</div>


{/* Map */}

<div className="col-md-4">

<div className="branch-map">

<iframe
title="Chembur Map"
src="https://maps.google.com/maps?q=Chembur%20Mumbai&t=&z=15&ie=UTF8&iwloc=&output=embed"
/>

</div>

</div>

</div>

</div>

</section>

</div>

)

}

export default Branch