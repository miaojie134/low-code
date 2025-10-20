import { Empty, Segmented } from "antd";
import { useState } from "react";

const tabs = [
  { label: "属性", value: "property" },
  { label: "样式", value: "style" },
  { label: "校验", value: "validation" }
] as const;

type TabKey = (typeof tabs)[number]["value"];

const PropertyPanel = () => {
  const [activeTab, setActiveTab] = useState<TabKey>("property");

  return (
    <div className="property-panel">
      <Segmented
        block
        size="large"
        value={activeTab}
        onChange={(value) => setActiveTab(value as TabKey)}
        options={tabs.map((item) => ({ label: item.label, value: item.value }))}
      />
      <div className="property-panel__body">
        <Empty description="请选择组件后进行配置" />
      </div>
    </div>
  );
};

export default PropertyPanel;

