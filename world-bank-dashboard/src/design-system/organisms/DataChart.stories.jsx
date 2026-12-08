import DataChart from "./DataChart";
export default {
    title: "Design System/Organisms/DataChart",
    parameters: {
        docs: {
            description: {
                component:
                    "Графік Recharts; data [{name,value}], type (bar/line/pie), formatter?, emptyMessage.",
            },
        },
    },
    component: DataChart,
    args: {
        data: [
            { name: "A", value: 120 },
            { name: "B", value: 80 },
            { name: "C", value: 45 },
        ],
        type: "bar",
    },
    argTypes: { type: { control: "select", options: ["bar", "line", "pie"] } },
};
export const Bar = {};
export const Line = { args: { type: "line" } };
export const Pie = { args: { type: "pie" } };
export const Empty = { args: { data: [] } };
