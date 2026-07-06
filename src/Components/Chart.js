import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

function Chart({ total, completedTask }) {
  const pending = total - completedTask;

  const data = [
    {
      name: "Completed",
      value: completedTask,
    },
    {
      name: "Pending",
      value: pending,
    },
  ];

  const COLORS = [
    "#16A34A", // Green
    "#E5E7EB", // Light Gray
  ];

  const percentage =
    total === 0 ? 0 : Math.round((completedTask / total) * 100);

  return (
    <div
      style={{
        width: 140,
        height: 140,
        position: "relative",
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip
            formatter={(value, name) => [value, name]}
            contentStyle={{
              borderRadius: 10,
              border: "1px solid #E5E7EB",
              fontSize: 14,
            }}
          />

          <Pie
            data={data}
            dataKey="value"
            innerRadius={46}
            outerRadius={60}
            paddingAngle={4}
            startAngle={90}
            endAngle={-270}
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Center Label */}

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: 26,
            fontWeight: 700,
            color: "#111827",
          }}
        >
          {percentage}%
        </h2>

        <span
          style={{
            color: "#6B7280",
            fontSize: 13,
          }}
        >
          Done
        </span>
      </div>
    </div>
  );
}

export default Chart;