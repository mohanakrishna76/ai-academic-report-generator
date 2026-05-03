import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { Upload, X, Loader2, Sparkles } from 'lucide-react';
import type { ReportFormData } from '~/types';
import styles from './report-form.module.css';

interface Props {
  onSubmit: (data: ReportFormData) => void;
  isLoading: boolean;
}

interface FormFields {
  title: string;
  date: string;
  participants: string;
  highlights: string;
}

export function ReportForm({ onSubmit, isLoading }: Props) {
  const [images, setImages] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<FormFields>();

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const valid = Array.from(files).filter((f) => f.type.startsWith('image/'));
    setImages((prev) => [...prev, ...valid].slice(0, 5));
  }

  function removeImage(idx: number) {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  }

  function submit(fields: FormFields) {
    onSubmit({ ...fields, images });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(submit)}>
      <div className={styles.field}>
        <label>Event / Topic Title *</label>
        <input
          {...register('title', { required: 'Title is required' })}
          placeholder="e.g. Annual Engineering Symposium 2025"
          disabled={isLoading}
        />
        {errors.title && <span className={styles.error}>{errors.title.message}</span>}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label>Date *</label>
          <input type="date" {...register('date', { required: 'Date is required' })} disabled={isLoading} />
          {errors.date && <span className={styles.error}>{errors.date.message}</span>}
        </div>
        <div className={styles.field}>
          <label>Participants *</label>
          <input
            {...register('participants', { required: 'Participants is required' })}
            placeholder="e.g. Dr. Smith, 50 students"
            disabled={isLoading}
          />
          {errors.participants && <span className={styles.error}>{errors.participants.message}</span>}
        </div>
      </div>

      <div className={styles.field}>
        <label>Key Highlights / Details *</label>
        <textarea
          {...register('highlights', { required: 'Highlights are required' })}
          rows={5}
          placeholder="Describe the main activities, outcomes, and noteworthy observations from the event..."
          disabled={isLoading}
        />
        {errors.highlights && <span className={styles.error}>{errors.highlights.message}</span>}
      </div>

      <div className={styles.field}>
        <label>Visual Evidence (up to 5 images)</label>
        <div
          className={styles.dropzone}
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={24} />
          <span>Drag & drop images or click to browse</span>
          <span className={styles.dropHint}>JPG, PNG, WEBP — AI will describe them in the report</span>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: 'none' }}
          onChange={(e) => handleFiles(e.target.files)}
        />
        {images.length > 0 && (
          <div className={styles.previews}>
            {images.map((img, idx) => (
              <div key={idx} className={styles.preview}>
                <img src={URL.createObjectURL(img)} alt={img.name} />
                <button type="button" className={styles.removeImg} onClick={() => removeImage(idx)}>
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <button type="submit" className={styles.submit} disabled={isLoading}>
        {isLoading ? (
          <><Loader2 size={18} className={styles.spin} /> Generating Report...</>
        ) : (
          <><Sparkles size={18} /> Generate Report</>
        )}
      </button>
    </form>
  );
}
