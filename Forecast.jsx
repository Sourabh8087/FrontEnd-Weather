export default function Forecast({ days }) {
  return (
    <div className="forecast">
      {days.map((d) => (
        <div key={d.date} className="forecast-day">
          <div className="f-date">
            {new Date(d.date).toLocaleDateString(undefined, {
              weekday: "short",
              month: "short",
              day: "numeric",
            })}
          </div>
          <img
            src={`https://openweathermap.org/img/wn/${d.icon}@2x.png`}
            alt={d.weather}
          />
          <div className="f-temp">Temp: {d.temp}°C</div>
          <div className="f-cond">{d.weather}</div>
          <div className="f-desc">Desc: {d.description}</div>
          <div className="f-humidity">Humidity: {d.humidity}%</div>
          <div className="f-wind">Wind: {d.wind} m/s</div>
        </div>
      ))}
    </div>
  );
}
