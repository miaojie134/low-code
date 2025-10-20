import type { PropsWithChildren } from "react";
import { Empty } from "antd";

const DesignerShell = ({ children }: PropsWithChildren) => {
  return (
    <div className="designer-shell">
      {children ?? <Empty description="请从左侧组件库拖拽组件" />}
    </div>
  );
};

export default DesignerShell;

