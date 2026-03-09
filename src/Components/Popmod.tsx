
import { PolarArea } from "react-chartjs-2";

import { Chart as ChartJS, ArcElement, Legend, RadialLinearScale, Tooltip } from "chart.js";
ChartJS.register(RadialLinearScale, ArcElement,Tooltip, Legend);

    const data={
        labels: ['Delta', 'Beta', 'Alpha'],
        datasets:[
            {
                label:"Models",
                data:[50,40,45],
                backgroundColor:[ 
                    "rgba(255, 99, 71, 0.5)",
                    "rgba(127, 178, 71, 0.5)", 
                    "rgba(127, 178, 210, 0.5)"
                ], 
                borderWidth:1
            }
        ]
    }
    const options={
        aspectRatio:2,
        responsive:true,
        maintainAspectRatio: true,
        scales:{
            r:{
                pointLabels:{
                    display:true,
                    centerPointLabels:true,
                    font:{size:10}
                }
            }
        },
    plugins: {
        legend: {
            position: 'left',}
        }
       
    }
  function PopMod(){
    return(
        <div className="w-100 mx-auto ">
            <PolarArea data={data} options={options} />
            </div> 

    )
  }
   
export default PopMod;
