
import { useProductStore } from "../store/useProductStore";
import {Card, List} from "antd";

export default function ProductList() {
    const { products, category } = useProductStore();

    const filteredProducts =
        category === "All"
            ? products
            : products.filter((p) => p.category === category);

    return (
        <List
            grid={{ gutter: 16, column: 3 }}
            dataSource={filteredProducts}
            renderItem={(item) => (
                <List.Item>
                    <Card title={item.title}>{item.category}</Card>
                </List.Item>
            )}
        />
    );
}
