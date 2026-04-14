import { useState } from 'react';
import { saveArtifact, saveBuildResult, getStepData } from '@/lib/rb-store';
import { Copy, Check, ExternalLink, CheckCircle2, XCircle, Camera } from 'lucide-react';

interface BuildPanelProps {
  stepNum: number;
  onArtifactSaved: () => void;
}

export function BuildPanel({ stepNum, onArtifactSaved }: BuildPanelProps) {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);
  const stepData = getStepData(stepNum);

  const handleCopy = async () => {
    if (!text.trim()) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveArtifact = () => {
    if (!text.trim()) return;
    saveArtifact(stepNum, text);
    onArtifactSaved();
  };

  const handleBuildResult = (result: 'worked' | 'error') => {
    saveBuildResult(stepNum, result);
    onArtifactSaved();
  };

  return (
    <div className="flex flex-col h-full bg-panel border-l border-panel-border">
      <div className="px-4 py-3 border-b border-panel-border">
        <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">Build Panel</h3>
      </div>

      <div className="flex-1 flex flex-col p-4 gap-3 overflow-y-auto">
        <label className="text-xs font-medium text-muted-foreground">Copy This Into Lovable</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your artifact content here..."
          className="flex-1 min-h-[200px] bg-card border border-border rounded-md p-3 text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
        />

        <button
          onClick={handleCopy}
          disabled={!text.trim()}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-secondary text-secondary-foreground text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>

        <a
          href="https://lovable.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <ExternalLink className="w-4 h-4" />
          Build in Lovable
        </a>

        <div className="border-t border-panel-border pt-3 mt-1">
          <p className="text-xs text-muted-foreground mb-2 font-medium">Build Result</p>
          <div className="flex gap-2">
            <button
              onClick={() => handleBuildResult('worked')}
              className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                stepData.buildResult === 'worked'
                  ? 'bg-step-complete text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:opacity-80'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              It Worked
            </button>
            <button
              onClick={() => handleBuildResult('error')}
              className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                stepData.buildResult === 'error'
                  ? 'bg-step-error text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:opacity-80'
              }`}
            >
              <XCircle className="w-3.5 h-3.5" />
              Error
            </button>
          </div>
        </div>

        <button
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-secondary text-secondary-foreground text-xs font-medium hover:opacity-80 transition-opacity"
        >
          <Camera className="w-3.5 h-3.5" />
          Add Screenshot
        </button>

        <button
          onClick={handleSaveArtifact}
          disabled={!text.trim()}
          className="mt-auto px-4 py-3 rounded-md bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Save Artifact & Continue →
        </button>
      </div>
    </div>
  );
}
