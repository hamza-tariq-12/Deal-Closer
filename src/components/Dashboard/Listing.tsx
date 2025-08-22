import React, { ReactNode } from "react";
import TodoIcon from "@/assests/Todo.svg";
import YellowNav from "@/assests/inpro-nav.svg";
import GreenNav from "@/assests/completednav.svg";
import RedNav from "@/assests/danger-nav.svg";
import Yellow from "@/assests/yellow.svg";
import Green from "@/assests/greencricle.svg";
import Red from "@/assests/redcricle.svg";
type TaskStatus = "inProgress" | "completed" | "needAttention";

interface Task {
  title: string;
  description: string;
  status: TaskStatus;
  date: string;
}

const tasks: Task[] = [
  {
    title: "Create a new listing",
    description: "Create a new listing for new properties & units.",
    status: "inProgress",
    date: "Today",
  },
  {
    title: "Respond to tenant message",
    description: "Respond to tenant message on urgent basis.",
    status: "needAttention",
    date: "Feb 15",
  },
  {
    title: "Appointment Completed",
    description: "Appointment for health check services marked as completed.",
    status: "completed",
    date: "Feb 15",
  },
  {
    title: "Review maintenance ticket",
    description: "Review maintenance ticket on urgent basis.",
    status: "completed",
    date: "Feb 15",
  },
];

const getStatusColor = (status: TaskStatus): ReactNode => {
  switch (status) {
    case "inProgress":
      return <Yellow />;
    case "completed":
      return <Green/>;
    case "needAttention":
      return <Red/>;
    default:
      return "";
  }
};

const Listing: React.FC = () => {
  return (
    <div className='bg-white p-6 rounded-2xl shadow-md max-w-[770px] my-4 text-black'>
      <div className='flex justify-between items-center mb-4'>
        <h2 className='text-lg font-semibold flex items-center gap-2 ml-4'>
          <div className='w-8 h-8 rounded-lg bg-[#ECEFFF] flex items-center justify-center'>
            <TodoIcon />
          </div>
          To-Do & Task List
        </h2>
        <div className='flex space-x-3 text-sm text-gray-500'>
          <span className='flex items-center gap-1'>
            <YellowNav />
            InProgress
          </span>
          <span className='flex items-center gap-1'>
            <GreenNav />
            Completed
          </span>
          <span className='flex items-center gap-1'>
            <RedNav />
            Need Attention
          </span>
        </div>
      </div>
      <hr className='my-4 border-0 h-px bg-[#DFE5E8]' />
      <div className='space-y-5'>
        {tasks.map((task, index) => (
          <div key={index} className='flex items-start gap-3 relative pl-6'>
            {getStatusColor(task.status)}
            <div className='flex-1'>
              <h3 className='font-semibold'>{task.title}</h3>
              <p className='text-sm text-gray-500'>{task.description}</p>
            </div>
            <span className='ml-auto text-sm text-gray-400 whitespace-nowrap'>
              {task.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Listing;
