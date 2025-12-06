// Compound Component Pattern
import { createContext, useContext, useState } from 'react';

const TabContext = createContext();

function Tabs({ children }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <TabContext.Provider value={{ activeTab, setActiveTab }}>
      <div className="tabs-container">
        {children}
      </div>
    </TabContext.Provider>
  );
}

function TabList({ children }) {
  return <div className="tab-list">{children}</div>;
}

function Tab({ index, children }) {
  const { activeTab, setActiveTab } = useContext(TabContext);
  const isActive = activeTab === index;

  return (
    <button
      onClick={() => setActiveTab(index)}
      style={{
        padding: '8px 16px',
        background: isActive ? '#4CAF50' : '#f1f1f1',
        color: isActive ? 'white' : 'black',
        border: 'none',
        cursor: 'pointer'
      }}
    >
      {children}
    </button>
  );
}

function TabPanels({ children }) {
  return <div className="tab-panels">{children}</div>;
}

function TabPanel({ index, children }) {
  const { activeTab } = useContext(TabContext);
  
  if (activeTab !== index) return null;
  
  return <div className="tab-panel" style={{ padding: '15px', border: '1px solid #ddd' }}>{children}</div>;
}

Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panels = TabPanels;
Tabs.Panel = TabPanel;

export default function CompoundComponent() {
  return (
    <div className="component-card">
      <h3>23. Compound Component</h3>
      <Tabs>
        <Tabs.List>
          <Tabs.Tab index={0}>Tab 1</Tabs.Tab>
          <Tabs.Tab index={1}>Tab 2</Tabs.Tab>
          <Tabs.Tab index={2}>Tab 3</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panels>
          <Tabs.Panel index={0}>Content for Tab 1</Tabs.Panel>
          <Tabs.Panel index={1}>Content for Tab 2</Tabs.Panel>
          <Tabs.Panel index={2}>Content for Tab 3</Tabs.Panel>
        </Tabs.Panels>
      </Tabs>
    </div>
  );
}
