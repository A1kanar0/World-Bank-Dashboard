import { Link, Navigate, useParams, useSearchParams } from "react-router";
import { useFetch } from "../hooks/useFetch";
import { fetchCountryDetails } from "../services/worldBankApi";
import { DEFAULT_YEAR, MAX_YEAR, MIN_YEAR } from "../constants/filterConstants";
import { formatGdp, formatPopulation } from "../utils/formatters";
import FavoriteButton from "../components/FavoriteButton";

import { Page, Button, Card, KpiCard, InfoRow, Status, Text, Grid, Row, Stack, Progress } from "../design-system";
function parseYear(raw) {
    const year = Number(raw);
    return Number.isInteger(year) && year >= MIN_YEAR && year <= MAX_YEAR ? year : DEFAULT_YEAR;
}

function GdpHistory({ history }) {
    if (!history.length) return <Text as="p" size="xs" tone="muted">Даних за цей період немає.</Text>;
    const max = Math.max(...history.map(point => point.value), 0);
    return <Stack as="ul">{history.map(({date,value}) => <Row as="li" key={date} gap="3"><Text size="xs" tone="muted" className="ds-history-year">{date}</Text><Progress value={Math.max(0,value)} max={max} label={`ВВП за ${date} рік`}/><Text size="xs" tone="secondary" weight="medium" className="ds-history-value">{formatGdp(value)}</Text></Row>)}</Stack>;
}
export default function CountryDetailsPage() {
    const { code } = useParams();
    const [searchParams] = useSearchParams();
    const rawYear = searchParams.get("year");
    const year = parseYear(rawYear);

    const { data, loading, error } = useFetch(
        (signal) => fetchCountryDetails(code, year, signal),
        [code, year]
    );

    if (rawYear !== String(year)) {
        return <Navigate to={`/country/${encodeURIComponent(code)}?year=${year}`} replace />;
    }

    let content;
    if (loading) content = <Card><Status variant="loading">Завантаження даних про країну...</Status></Card>;
    else if (error) content = <Status variant="danger">⚠️ Помилка завантаження: {error}</Status>;
    else if (!data) content = <Card className="ds-center"><Text as="p" size="4xl">🔍</Text><Text as="h2" size="lg" weight="bold">Країну не знайдено</Text><Text as="p" size="sm" tone="muted" className="ds-mt-1">Країни з кодом «{code}» не існує. Поверніться до списку й виберіть країну зі списку.</Text></Card>;
    else {
        const perCapita = data.gdpPerCapita == null ? null : Math.round(data.gdpPerCapita);
        const coordinates = data.latitude && data.longitude ? `${data.latitude}, ${data.longitude}` : "—";
        const info = [["Код ISO3",data.id],["Код ISO2",data.iso2],["Регіон",data.region],["Столиця",data.capital],["Рівень доходу",data.incomeLevel],["Тип кредитування",data.lendingType],["Координати (широта, довгота)",coordinates]];
        content = <><Row wrap justify="between" align="start" gap="4" className="ds-mb-6"><div><Text as="h2" size="2xl" weight="bold">{data.name}</Text><Text as="p" size="xs" tone="muted" className="ds-mt-1">{data.id} · {data.region || "регіон невідомий"} · дані за {data.year} рік</Text></div><FavoriteButton code={data.id} withLabel/></Row>
        <Grid columns={3} className="ds-mb-5"><KpiCard title={`ВВП (${data.year})`} value={formatGdp(data.gdp)}/><KpiCard title="Населення" value={formatPopulation(data.population)}/><KpiCard title="ВВП на душу населення" value={formatGdp(perCapita)}/></Grid>
        <Grid columns={2}><Card as="section"><Text as="h3" size="xs" tone="muted" weight="medium" uppercase className="ds-mb-3">Загальна інформація</Text><dl>{info.map(([label,value]) => <InfoRow key={label} label={label} value={value || "—"}/>)}</dl></Card><Card as="section"><Text as="h3" size="xs" tone="muted" weight="medium" uppercase className="ds-mb-3">ВВП за останні 10 років</Text><GdpHistory history={data.gdpHistory}/></Card></Grid></>;
    }
    return <Page><Button as={Link} to="/" className="ds-mb-6">← Назад до дашборду</Button>{content}</Page>;
}