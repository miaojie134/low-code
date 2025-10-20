import { Card, Input, Tabs } from "antd";
import { useMemo, useState } from "react";

type ComponentMeta = {
  type: string;
  label: string;
  category: "basic" | "choice" | "layout";
};

const DEFAULT_COMPONENTS: ComponentMeta[] = [
  { type: "input", label: "单行文本", category: "basic" },
  { type: "textarea", label: "多行文本", category: "basic" },
  { type: "number", label: "数字", category: "basic" },
  { type: "date", label: "日期时间", category: "basic" },
  { type: "radio", label: "单选", category: "choice" },
  { type: "checkbox", label: "多选", category: "choice" },
  { type: "select", label: "下拉选择", category: "choice" },
  { type: "divider", label: "分割线", category: "layout" }
];

const ComponentLibrary = () => {
  const [keyword, setKeyword] = useState("");

  const componentsByCategory = useMemo(() => {
    return DEFAULT_COMPONENTS.filter((item) =>
      item.label.toLowerCase().includes(keyword.toLowerCase())
    ).reduce<Record<ComponentMeta["category"], ComponentMeta[]>>(
      (acc, item) => {
        acc[item.category] = acc[item.category] || [];
        acc[item.category].push(item);
        return acc;
      },
      { basic: [], choice: [], layout: [] }
    );
  }, [keyword]);

  return (
    <div className="component-library">
      <Input.Search
        placeholder="搜索组件"
        allowClear
        onChange={(event) => setKeyword(event.target.value)}
        className="component-library__search"
      />
      <Tabs
        defaultActiveKey="basic"
        items={[
          {
            key: "basic",
            label: "基础组件",
            children: <ComponentGroup items={componentsByCategory.basic} />
          },
          {
            key: "choice",
            label: "选择组件",
            children: <ComponentGroup items={componentsByCategory.choice} />
          },
          {
            key: "layout",
            label: "布局组件",
            children: <ComponentGroup items={componentsByCategory.layout} />
          }
        ]}
      />
    </div>
  );
};

const ComponentGroup = ({ items }: { items: ComponentMeta[] }) => {
  if (!items.length) {
    return (
      <Card size="small" bordered={false}>
        暂无匹配组件
      </Card>
    );
  }

  return (
    <div className="component-library__group">
      {items.map((item) => (
        <Card
          key={item.type}
          size="small"
          hoverable
          className="component-library__card"
        >
          {item.label}
        </Card>
      ))}
    </div>
  );
};

export default ComponentLibrary;

