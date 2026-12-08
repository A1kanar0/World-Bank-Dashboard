import Progress from "./Progress";
export default {
    title: "Design System/Atoms/Progress",
    parameters: { docs: { description: { component: "Нативна шкала; value, max, label." } } },
    component: Progress,
    args: { value: 65, max: 100, label: "Прогрес" },
    argTypes: {},
};
export const Default = {};
export const Empty = { args: { value: 0 } };
export const Full = { args: { value: 100 } };
