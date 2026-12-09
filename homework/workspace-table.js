// Apply feedback to table cells without changing focus or triggering a render.
export function bindWideTable(table, scroller) {
  const life = new AbortController();
  const {signal} = life;
  let row, column = -1;
  function clear() {
    row?.removeAttribute('data-scan-row');
    if (column !== -1) {
      for (const item of table.rows) item.cells[column]?.removeAttribute('data-scan-column');
    }
    row = null;
    column = -1;
  }
  table.addEventListener('pointerover', event => {
    const cell = event.target.closest('td,th');
    if (event.pointerType !== 'mouse' || !cell || cell.closest('table') !== table ||
        (row === cell.parentElement && column === cell.cellIndex)) return;
    clear();
    row = cell.parentElement;
    column = cell.cellIndex;
    row.setAttribute('data-scan-row', '');
    for (const item of table.rows) item.cells[column]?.setAttribute('data-scan-column', '');
  }, {signal});
  table.addEventListener('pointerleave', clear, {signal});
  const shade = () => scroller.toggleAttribute('data-table-scrolled', scroller.scrollLeft > 0);
  scroller.addEventListener('scroll', shade, {passive:true, signal});
  for (const cell of table.querySelectorAll('td')) {
    if (cell.textContent.trim() === '—') cell.classList.add('ui-no-data');
  }
  scroller.classList.add('ui-wide-table');
  shade();
  return () => { clear(); life.abort(); };
}
