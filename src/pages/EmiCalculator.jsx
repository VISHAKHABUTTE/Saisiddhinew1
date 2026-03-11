import { useState } from "react";
import { Line } from "react-chartjs-2";
import {
Chart as ChartJS,
LineElement,
CategoryScale,
LinearScale,
PointElement
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

function EmiCalculator(){

const [amount,setAmount]=useState(100000);
const [rate,setRate]=useState(10);
const [years,setYears]=useState(5);

const r = rate/12/100;
const n = years*12;

const emi = (amount*r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1);

const data={
labels:["Loan","Interest","Total"],
datasets:[
{
label:"Loan Data",
data:[amount,emi*n-amount,emi*n]
}
]
};

return(

<div className="container py-5">

<h2 className="text-center mb-4">Loan EMI Calculator</h2>

<div className="row">

<div className="col-md-6">

<input className="form-control mb-3"
type="number"
placeholder="Loan Amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>

<input className="form-control mb-3"
type="number"
placeholder="Interest Rate"
value={rate}
onChange={(e)=>setRate(e.target.value)}
/>

<input className="form-control mb-3"
type="number"
placeholder="Years"
value={years}
onChange={(e)=>setYears(e.target.value)}
/>

<h4>Monthly EMI: ₹{emi.toFixed(0)}</h4>

</div>

<div className="col-md-6">

<Line data={data}/>

</div>

</div>

</div>

)

}

export default EmiCalculator