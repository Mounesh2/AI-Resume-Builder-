import { ResumeTemplate } from '@/lib/template-store';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface TemplateTabsProps {
  value: ResumeTemplate;
  onChange: (t: ResumeTemplate) => void;
}

export function TemplateTabs({ value, onChange }: TemplateTabsProps) {
  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as ResumeTemplate)}>
      <TabsList className="h-8 bg-muted/50">
        <TabsTrigger value="classic" className="text-xs px-3 py-1">Classic</TabsTrigger>
        <TabsTrigger value="modern" className="text-xs px-3 py-1">Modern</TabsTrigger>
        <TabsTrigger value="minimal" className="text-xs px-3 py-1">Minimal</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
