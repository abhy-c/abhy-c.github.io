export function csvReport(rows: (string | number)[][]) {
  return rows
    .map((row) =>
      row
        .map((cell) => {
          const escaped = String(cell).replaceAll('"', '""');
          return '"' + (typeof cell === "string" && /^[\s]*[=+@-]/.test(cell) ? "'" : "") + escaped + '"';
        })
        .join(","),
    )
    .join("\r\n");
}

export function download(name: string, content: string) {
  const url = URL.createObjectURL(
    new Blob([content], { type: name.endsWith(".csv") ? "text/csv;charset=utf-8" : "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
