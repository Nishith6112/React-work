
import DataProvider from "./components/task-api/TaskApi";
import UserList from "./components/task-api/User-List";

function App() {
  return (
    <DataProvider>
      <main style={{ padding: "20px" }}>
        <h1>Header Unknown</h1>
        <UserList />
      </main>
    </DataProvider>
  );
}

export default App;
