import { PieChart, Pie, Cell, Tooltip } from "recharts";

const COLORS = ["#667eea", "#764ba2", "#f7971e", "#43cea2"];

function Chart({ expenses }) {
  const data = expenses.reduce((acc, cur) => {
    const found = acc.find((i) => i.name === cur.category);
    found ? (found.value += cur.amount) : acc.push({ name: cur.category, value: cur.amount });
    return acc;
  }, []);

  if (!data.length) return null;

  return (
    <PieChart width={280} height={220}>
      <Pie data={data} dataKey="value" cx="50%" cy="50%" outerRadius={80}>
        {data.map((_, i) => (
          <Cell key={i} fill={COLORS[i % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
    </PieChart>
  );
}

export default Chart;
