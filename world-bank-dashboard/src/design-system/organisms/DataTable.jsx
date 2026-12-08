/** columns: [{ key, header, align?, narrow?, render? }]; rows: arbitrary records. */
export default function DataTable({
    columns,
    rows,
    getRowKey,
    onRowClick,
    label = "Таблиця даних",
}) {
    function handleClick(event, row) {
        if (event.target.closest("a, button, input, select, textarea, [role=button]")) return;
        onRowClick?.(row);
    }

    return (
        <div className="ds-table-wrap">
            <table
                className="ds-table"
                aria-label={label}
            >
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                scope="col"
                                data-align={col.align}
                                data-narrow={col.narrow}
                            >
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr
                            key={getRowKey(row)}
                            data-interactive={Boolean(onRowClick)}
                            tabIndex={onRowClick ? 0 : undefined}
                            onClick={onRowClick ? (event) => handleClick(event, row) : undefined}
                            onKeyDown={
                                onRowClick
                                    ? (event) => {
                                          if (
                                              event.target === event.currentTarget &&
                                              event.key === "Enter"
                                          )
                                              onRowClick(row);
                                      }
                                    : undefined
                            }
                        >
                            {columns.map((col) => (
                                <td
                                    key={col.key}
                                    data-align={col.align}
                                >
                                    {col.render ? col.render(row) : row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
