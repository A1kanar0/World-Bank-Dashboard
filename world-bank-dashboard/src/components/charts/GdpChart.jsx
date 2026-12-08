import { DataChart } from "../../design-system";
const formatTooltip = value => [`$${Number(value).toLocaleString("uk-UA")} млрд`, "ВВП"];
export default function GdpChart({ data, type = "bar" }) {
    return <DataChart data={data} type={type} formatter={formatTooltip}/>;
}
