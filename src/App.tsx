import { Layout, Typography } from "antd";
import { useMemo } from "react";
import DesignerShell from "@components/designer/DesignerShell";
import ComponentLibrary from "@components/designer/ComponentLibrary";
import CanvasPlaceholder from "@components/designer/CanvasPlaceholder";
import PropertyPanel from "@components/property-panel/PropertyPanel";

const { Header, Content, Sider } = Layout;
const { Title } = Typography;

const App = () => {
  const siderWidth = useMemo(() => ({ left: 280, right: 320 }), []);

  return (
    <Layout className="app-shell">
      <Header className="app-header">
        <Title level={4} className="app-header__title">
          低代码表单设计器
        </Title>
      </Header>
      <Layout>
        <Sider width={siderWidth.left} className="app-sider app-sider--left">
          <ComponentLibrary />
        </Sider>
        <Content className="app-content">
          <DesignerShell>
            <CanvasPlaceholder />
          </DesignerShell>
        </Content>
        <Sider width={siderWidth.right} className="app-sider app-sider--right">
          <PropertyPanel />
        </Sider>
      </Layout>
    </Layout>
  );
};

export default App;

