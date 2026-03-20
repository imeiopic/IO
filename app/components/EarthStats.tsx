type Stat = {
  value: string;
  label: string;
  icon: string;
  sub: string;
};

const stats: Stat[] = [
  {
    icon: "🌍",
    value: "8.1B",
    label: "World Population",
    sub: "human nodes on the network",
  },
  {
    icon: "🗺️",
    value: "195",
    label: "Countries",
    sub: "sovereign digital territories",
  },
  {
    icon: "🌐",
    value: "5.4B",
    label: "Internet Users",
    sub: "connected to the global fabric",
  },
  {
    icon: "💾",
    value: "2.5 QT",
    label: "Bytes Per Day",
    sub: "quintillion bytes generated daily",
  },
];

export default function EarthStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div key={stat.label} className="stat-card rounded-xl p-6 text-center">
          <div className="text-4xl mb-3">{stat.icon}</div>
          <div className="text-3xl font-bold text-sky-300 mb-1">
            {stat.value}
          </div>
          <div className="text-sm font-semibold text-sky-100 mb-2">
            {stat.label}
          </div>
          <div className="text-xs text-sky-400/70">{stat.sub}</div>
        </div>
      ))}
    </div>
  );
}
