import { Line } from "react-chartjs-2";

function EmiChart(){

const data={
labels:["Jan","Feb","Mar","Apr","May"],
datasets:[
{
label:"Loan EMI",
data:[5000,5000,5000,5000,5000],
borderColor:"blue",
}
]
}

return(

<div className="container py-5">

<h2 className="text-center mb-5">EMI Graph</h2>

<Line data={data}/>

</div>

)

}

export default EmiChart