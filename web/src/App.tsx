import { useApp } from "./hooks/useApp";

const App = () => {
  const { data, error } = useApp();
  if (error) return <h1>{error}</h1>;
  return (
    <div>
      {data.map((item: any) => (
        <p key={item.id}>{item.title}</p>
      ))}
    </div>
  );
};

export default App;
