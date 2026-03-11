function Contact() {

return (

<div>

{/* Banner */}

<section className="contact-banner d-flex align-items-center text-white">

<div className="container text-center">

<h1 className="fw-bold display-5">Contact Us</h1>
<p className="lead">आपल्या सेवेसाठी आम्ही सदैव तयार</p>

</div>

</section>


<div className="container py-5">

<div className="row g-4">

{/* Contact Info */}

<div className="col-md-4">

<div className="contact-card p-4 h-100">

<h4 className="mb-4">संपर्क माहिती</h4>

<ul className="list-unstyled contact-list">

<li>
<i className="bi bi-geo-alt-fill"></i>
<span>गांधी चौक, महाजन रोड, आष्टा</span>
</li>

<li>
<i className="bi bi-phone-fill"></i>
<span>9834358440</span>
</li>

<li>
<i className="bi bi-envelope-fill"></i>
<span>ganeshasha.1975@rediffmail.com</span>
</li>

</ul>

</div>

</div>


{/* Contact Form */}

<div className="col-md-4">

<div className="contact-card p-4 h-100">

<h4 className="mb-4">Send Message</h4>

<form>

<input
type="text"
placeholder="Your Name"
className="form-control mb-3"
/>

<input
type="email"
placeholder="Your Email"
className="form-control mb-3"
/>

<textarea
placeholder="Your Message"
className="form-control mb-3"
rows="4"
/>

<button className="btn btn-primary w-100">
Send Message
</button>

</form>

</div>

</div>


{/* Map */}

<div className="col-md-4">

<div className="contact-card p-3 h-100">

<h4 className="mb-3">Location</h4>

<iframe
title="map"
className="w-100"
height="250"
src="https://www.google.com/maps?q=Ashta&output=embed"
/>

</div>

</div>

</div>

</div>

</div>

)

}

export default Contact;