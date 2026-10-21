import React, { useState, useRef, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import {
  HiArrowDownTray,
  HiArrowUpRight,
  HiOutlineDocumentText,
} from "react-icons/hi2";
import PageShell, { PageHeading, PageNext } from "../Layout/PageShell";
import { Reveal } from "../Home/MotionPrimitives";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

export default function ResumeNew() {
  const [numPages, setNumPages] = useState(0);
  const [pageWidth, setPageWidth] = useState(600);
  const containerRef = useRef(null);
  const pdf = `${import.meta.env.BASE_URL}Sep_Aminian_CV.pdf`;
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const resize = () =>
      setPageWidth(Math.max(180, Math.min(760, container.clientWidth - 32)));
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  const download = (
    <a
      className="home-button home-button-primary"
      href={pdf}
      download="Sep_Aminian_CV.pdf"
    >
      <HiArrowDownTray /> Download CV
    </a>
  );
  return (
    <PageShell className="resume-page">
      <PageHeading
        index="05"
        label="THE FULL PICTURE"
        title="My"
        accent="resume"
        action={download}
      >
        <p>
          Machine Learning Engineer. Production AI, applied NLP, and end-to-end
          software delivery.
        </p>
      </PageHeading>
      <div className="resume-layout">
        <aside className="resume-sidebar">
          <Reveal className="resume-summary portfolio-panel">
            <HiOutlineDocumentText className="resume-document-icon" />
            <span className="portfolio-kicker">SEP AMINIAN</span>
            <h2>
              From problem
              <br />
              to <em>production.</em>
            </h2>
            <p>
              4+ years designing, training and shipping models and LLM systems.
            </p>
            <dl>
              <div>
                <dt>£2.8m</dt>
                <dd>annual NLP automation savings</dd>
              </div>
              <div>
                <dt>80%</dt>
                <dd>less manual document review</dd>
              </div>
              <div>
                <dt>MSc AI</dt>
                <dd>Queen Mary · Distinction</dd>
              </div>
            </dl>
            <a
              className="portfolio-text-link"
              href={pdf}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open PDF directly <HiArrowUpRight />
            </a>
          </Reveal>
        </aside>
        <div className="resume-viewer">
          <div className="resume-viewer-toolbar">
            <span>Sep_Aminian_CV.pdf</span>
            <span>{numPages ? `${numPages} pages` : "PDF DOCUMENT"}</span>
          </div>
          <div className="resume-pages" ref={containerRef}>
            <Document
              file={pdf}
              onLoadSuccess={({ numPages: count }) => setNumPages(count)}
              loading={
                <div className="resume-message" role="status">
                  Loading CV…
                </div>
              }
              error={
                <div className="resume-message" role="alert">
                  The preview couldn't load.{" "}
                  <a href={pdf} target="_blank" rel="noopener noreferrer">
                    Open the PDF directly ↗
                  </a>
                </div>
              }
            >
              {Array.from({ length: numPages }, (_, index) => (
                <div className="resume-paper" key={index}>
                  <Page
                    pageNumber={index + 1}
                    width={pageWidth}
                    renderAnnotationLayer={false}
                    renderTextLayer={false}
                    loading={
                      <div className="resume-message">
                        Loading page {index + 1}…
                      </div>
                    }
                  />
                </div>
              ))}
            </Document>
          </div>
        </div>
      </div>
      <PageNext to="/project" label="SEE THE SYSTEMS BEHIND THE CV">
        Selected work
      </PageNext>
    </PageShell>
  );
}
