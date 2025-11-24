import SalesLineChart from '../../charts/LineChart/LineChart';
import PopularSweetsBarChart from '../../charts/BarChart/BarChart';
import sweetsImage from '../../assets/images/sweets.png';

export default function Dashboard() {
  return (
    <div
      className="flex flex-col p-8 bg-cream min-h-screen font-sans"
      style={{ marginLeft: '250px' }}
    >
      {/* Hero Section */}
      <div
        className="rounded-2xl relative flex items-center px-10 py-8 mb-8"
        style={{
          background: 'linear-gradient(90deg, #C8A04C 60%, #FFF8E7 100%)',
        }}
      >
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white mb-2">
            Shree Anandhaas Sweets
            <br />
            QuickSuite Dashboard
          </h1>
        </div>
        <img
          src={sweetsImage}
          alt="Sweets"
          className="w-36 h-36 rounded-full absolute top-6 right-12 shadow-xl object-cover"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-8 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="font-semibold text-dark mb-3">Real-time Sales</div>
          <SalesLineChart />
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="font-semibold text-dark mb-3">Popular Sweets</div>
          <PopularSweetsBarChart />
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-8 items-center">
        <div className="rounded-xl bg-gold text-white p-7 shadow-lg text-lg font-bold flex flex-col justify-center">
          Today's Revenue
          <span className="text-3xl mt-2 font-bold">₹17,000</span>
        </div>
        <div className="rounded-xl bg-accentGreen text-dark p-7 shadow-lg text-lg font-bold flex flex-col justify-center">
          Active Orders
          <span className="text-3xl mt-2 font-bold">16</span>
        </div>
        <div className="rounded-xl bg-beige text-dark p-7 shadow-lg text-lg font-bold flex flex-col justify-center">
          Customer Feedback
          <span className="text-3xl mt-2 font-bold">4.5</span>
        </div>
      </div>
    </div>
  );
}
