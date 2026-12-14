import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

const fallback = (
    <a href="/resume.pdf" className="block p-4 underline">
        Open résumé PDF
    </a>
);

export default function ResumePreview() {
    const container = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0);

    useEffect(() => {
        const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
        observer.observe(container.current!);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={container}>
            <Document file="/resume.pdf" error={fallback} externalLinkTarget="_blank">
                {width > 0 && <Page pageNumber={1} width={width} error={fallback} />}
            </Document>
        </div>
    );
}
