import { useState } from "react";

function Gallery(){

const images=[
"/image/G1.jpeg",
"/image/G2.jpeg",
"/image/G3.jpeg",
"/image/G4.jpeg",
"/image/G5.jpeg",
"/image/G6.jpeg",
"/image/G7.jpeg",
"/image/G8.jpeg",
"/image/G9.jpeg"
]

const [selectedImg,setSelectedImg] = useState(null)

return(

<section className="py-5 bg-light">

<div className="container">

<h2 className="text-center mb-5 fw-bold">Gallery</h2>

<div className="row g-4">

{images.map((img,i)=>(

<div className="col-md-4 col-lg-3" key={i}>

<div className="gallery-card" onClick={()=>setSelectedImg(img)}>

<img src={img} alt="gallery"/>

</div>

</div>

))}

</div>

</div>

{/* Lightbox */}

{selectedImg && (

<div className="lightbox" onClick={()=>setSelectedImg(null)}>

<img src={selectedImg} className="lightbox-img"/>

</div>

)}

</section>

)

}

export default Gallery