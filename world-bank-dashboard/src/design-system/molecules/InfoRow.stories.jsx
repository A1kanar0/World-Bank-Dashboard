import InfoRow from "./InfoRow";
export default {
    title: "Design System/Molecules/InfoRow",
    parameters: {
        docs: {
            description: { component: "Рядок списку описів; label, value. Розміщувати в dl." },
        },
    },
    decorators: [
        (Story) => (
            <dl>
                <Story />
            </dl>
        ),
    ],
    component: InfoRow,
    args: { label: "Регіон", value: "Європа" },
    argTypes: {},
};
export const Default = {};
export const Missing = { args: { value: null } };
