import { useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';
import { Copy, Download, FileText, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import type { GeneratorStatus } from '~/hooks/use-report-generator';
import styles from './report-preview.module.css';

interface Props {
  content: string;
  status: GeneratorStatus;
  error: string | null;
  onSave?: () => void;
  onCopy?: () => void;
  onDownloadPdf?: () => void;
  onDownloadDocx?: () => void;
}

export function ReportPreview({ content, status, error, onSave, onCopy, onDownloadPdf, onDownloadDocx }: Props) {
  const isIdle = status === 'idle';

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.statusRow}>
          {status === 'processing-images' && (
            <><Loader2 size={14} className={styles.spin} /><span>Analysing images…</span></>
          )}
          {status === 'generating' && (
            <><Loader2 size={14} className={styles.spin} /><span>Generating report…</span></>
          )}
          {status === 'done' && (
            <><CheckCircle size={14} className={styles.done} /><span>Report complete</span></>
          )}
          {status === 'error' && (
            <><AlertCircle size={14} className={styles.errorIcon} /><span>Error</span></>
          )}
          {isIdle && <span className={styles.placeholder}>Report preview will appear here</span>}
        </div>
        {status === 'done' && (
          <div className={styles.actions}>
            {onCopy && (
              <button className={styles.actionBtn} onClick={onCopy} title="Copy to clipboard">
                <Copy size={14} /> Copy
              </button>
            )}
            {onDownloadPdf && (
              <button className={styles.actionBtn} onClick={onDownloadPdf} title="Download PDF">
                <Download size={14} /> PDF
              </button>
            )}
            {onDownloadDocx && (
              <button className={styles.actionBtn} onClick={onDownloadDocx} title="Download Word">
                <FileText size={14} /> DOCX
              </button>
            )}
            {onSave && (
              <button className={`${styles.actionBtn} ${styles.saveBtn}`} onClick={onSave}>
                Save to History
              </button>
            )}
          </div>
        )}
      </div>

      <div className={styles.body}>
        {error && <div className={styles.errorMsg}>{error}</div>}
        {!isIdle && !error && (
          <motion.div
            className={styles.markdown}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <ReactMarkdown>{content}</ReactMarkdown>
            {(status === 'generating' || status === 'processing-images') && (
              <span className={styles.cursor} />
            )}
          </motion.div>
        )}
        {isIdle && (
          <div className={styles.empty}>
            <FileText size={48} className={styles.emptyIcon} />
            <p>Fill in the form and click <strong>Generate Report</strong> to create your academic document.</p>
          </div>
        )}
      </div>
    </div>
  );
}
