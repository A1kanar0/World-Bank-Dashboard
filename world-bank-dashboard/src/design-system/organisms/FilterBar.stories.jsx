import FilterBar from "./FilterBar";
import { FormField, Input, Button } from "../index";
export default {
    title: "Design System/Organisms/FilterBar",
    parameters: {
        docs: {
            description: {
                component: "Адаптивна панель для довільних полів і дій; children, className.",
            },
        },
    },
    component: FilterBar,
    args: {
        children: (
            <>
                <FormField label="Пошук">
                    <Input />
                </FormField>
                <Button variant="danger">Скинути</Button>
            </>
        ),
    },
    argTypes: {},
};
export const Default = {};
