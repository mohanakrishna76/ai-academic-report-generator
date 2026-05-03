import { motion } from 'motion/react';
import { ReportForm } from '~/components/report/report-form';
import { ReportPreview } from '~/components/report/report-preview';
import { useReportGenerator } from '~/hooks/use-report-generator';
import { useReports } from '~/context/reports-context';
import { useAuth } from '~/context/auth-context';
import { copyToClipboard, downloadAsPDF, downloadAsDocx } from '~/services/export';
import styles from './generate.module.css';
import type { ReportFormData } from '~/types';

export default function GeneratePage() {
  const { status, content, error, generate, reset } = useReportGenerator();
  const { addReport } = useReports();
  const { user } = useAuth();

  const isLoading = status === 'processing-images' || status === 'generating';

  function handleGenerate(data: ReportFormData) {
    generate(data);
  }

  function handleSave() {
    if (!content || !user) return;
    // Grab title from the last form submission via a ref approach — we store it in state
    addReport({
      title: 'Generated Report',
      date: new Date().toISOString().slice(0, 10),
      participants: '',
      highlights: '',
      content,
      userId: user.id,
      imageCount: 0,
    });
    reset();
  }

  function handleCopy() {
    copyToClipboard(content).catch(console.error);
  }

  function handlePdf() {
    downloadAsPDF('Generated Report', content).catch(console.error);
  }

  async function handleDocx() {
    await downloadAsDocx('Generated Report', content);
  }

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.pageHeader}>
        <h1>Generate Report</h1>
        <p>Fill in the event details and let AI craft a structured academic report.</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.formPanel}>
          <ReportForm onSubmit={handleGenerate} isLoading={isLoading} />
        </div>
        <div className={styles.previewPanel}>
          <ReportPreview
            content={content}
            status={status}
            error={error}
            onSave={handleSave}
            onCopy={handleCopy}
            onDownloadPdf={handlePdf}
            onDownloadDocx={handleDocx}
          />
        </div>
      </div>
    </motion.div>
  );
}
