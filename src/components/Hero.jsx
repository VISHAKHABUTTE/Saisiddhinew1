function Hero(){

return(

<div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">

<div className="carousel-inner">

{/* Slide 1 */}

<div className="carousel-item active hero-slide hero1">

<div className="carousel-caption">

<h2 className="fw-bold">
श्री गणेश नागरी सहकारी पतसंस्था
</h2>

<p>विश्वास, सुरक्षितता आणि उत्तम आर्थिक सेवा</p>

</div>

</div>


{/* Slide 2 */}

<div className="carousel-item hero-slide hero2">

<div className="carousel-caption">

<h2 className="fw-bold">
आधुनिक लॉकर सुविधा 
</h2>

</div>

</div>


{/* Slide 3 */}

<div className="carousel-item hero-slide hero3">

<div className="carousel-caption">

<h2 className="fw-bold">
जेष्ठ नागरिकांसाठी आकर्षक ठेव व्याजदर १० टक्के   व  इतरांसाठी  ८ टक्के व्याजदर  योजना 
</h2>

</div>

</div>

</div>


<button
className="carousel-control-prev"
type="button"
data-bs-target="#heroCarousel"
data-bs-slide="prev"
>
<span className="carousel-control-prev-icon"></span>
</button>


<button
className="carousel-control-next"
type="button"
data-bs-target="#heroCarousel"
data-bs-slide="next"
>
<span className="carousel-control-next-icon"></span>
</button>

</div>

)

}

export default Hero