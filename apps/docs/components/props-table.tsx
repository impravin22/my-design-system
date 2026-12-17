import type { ComponentDoc } from "@impravin22/ui/api";

export function PropsTable({ component }: { component: ComponentDoc }) {
  return (
    <div className="max-w-full overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <caption className="sr-only">{component.name} props</caption>
        <thead className="bg-muted text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-medium">Prop</th>
            <th className="px-4 py-3 font-medium">Type</th>
            <th className="px-4 py-3 font-medium">Default</th>
            <th className="px-4 py-3 font-medium">Description</th>
          </tr>
        </thead>
        <tbody>
          {component.props.map((prop) => (
            <tr key={prop.name} className="border-t border-border align-top">
              <td className="px-4 py-3 font-mono text-xs">
                {prop.name}
                {prop.required ? <span className="text-destructive"> *</span> : null}
              </td>
              <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{prop.type}</td>
              <td className="px-4 py-3 font-mono text-xs">{prop.defaultValue ?? "—"}</td>
              <td className="px-4 py-3">{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
