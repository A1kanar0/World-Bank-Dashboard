import { useMemo } from "react";
import { useDashboardStore, selectFilters } from "../../store";
import { DEFAULT_FILTERS } from "../../constants/filterConstants";
import { FilterBar, FormField, Input, Select, Checkbox, Button, Row, Text } from "../../design-system";
export default function FilterPanel({ countries = [] }) {
    const filters = useDashboardStore(selectFilters);
    const updateFilters = useDashboardStore(state => state.updateFilters);
    const resetFilters = useDashboardStore(state => state.resetFilters);
    const regions = useMemo(() => [DEFAULT_FILTERS.selectedRegion, ...Array.from(new Set(countries.map(c => c.region).filter(r => r && !["NA", "Aggregates", "Інші"].includes(r)))).sort()], [countries]);
    return <FilterBar className="ds-full">
        <FormField label="Пошук за назвою" className="ds-search"><Input id="filter-search" placeholder="Введіть назву країни..." value={filters.searchQuery} onChange={e => updateFilters({searchQuery:e.target.value})}/></FormField>
        <FormField label="Регіон" className="ds-region"><Select id="filter-region" value={filters.selectedRegion} onChange={e => updateFilters({selectedRegion:e.target.value})}>{regions.map(region => <option key={region} value={region}>{region}</option>)}</Select></FormField>
        <FormField label="Сортувати за" className="ds-sort"><Select id="filter-sort-field" value={filters.sortField} onChange={e => updateFilters({sortField:e.target.value})}><option value="name">Назва країни</option><option value="value">ВВП USD</option></Select></FormField>
        <FormField label="Напрямок" className="ds-order"><Select id="filter-sort-order" value={filters.sortOrder} onChange={e => updateFilters({sortOrder:e.target.value})}><option value="asc">⬆️ За зростанням</option><option value="desc">⬇️ За спаданням</option></Select></FormField>
        <Row as="label" className="ds-end ds-mb-3"><Checkbox checked={filters.onlyFavorites} onChange={e => updateFilters({onlyFavorites:e.target.checked})}/><Text size="xs" weight="semibold" tone="secondary">★ Лише обране</Text></Row>
        <Button className="ds-end" variant="danger" size="sm" onClick={resetFilters}>Скинути</Button>
    </FilterBar>;
}
