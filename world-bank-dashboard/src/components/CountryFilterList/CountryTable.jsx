import { Link, useNavigate } from "react-router";
import { formatGdp } from "../../utils/formatters";
import FavoriteButton from "../FavoriteButton";
import { DataTable, Text } from "../../design-system";
export default function CountryTable({ countries }) {
    const navigate = useNavigate();
    const detailsPath = country => `/country/${country.id}?year=${country.date}`;
    const columns = [
        { key:"favorite", header:<span className="sr-only">Обране</span>, narrow:true, render:country => <FavoriteButton code={country.id}/> },
        { key:"id", header:"Код (ISO)", render:country => <Text tone="primary" mono weight="semibold">{country.id}</Text> },
        { key:"name", header:"Країна", render:country => <Text weight="semibold"><Link className="ds-link" to={detailsPath(country)} onClick={e => e.stopPropagation()}>{country.name}</Link></Text> },
        { key:"date", header:"Рік", render:country => <Text tone="muted">{country.date}</Text> },
        { key:"value", header:"Показник (ВВП USD)", align:"right", render:country => <Text tone="secondary" weight="medium">{formatGdp(country.value)}</Text> },
    ];
    return <DataTable columns={columns} rows={countries} getRowKey={country => country.id} onRowClick={country => navigate(detailsPath(country))} label="Показники ВВП країн"/>;
}
