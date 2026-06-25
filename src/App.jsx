import { Chart as ChartJS , defaults} from 'chart.js/auto'
import { Radar,Line,Bar,Doughnut,Pie } from 'react-chartjs-2'

import './App.css'
import financeData from './data/financeData.json'
import activitiesData from './data/activitiesData.json'
import businessStreams from './data/businessStreams.json'

function App() {
  return (
    <div className="App">
      <div className="card">
        <Line
        data={{
          labels: financeData.map((ok) => ok.id),
          datasets: [{
            label: 'earnings',
            data: financeData.map((ok) => ok.income)
          },
          {
            label: 'outflow',
            data: financeData.map((ok) => ok.outflow)
          }
        ]
        }}
         />
      </div>
      <div className="card">
     <Bar
     data={{
      labels:businessStreams.map((ok) => ok.label),
      datasets: [{
        label: 'Business Streams',
        data: businessStreams.map((ok) => ok.value),
        backgroundColor:[
          "rgb(0, 214, 11)",
          "rgb(212, 0, 255)",
          "rgb(0, 46, 197)",
        ]
      }
    ]
     }}
     />

      </div>
      <div className="card">
        <Doughnut
        data={{
          labels: businessStreams.map((ok) => ok.label),
          datasets: [{
            label: 'Business Streams',
            data: businessStreams.map((ok) => ok.value),
            
          }]
        }}
        />
      </div>
      <div className="card">
        <Pie
        data={{
          labels: businessStreams.map((ok) => ok.label),
          datasets: [{
            label: 'Business Streams',
            data: businessStreams.map((ok) => ok.value),
            
          }]
        }}
        />
      </div>
      <div className="card radarCard">
        <Radar
        data={{
          labels:activitiesData.map((ok)=>ok.label),
          datasets:[{
            label:'team a', 
            data:[33,56,23,96,13,56],
        
        },
        {
          label:'team b',
          data:[25,36,13,,67,28,63]
        }
      ]}}
        
        />
      </div>

    </div>
  )
}

export default App