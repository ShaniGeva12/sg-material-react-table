import {useLayoutEffect, useMemo, useState} from 'react';
import {createTheme, ThemeProvider} from '@mui/material/styles';
import './App.css'
import StatsFilterChartsBoard from './components/statistics-board/stats-filter-charts-board.tsx';
import ChipsHeader from './components/dashboard-header/chips-header.tsx';
import DirectionChange from './components/direction/direction-change.tsx';
import {statisticsPageData} from './const/statistics-data.tsx';
import {filterStatisticsRows, initialStatisticsRows, summarizeStatisticsRows} from './const/statistics-table-data.tsx';
import type {SelectedChartItems, SelectedGroupsWithItems, StatisticDataGroup, StatisticDataItem} from './types_interfaces/statistic-data-item.tsx';
import StatisticsTable from "./components/statistics-table/statistics-table.tsx";

const chartGroups = Object.values(statisticsPageData);
const directionThemes = {
  ltr: createTheme({direction: 'ltr'}),
  rtl: createTheme({direction: 'rtl'}),
};

function App() {
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr');
  const [selectedItemsByChart, setSelectedItemsByChart] = useState<SelectedGroupsWithItems>(() => new Map());
  const [loadedRows, setLoadedRows] = useState(initialStatisticsRows);
  const filteredRows = useMemo(() => filterStatisticsRows(loadedRows, selectedItemsByChart), [loadedRows, selectedItemsByChart]);
  const filteredChartGroups = useMemo(() => summarizeStatisticsRows(filteredRows), [filteredRows]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const previousDirection = root.dir;
    root.dir = direction;
    return () => { root.dir = previousDirection; };
  }, [direction]);

  function selectChartItem(chartId: StatisticDataGroup['id'], item: StatisticDataItem, multiSelect: boolean) {
    setSelectedItemsByChart((current) => {
      const previousItems = current.get(chartId);
      const isSelected = previousItems?.has(item.id);
      const selectedItems = new Map(multiSelect ? previousItems : undefined);
      const deselect = isSelected && (multiSelect || previousItems?.size === 1);
      if (deselect) {
        selectedItems.delete(item.id);
      } else {
        selectedItems.set(item.id, item);
      }
      const next = new Map(current);
      if (selectedItems.size > 0) {
        next.set(chartId, selectedItems);
      } else {
        next.delete(chartId);
      }
      return next;
    });
  }

  function clearChartAndFollowingSelections(chartId: StatisticDataGroup['id']) {
    setSelectedItemsByChart((current) => {
      const selections = [...current];
      const index = selections.findIndex(([id]) => id === chartId);
      return index === -1 ? current : new Map(selections.slice(0, index));
    });
  }

  function applyChartFilter(chartId: StatisticDataGroup['id'], items: Readonly<SelectedChartItems>) {
    setSelectedItemsByChart((current) => {
      const next = new Map(current);
      if (items.size > 0) {
        next.set(chartId, new Map(items));
      } else {
        next.delete(chartId);
      }
      return next;
    });
  }

  return (
    <ThemeProvider theme={directionThemes[direction]}>
      <div className="app-container">
        <div className="dashboard-container">
          <div className="dashboard-controls">
            <DirectionChange
              isRtl={direction === 'rtl'}
              onToggle={() => setDirection((current) => current === 'ltr' ? 'rtl' : 'ltr')}
            />
            <ChipsHeader
              groups={chartGroups}
              selectedItemsByChart={selectedItemsByChart}
              onDeleteChip={clearChartAndFollowingSelections}
              onClearAll={() => setSelectedItemsByChart(new Map())}
            />
          </div>
          <StatsFilterChartsBoard
            groups={filteredChartGroups}
            selectedItemsByChart={selectedItemsByChart}
            onSelectItem={selectChartItem}
            onApplyFilter={applyChartFilter}
          />
        </div>
        <StatisticsTable
          rows={filteredRows}
          loadedRowCount={loadedRows.length}
          selectedItemsByChart={selectedItemsByChart}
          onAppendRows={(nextRows) => setLoadedRows((currentRows) => [...currentRows, ...nextRows])}
          onResetRows={() => setLoadedRows(initialStatisticsRows)}
        />
      </div>
    </ThemeProvider>
  )
}

export default App
