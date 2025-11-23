import { useEffect, useState } from "react";
import MagnifyingGlass from "@heroicons/react/24/solid/MagnifyingGlassIcon";

function Home() {
  const [city, setCity] = useState(""); // Example state variable
  const [geolocation, setGeolocation] = useState(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const getGeolocation = async () => {
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${
          city ? city.toLowerCase() : "delhi"
        }&count=1`
      );
      const data = await res.json();

      const geo = {
        latitude: data.results[0].latitude,
        longitude: data.results[0].longitude,
      };

      setGeolocation(geo);

      console.log("Geo Data : ", data);
      return geo;
    } catch (error) {
      console.error("Error fetching geolocation data:", error);
    }
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const geo = await getGeolocation();
      console.log();
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${geo.latitude}&longitude=${geo.longitude}&current_weather=true`
      );
      const data = await res.json();
      setData(data);
      console.log("Weather Data : ", data);
    } catch (error) {
      console.error("Error in handleSearch:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch();
  }, []);

  return (
    <div
      className={`w-screen h-screen flex flex-col bg-radial from-40% from-sky-200 to-sky-300`}
    >
      {/* Header */}
      <div className="h-[65px] w-full flex justify-between items-center bg-white/20 backdrop-blur-md px-20">
        <h1 className="text-xl font-semibold text-white">Weather</h1>

        <div className="flex justify-center items-center">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="border border-amber-50 p-1 px-2 rounded-2xl outline-none text-white placeholder-white"
            placeholder="Enter city"
          />
          <div
            onClick={handleSearch}
            className="h-max w-full p-2 m-2 hover:bg-white/20 hover:backdrop-blur-md rounded-2xl"
          >
            <MagnifyingGlass className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Boday */}
      {!loading && data && data.current_weather && (
        <div className="flex justify-evenly">
          <div className="flex flex-col items-center justify-center mt-10 text-white">
            <div className="bg-white/20 backdrop-blur-xl p-6 rounded-3xl shadow-xl w-[300px]">
              <h2 className="text-2xl font-bold text-center mb-4">
                Current {city} Weather
              </h2>

              <div className="space-y-2 text-lg">
                <p>
                  <span className="font-semibold">Temperature:</span>{" "}
                  {data.current_weather.temperature}°C
                </p>
                <p>
                  <span className="font-semibold">Wind Speed:</span>{" "}
                  {data.current_weather.windspeed} km/h
                </p>
                <p>
                  <span className="font-semibold">Wind Direction:</span>{" "}
                  {data.current_weather.winddirection}°
                </p>
                <p>
                  <span className="font-semibold">Is Day:</span>{" "}
                  {data.current_weather.is_day ? "Yes" : "No"}
                </p>
                <p>
                  <span className="font-semibold">Time:</span>{" "}
                  {data.current_weather.time}
                </p>
                <p>
                  <span className="font-semibold">Weather Code:</span>{" "}
                  {data.current_weather.weathercode}
                </p>
              </div>

              <hr className="my-4 border-white/30" />

              <div className="space-y-2 text-sm opacity-80">
                <p>
                  <span className="font-semibold">Latitude:</span>{" "}
                  {data.latitude}
                </p>
                <p>
                  <span className="font-semibold">Longitude:</span>{" "}
                  {data.longitude}
                </p>
                <p>
                  <span className="font-semibold">Timezone:</span>{" "}
                  {data.timezone}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default Home;
