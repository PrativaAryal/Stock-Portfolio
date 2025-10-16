import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

const stockData = [
  { date: "Mon", price: 120, volume: 300 },
  { date: "Tue", price: 135, volume: 250 },
  { date: "Wed", price: 128, volume: 400 },
  { date: "Thu", price: 140, volume: 500 },
  { date: "Fri", price: 150, volume: 350 },
];

function StockChart() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>📈 Stock Performance</h2>

      <h3>Price Trend (Line Chart)</h3>
      <ResponsiveContainer width="90%" height={300}>
        <LineChart
          data={stockData}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="price" stroke="#8884d8" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>

      <h3 style={{ marginTop: "40px" }}>Trading Volume (Bar Chart)</h3>
      <ResponsiveContainer width="90%" height={300}>
        <BarChart data={stockData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="volume" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default StockChart;
export {};