import React from 'react'
import {PieChart, Pie, Cell, ResponsiveContainer, Tooltip} from 'recharts'

function Chart({total, completedTask}) {
    const data = [
        {name:"completed", value:completedTask},
        {name:"pending", value:total - completedTask}
    ]

    const colors = [
        "#16a34a", // completed
        "#d1d5db"  // pending
      ];
  return (
    <div style={{width:"100%", height:170}}>
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie data={data} cx="50%" cy="50%" 
                    innerRadius="60%"
                    outerRadius="80%"
                    stroke='none'
                    cornerRadius={30}
                    startAngle={90}
                    endAngle={-270}
                >
                <Tooltip />
                {
                    data.map((curr, i ) => {
                       return  <Cell key = {i} fill={colors[i]} />
                    })
                }
                </Pie>

            </PieChart>
        </ResponsiveContainer>
    </div>
  )
}

export default Chart
