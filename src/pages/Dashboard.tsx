import CallDurationChart from "../components/CallDurationChart";
import SadPathChart from "../components/SadPathChart";

export default function Dashboard() {
  return (
    <div className="min-h-screen px-12 py-10 space-y-14 bg-bg">
      <h1 className="text-3xl font-semibold">
        Voice Agent Analytics
      </h1>

      <CallDurationChart />
      <SadPathChart />
    </div>
  );
}
