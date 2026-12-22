import { Children, isValidElement, type ReactElement, type ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/Tabs";
import { DirectiveTab, type DirectiveTabProps } from "./DirectiveTab";

export function DirectiveTabs({
  children,
  label = "Content tabs",
}: {
  children?: ReactNode;
  label?: string;
}) {
  const tabs = Children.toArray(children).filter(
    (child): child is ReactElement<DirectiveTabProps> =>
      isValidElement<DirectiveTabProps>(child) && child.type === DirectiveTab,
  );
  if (!tabs.length) return null;

  return (
    <Tabs defaultValue="0">
      <TabsList aria-label={label}>
        {tabs.map((tab, index) => (
          <TabsTrigger key={index} value={String(index)}>
            {tab.props.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab, index) => (
        <TabsContent key={index} value={String(index)}>
          {tab.props.children}
        </TabsContent>
      ))}
    </Tabs>
  );
}
