import { useState } from "react";
import Text from "../atoms/Text";
import DataTable from "./DataTable";
export default {
    title: "Design System/Organisms/DataTable",
    parameters: {
        docs: {
            description: {
                component:
                    "Таблиця; columns [{key,header,align?,narrow?,render?}], rows, getRowKey, onRowClick?, label.",
            },
        },
    },
    component: DataTable,
    args: {
        columns: [
            { key: "name", header: "Назва" },
            { key: "value", header: "Показник", align: "right" },
        ],
        rows: [
            { id: 1, name: "A", value: 120 },
            { id: 2, name: "B", value: 80 },
        ],
        getRowKey: (row) => row.id,
    },
    argTypes: {},
};
export const Default = {};
export const Empty = { args: { rows: [] } };

function InteractiveTable(args) {
    const [selected, setSelected] = useState(null);
    return (
        <>
            <DataTable
                {...args}
                onRowClick={setSelected}
            />
            <Text
                as="p"
                size="sm"
            >
                {selected ? `Вибрано: ${selected.name}` : "Виберіть рядок"}
            </Text>
        </>
    );
}
export const Interactive = { render: (args) => <InteractiveTable {...args} /> };
