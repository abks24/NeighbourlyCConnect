// src/components/Categories/CategoriesData.js
import { MdElectricalServices } from "react-icons/md";
import { MdPlumbing } from "react-icons/md";
import { IoBedOutline } from "react-icons/io5";
import { PiFlowerTulipDuotone } from "react-icons/pi";
import { MdOutlineCleaningServices } from "react-icons/md";
import { AiTwotoneSecurityScan } from "react-icons/ai";
import { TbTemperatureSun } from "react-icons/tb";
import { MdOutlineRecycling } from "react-icons/md";
import { MdOutlineFormatPaint } from "react-icons/md";
import { BiSolidWasher } from "react-icons/bi";
import { MdSignalWifiStatusbarConnectedNoInternet2 } from "react-icons/md";
import { MdOutlineConstruction } from "react-icons/md";
import { FaCarCrash } from "react-icons/fa";

// Categories data
export const categories = [
  {
    label: 'Electrical',
    value: 'electrical',
    icon: MdElectricalServices,
    description: 'Electricians for wiring, repairs, and installations.',
  },
  {
    label: 'Plumbing',
    value: 'plumbing',
    icon: MdPlumbing,
    description: 'Plumbers for pipe repairs, leak fixing, and installations.',
  },
  {
    label: 'Carpentry',
    value: 'carpentry',
    icon: IoBedOutline,
    description: 'Carpenters for furniture repairs, custom furniture, and woodwork.',
  },
  {
    label: 'Gardening',
    value: 'gardening',
    icon: PiFlowerTulipDuotone,
    description: 'Gardeners for lawn maintenance, landscaping, and plant care',
  },
  {
    label: 'Cleaning',
    value: 'cleaning',
    icon: MdOutlineCleaningServices,
    description: 'Cleaners for residential and common area cleaning.',
  },
  {
    label: 'Security',
    value: 'security',
    icon: AiTwotoneSecurityScan,
    description: 'Security services for home and property protection.',
  },
  {
    label: 'HVAC',
    value: 'hvac',
    icon: TbTemperatureSun,
    description: 'Technicians for heating, ventilation, and air conditioning repairs and maintenance.',
  },
  {
    label: 'Painting',
    value: 'painting',
    icon: MdOutlineFormatPaint,
    description: 'Painters for interior and exterior painting and touch-ups.',
  },
  {
    label: 'Appliance Repair',
    value: 'appliance',
    icon: BiSolidWasher,
    description: 'Technicians for repairing household appliances like refrigerators, washing machines, etc.',
  },
  {
    label: 'IT & Networking',
    value: 'it',
    icon: MdSignalWifiStatusbarConnectedNoInternet2,
    description: 'Technicians for internet setup, computer repairs, and networking solutions.',
  },
  {
    label: 'Construction',
    value: 'construction',
    icon: MdOutlineConstruction,
    description: 'Contractors for home improvement, renovations, and construction projects.',
  },
  {
    label: 'Vehicle Repair',
    value: 'vehicle',
    icon: FaCarCrash,
    description: 'Mechanics and technicians for vehicle repair and maintenance.',
  },
];

// Function to get category by value
export const getCategoryByValue = (value) => {
  return categories.find(category => category.value === value);
};

// Function to get category by label
export const getCategoryByLabel = (label) => {
  return categories.find(category => category.label.toLowerCase() === label.toLowerCase());
};

export default categories;