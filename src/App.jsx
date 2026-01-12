import "antd/dist/reset.css";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";

function App() {
    return (
        <div style={{ padding: 40 }}>
            <h1>Todo / Products List</h1>
            <CategoryFilter />
            <ProductList />
        </div>
    );
}

export default App;
