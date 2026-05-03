import { useState } from 'react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { Copy, Download, FileText, Calendar, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { useReports } from '~/context/reports-context';
import { useAuth } from '~/context/auth-context';
import { copyToClipboard, downloadAsPDF, downloadAsDocx } from '~/services/export';
import styles from './history.module.css';

function ReportCard({ report, index }: { report: import('~/types').Report; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
    >
      <div className={styles.cardHeader}>
        <div className={styles.cardMeta}>
          <h3 className={styles.cardTitle}>{report.title}</h3>
          <div className={styles.cardInfo}>
            <span><Calendar size={12} /> {new Date(report.date).toLocaleDateString()}</span>
            {report.participants && <span><Users size={12} /> {report.participants}</span>}
            {report.imageCount > 0 && <span>{report.imageCount} image{report.imageCount > 1 ? 's' : ''}</span>}
          </div>
        </div>
        <div className={styles.cardActions}>
          <button
            className={styles.actionBtn}
            onClick={() => copyToClipboard(report.content)}
            title="Copy"
          >
            <Copy size={14} />
          </button>
          <button
            className={styles.actionBtn}
            onClick={() => downloadAsPDF(report.title, report.content).catch(console.error)}
            title="PDF"
          >
            <Download size={14} />
          </button>
          <button
            className={styles.actionBtn}
            onClick={() => downloadAsDocx(report.title, report.content)}
            title="DOCX"
          >
            <FileText size={14} />
          </button>
          <button
            className={`${styles.actionBtn} ${styles.expandBtn}`}
            onClick={() => setExpanded((e) => !e)}
          >
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {expanded && (
        <motion.div
          className={styles.cardBody}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className={styles.markdown}>
            <ReactMarkdown>{report.content}</ReactMarkdown>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function HistoryPage() {
  const { reports } = useReports();
  const { user } = useAuth();

  const myReports = user?.role === 'admin' ? reports : reports.filter((r) => r.userId === user?.id);

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.pageHeader}>
        <h1>Report History</h1>
        <p>{myReports.length} report{myReports.length !== 1 ? 's' : ''} {user?.role === 'admin' ? 'across all users' : 'by you'}</p>
      </div>

      {myReports.length === 0 ? (
        <div className={styles.empty}>
          <FileText size={48} />
          <p>No reports yet. Generate your first report!</p>
        </div>
      ) : (
        <div className={styles.list}>
          {myReports.map((r, i) => (
            <ReportCard key={r.id} report={r} index={i} />
          ))}
        </div>
      )}
    </motion.div>
  );
}
