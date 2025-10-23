import Card from "./Card";
import { LuChartColumnIncreasing } from "react-icons/lu";
import { MdOutlineSignalWifiStatusbar4Bar } from "react-icons/md";
import { FaRegFile } from "react-icons/fa6";

const Cardsection = () => {
  return (
    <div className="flex w-full gap-5">
      <Card      
        title="weekly Sales"
        icon={<LuChartColumnIncreasing />}
        prize="$ 15,0000"
        persantage="Increased by 60%"
      />
      <Card
        title="weekly Orders"
        icon={<FaRegFile />}
        prize="45,6334"
        persantage="Decreased by 60%"
      />
      <Card
        title="Visitors Online"
        icon={<MdOutlineSignalWifiStatusbar4Bar />}
        prize="95,5741"
        persantage="Increased by 5%"
      />
    </div>
  );
};

export default Cardsection;
