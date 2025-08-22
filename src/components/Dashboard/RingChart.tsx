"use client";
import React from 'react';
import ReactApexChart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

interface RingChartProps {
  value: number;
  ringColor?: string;
  trackColor?: string;
  size?: number;
  fontSize?: string;
  fontFamily?: string;
}

const RingChart: React.FC<RingChartProps> = ({
  value,
  ringColor = '#5472FF',
  trackColor = '#D9E0FF',
  size = 150,
  fontSize = '16px',
  fontFamily = 'Raleway',
}) => {
  const options: ApexOptions = {
    chart: {
      height: size,
      type: 'radialBar',
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '50%',
        },
        track: {
          strokeWidth: '100%',
          background: trackColor,
        },
        dataLabels: {
          show: true,
          name: {
            show: false,
          },
          value: {
            show: true,
            fontSize: fontSize,
            fontWeight: 600,
            fontFamily: fontFamily,
            color: '#000',
            offsetY: 3,
            formatter: (val: number) => `${val}%`,
          },
        },
      },
    },
    labels: [''],
    colors: [ringColor],
  };

  return (
    <div className='w-28' >
      <ReactApexChart options={options} series={[value]} type="radialBar" height={size} />
    </div>
  );
};

export default RingChart;
