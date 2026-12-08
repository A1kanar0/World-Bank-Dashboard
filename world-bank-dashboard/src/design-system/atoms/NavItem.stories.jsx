import NavItem from "./NavItem";
export default {
    title: "Design System/Atoms/NavItem",
    parameters: {
        docs: {
            description: {
                component:
                    "Візуальний стан навігаційного пункту; active, children. Використовувати всередині посилання.",
            },
        },
    },
    component: NavItem,
    args: { children: "Дашборд", active: false },
};
export const Default = {};
export const Active = { args: { active: true } };
