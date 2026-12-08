import { Row } from "./Layout";
export default {
    title: "Design System/Layout/Row",
    parameters: {
        docs: {
            description: { component: "Flex-композиція; as, justify, align, wrap, gap, children." },
        },
    },
    component: Row,
    args: { children: ["A", "B"], justify: "between", wrap: true },
};
export const Default = {};
