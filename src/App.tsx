import {useState} from 'react';
import './App.css'
// import RunsTableExample from './components/runs-table-exmaple.tsx'
import StatisticsPage from './components/statistics-board/statistics-page.tsx';
import ChipsHeader from './components/dashboard-header/chips-header.tsx';
import {statisticsPageData} from './const/statistics-data.tsx';
import type {StatisticDataGroup} from './types_interfaces/statistic-data-item.tsx';

const chartGroups = Object.values(statisticsPageData);

function App() {
  const [selectedItemsByChart, setSelectedItemsByChart] = useState(new Map<StatisticDataGroup['id'], Set<string>>());

  function toggleChartItem(chartId: StatisticDataGroup['id'], itemId: string) {
    setSelectedItemsByChart((current) => {
      const selectedItems = new Set(current.get(chartId));
      if (!selectedItems.delete(itemId)) selectedItems.add(itemId);
      const next = new Map(current);
      if (selectedItems.size > 0) {
        next.set(chartId, selectedItems);
      } else {
        next.delete(chartId);
      }
      return next;
    });
  }

  function clearChartSelection(chartId: StatisticDataGroup['id']) {
    setSelectedItemsByChart((current) => {
      const next = new Map(current);
      next.delete(chartId);
      return next;
    });
  }

  return (
    <div className="app-container">
      <ChipsHeader
        groups={chartGroups}
        selectedItemsByChart={selectedItemsByChart}
        onClearChart={clearChartSelection}
        onClearAll={() => setSelectedItemsByChart(new Map())}
      />
      <StatisticsPage
        groups={chartGroups}
        selectedItemsByChart={selectedItemsByChart}
        onToggleItem={toggleChartItem}
      />
      {/*<RunsTableExample />*/}
    </div>
  )
}

export default App
