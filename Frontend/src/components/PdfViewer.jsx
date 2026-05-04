import { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import { Document, Page, pdfjs } from 'react-pdf';
import styles from './PdfViewer.module.scss';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import { LifeLine } from 'react-loading-indicators';
import { toast } from 'react-hot-toast';
import {
  WhatsappShareButton,
  TelegramShareButton,
  EmailShareButton,
  WhatsappIcon,
  TelegramIcon,
  EmailIcon,
  FacebookMessengerShareButton,
  FacebookMessengerIcon,
} from 'react-share';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

const PdfViewer = ({ fileUrl}) => {
  const [numPages, setNumPages] = useState(null);
  const [scale, setScale] = useState(1.5);
  const [showShare, setShowShare] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const closeShare = () => {
  setIsClosing(true);
  setTimeout(() => {
    setShowShare(false);
    setIsClosing(false);
  }, 180); // Match your animation duration (0.18s = 180ms)
};

  const viewerRef = useRef();

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const zoomIn = () => setScale((prev) => Math.min(prev + 0.2, 3));
  const zoomOut = () => setScale((prev) => Math.max(prev - 0.2, 0.6));

  const downloadPDF = async () => {
  try {
    const response = await fetch(fileUrl, { mode: 'cors' });
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'medical-results.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch {
    toast.error('Failed to download PDF.');
  }
};


  return (
    <div className={styles["pdf-viewer-container"]}>
      <div className={styles["pdf-viewer-wrapper"]}>
        <div className={styles["pdf-viewer"]} ref={viewerRef}>
          <div className={styles["pdf-controls"]}>
            <button onClick={zoomOut}>− Zoom</button>
            <button onClick={zoomIn}>+ Zoom</button>
            <button onClick={downloadPDF}>⬇ Download</button>
            <button
              onClick={() => {
                if (showShare) {
                  closeShare(); // triggers fade-out
                } else {
                  setShowShare(true); // opens instantly
                }
              }}
            >
              🔗 Share
            </button>
            {showShare && (
              <div
                className={`${styles["share-buttons"]} ${
                  isClosing ? styles["fade-out"] : ""
                }`}
              >
                <WhatsappShareButton
                  url={fileUrl}
                  onClick={() => setShowShare(false)}
                >
                  <WhatsappIcon size={32} round /> WhatsApp
                </WhatsappShareButton>
                <TelegramShareButton
                  url={fileUrl}
                  onClick={() => setShowShare(false)}
                >
                  <TelegramIcon size={32} round /> Telegram
                </TelegramShareButton>
                <EmailShareButton
                  url={fileUrl}
                  subject="Shared PDF"
                  body={fileUrl}
                  onClick={() => setShowShare(false)}
                >
                  <EmailIcon size={32} round /> Email
                </EmailShareButton>
                <FacebookMessengerShareButton
                  url={fileUrl}
                  onClick={() => setShowShare(false)}
                >
                  <FacebookMessengerIcon size={32} round /> Messenger
                </FacebookMessengerShareButton>
              </div>
            )}
          </div>
          <Document
            file={fileUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={
              <div className={styles["loading-indicator"]}>
                <LifeLine
                  color="#1eae9e"
                  size="medium"
                  text="ForteRez"
                  textColor="#1eae9e"
                />
              </div>
            }
          >
            {Array.from(new Array(numPages), (_, index) => (
              <div
                key={`page_${index + 1}`}
                className={styles["pdf-page-container"]}
              >
                <Page pageNumber={index + 1} scale={scale} />
              </div>
            ))}
          </Document>
        </div>
      </div>
    </div>
  );
};
PdfViewer.propTypes = {
  fileUrl: PropTypes.string.isRequired,
};

export default PdfViewer;

