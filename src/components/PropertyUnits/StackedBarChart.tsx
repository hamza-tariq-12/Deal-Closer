"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
interface StackedBarChartProps {
  rawSeries: {
    [productName: string]: number[];
  };
  baseValue?: number; // Optional, default to 40000 if not provided
}

const ApexCharts = dynamic(() => import("react-apexcharts"), { ssr: false });

const StackedBarChart: React.FC<StackedBarChartProps> = ({
  rawSeries,
  baseValue = 40000,
}) => {
  const productNames = Object.keys(rawSeries);

  const adjustedSeries = productNames.map((name) => ({
    name: name.toUpperCase(),
    data:
      name.toUpperCase() === "PRODUCT A"
        ? rawSeries[name].map((val) => Math.max(val - baseValue, 0))
        : rawSeries[name],
  }));

  const options: ApexOptions = {
    chart: {
      type: "bar",
      height: 180,
      stacked: true,
      toolbar: { show: false },
      zoom: { enabled: true },
    },
    colors: ["#121415", "#5472FF", "#FF453A", "#FFC107", "#4CAF50"], // add more if needed
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: { show: false },
        },
      },
    ],
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 5,
        columnWidth: "40%",
        borderRadiusApplication: "end",
        borderRadiusWhenStacked: "last",
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: ["2025", "2026", "2027", "2028", "2029"],
      labels: {
        style: { fontWeight: 600 },
      },
    },
    yaxis: {
      min: 0,
      max: 30000,
      tickAmount: 3,
      labels: {
        formatter: (value) => `$${(value + baseValue).toLocaleString()}`,
        style: { fontWeight: 600 },
      },
    },
    legend: { show: false },
    fill: { opacity: 1 },
    tooltip: {
      y: {
        formatter: (_value, { series, seriesIndex, dataPointIndex }) => {
          let sum = baseValue;
          for (let i = 0; i <= seriesIndex; i++) {
            sum += series[i][dataPointIndex];
          }
          return `$${sum.toLocaleString()}`;
        },
      },
    },
  };

  return (
    <div id="chart">
      <ApexCharts
        options={options}
        series={adjustedSeries}
        type="bar"
        height={200}
      />
    </div>
  );
};

export default StackedBarChart;
