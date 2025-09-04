import React from 'react';
import { Bar, Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { datos } from './datos';

ChartJS.register(
   Title,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement
);


export default function App() {
  return (
    <div style={{ width: '90%', margin: 'auto', paddingTop: '2rem' }}>
      <h2>Promedio de precio por marca</h2>
      <Bar data={getAveragePriceByBrand(datos)} />

      <h2>Cantidades de productos por categorías</h2>
      <Pie data={getProductCountByCategory(datos)} />

      <h2>Valor total línea</h2>
      <Line data={getTotalValueByLine(datos)} />
    </div>
  );
}

function getProductCountByCategory(datos) {
  const categories = {};
  datos.forEach(p => {
    categories[p.category] = (categories[p.category] || 0) + 1;
  });
  return {
    labels: Object.keys(categories),
    datasets: [
      {
        label: 'Cantidad por la categoría',
        data: Object.values(categories),
        backgroundColor: 'rgba(19, 200, 58, 0.5)',
      },
    ],
  };
}

function getTotalValueByLine(datos) {
  const lines = {};
  datos.forEach(p => {
    lines[p.line] = (lines[p.line] || 0) + p.value;
  });
  return {
    labels: Object.keys(lines),
    datasets: [
      {
        label: 'Valor total línea',
        data: Object.values(lines),
        borderColor: 'rgb(19, 84, 20)',
        backgroundColor: 'rgba(210, 188, 255, 0.7)',
        tension: 0.3,
      },
    ],
  };
}


function getAveragePriceByBrand(datos) {
  const brands = {};
  datos.forEach(p => {
    if (!brands[p.brand]) brands[p.brand] = { total: 0, count: 0 };
    brands[p.brand].total += p.value;
    brands[p.brand].count++;
  });
  return {
    labels: Object.keys(brands),
    datasets: [
      {
        label: 'Precios de marcas',
        data: Object.values(brands).map(b => b.total / b.count),
        backgroundColor: 'rgba(152, 49, 184, 0.5)',
      },
    ],
  };
}
