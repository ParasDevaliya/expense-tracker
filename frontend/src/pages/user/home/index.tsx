import UserLayout from "@/components/layout/user-layout";

export default function HomePage() {
  return (
    <>
      <title>Expense Tracker</title>
      <UserLayout>
        {/* <div className="hero min-h-screen bg-primary">
          <div className="container">
            <img src="/public/hero.png" className="object-cover" alt="" />
          </div>
        </div> */}
        <div className="grid grid-cols-2 mx-auto px-4 bg-primary p-5">
          <div className="flex justify-center items-center h-lvh">
            <h1 className="text-7xl/tight text-white font-bold ">
              Effortless Expense <br />
              Tracking{" "}
            </h1>
          </div>

          <div className="mockup-phone border-[#000000] mx-auto h-full">
            <div className="mockup-phone-camera"></div>
            <div className="mockup-phone-display">
              <img
                alt="wallpaper"
                src="/public/hero.png"
                className="object-fill"
              />
            </div>
          </div>
        </div>

        <div className="hero bg-base-300 min-h-screen">
          <div className="hero-content flex-col lg:flex-row">
            <img
              src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
              className="max-w-sm rounded-lg shadow-2xl"
            />
            <div>
              <h1 className="text-3xl font-bold">
                Less stress when sharing expenses with your partner.!
              </h1>
              <p className="py-6">
                Keep track of your shared expenses and balances with housemates,
                trips, groups, friends, and family.
              </p>
              <button className="btn btn-primary">Get Started</button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-16 text-gray-800">
          {/* Heading */}
          <h1 className="text-center text-3xl md:text-4xl font-semibold mb-12">
            The whole nine yards
          </h1>

          {/* Features Grid */}
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-sm md:text-base">
            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Add groups and friends</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Split expenses, record debts</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Equal or unequal splits</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Split by % or shares</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Calculate total balances</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Simplify debts</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Recurring expenses</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Offline mode</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Cloud sync</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Spending totals</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Categorize expenses</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>7+ languages</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>100+ currencies</span>
            </li>

            <li className="flex items-center gap-3 p-3 bg-white shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span>Payment integrations</span>
            </li>

            {/* PRO FEATURES */}
            <li className="flex items-center gap-3 p-3  shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span className="">Unlimited expenses</span>
            </li>

            <li className="flex items-center gap-3 p-3  shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span className="">Transaction import</span>
            </li>

            <li className="flex items-center gap-3 p-3  shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span className="">Currency conversion</span>
            </li>

            <li className="flex items-center gap-3 p-3  shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span className="">Receipt scanning</span>
            </li>

            <li className="flex items-center gap-3 p-3  shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span className="">Itemization</span>
            </li>

            <li className="flex items-center gap-3 p-3  shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span className="">Charts & graphs</span>
            </li>

            <li className="flex items-center gap-3 p-3  shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span className="">Expense search</span>
            </li>

            <li className="flex items-center gap-3 p-3  shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span className="">Save default splits</span>
            </li>

            <li className="flex items-center gap-3 p-3  shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span className="">Ad-free experience</span>
            </li>

            <li className="flex items-center gap-3 p-3  shadow-sm rounded-xl hover:shadow-md transition-all">
              <div aria-label="status" className="status status-xl"></div>
              <span className="">Early access to features</span>
            </li>
          </ul>

          {/* Legend */}
          {/* <div className="flex items-center justify-center gap-6 mt-10 text-sm md:text-lg">
            <div className="flex items-center gap-2">
              <span className="text-gray-700">Core features</span>
            </div>

            <div className="flex items-center gap-2">
              <div aria-label="status" className="status status-xl"></div>
              <span className="text-purple-500">Pro features</span>
            </div>
          </div> */}
        </div>
      </UserLayout>
    </>
  );
}
