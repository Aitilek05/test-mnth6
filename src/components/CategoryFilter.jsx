
import { useProductStore } from "../store/useProductStore";
import {Select} from "antd";

const options = [
    { value: "All", label: "All" },
    { value: "Food", label: "Food" },
    { value: "Work", label: "Work" },
    { value: "Tech", label: "Tech" },
];

export default function CategoryFilter() {
    const setCategory = useProductStore((state) => state.setCategory);

    return (
        <Select
            defaultValue="All"
            options={options}
            onChange={setCategory}
            style={{ width: 200, marginBottom: 20 }}
        />
    );
}
