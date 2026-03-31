import { useState, useRef } from "react";
import {
    ArrowUploadRegular,
    DocumentRegular,
    DismissRegular,
    CheckmarkCircleFilled,
} from "@fluentui/react-icons";
import { appColors } from "../../../theme/theme";
import { useStyles } from "./DropZone.styles";

interface UploadedFileUI {
    id: string;
    name: string;
    size: string;
    progress: number;
    done: boolean;
}

function formatSize(bytes: number) {
    return bytes > 1048576
        ? `${(bytes / 1048576).toFixed(1)} MB`
        : `${Math.round(bytes / 1024)} KB`;
}

export function DropZone() {
    const classes = useStyles();
    const [files, setFiles] = useState<UploadedFileUI[]>([]);
    const [dragging, setDragging] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    function ingestFiles(incoming: FileList) {
        const newFiles: UploadedFileUI[] = Array.from(incoming).map(f => ({
            id: crypto.randomUUID(),
            name: f.name,
            size: formatSize(f.size),
            progress: 0,
            done: false,
        }));

        setFiles(prev => [...prev, ...newFiles]);

        // simulate upload progress
        newFiles.forEach(file => {
            let p = 0;
            const tick = setInterval(() => {
                p += Math.random() * 30 + 10;
                if (p >= 100) {
                    p = 100;
                    clearInterval(tick);
                    setFiles(prev => prev.map(f => f.id === file.id ? { ...f, progress: 100, done: true } : f));
                } else {
                    setFiles(prev => prev.map(f => f.id === file.id ? { ...f, progress: Math.round(p) } : f));
                }
            }, 200);
        });
    }

    function removeFile(id: string) {
        setFiles(prev => prev.filter(f => f.id !== id));
    }

    return (
        <div>
            {/* Drop zone — hides once files uploaded */}
            {files.length === 0 && (
                <div
                    onClick={() => inputRef.current?.click()}
                    onDragOver={e => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={e => {
                        e.preventDefault(); setDragging(false);
                        ingestFiles(e.dataTransfer.files);
                    }}
                    className={`${classes.dropZoneArea} ${dragging ? classes.dropZoneAreaDragging : ""}`}
                >
                    <div className={classes.iconCircle}>
                        <ArrowUploadRegular fontSize={20} className={classes.uploadIcon} />
                    </div>
                    <div>
                        <span className={`${classes.body1Strong} ${classes.clickToUploadText}`}>
                            Click to upload
                        </span>
                        <span className={classes.body1}> or drag & drop</span>
                    </div>
                    <span className={classes.caption} style={{ color: appColors.textSubtle }}>
                        PDF, DOCX, XLSX — up to 25 MB per file
                    </span>
                </div>
            )}

            <input
                ref={inputRef} type="file" multiple
                accept=".pdf,.doc,.docx,.xls,.xlsx"
                style={{ display: "none" }}
                onChange={e => e.target.files && ingestFiles(e.target.files)}
            />

            {/* File rows */}
            {files.length > 0 && (
                <div className={classes.filesContainer}>
                    {files.map((file, idx) => (
                        <div
                            key={file.id}
                            className={`${classes.fileRow} ${file.done ? classes.fileRowDone : classes.fileRowPending} ${idx === files.length - 1 ? classes.fileRowLast : ""}`}
                        >
                            <div className={classes.docIconWrap}>
                                <DocumentRegular fontSize={16} className={classes.docIcon} />
                            </div>

                            <div className={classes.fileDetails}>
                                <span className={`${classes.body1Strong} ${classes.fileName}`}>
                                    {file.name}
                                </span>
                                <span className={`${classes.caption} ${classes.fileMeta}`}>
                                    {file.size} · {file.done ? "Uploaded" : `${file.progress}%`}
                                </span>
                                {/* progress bar */}
                                <div className={classes.progressTrack}>
                                    <div
                                        className={`${classes.progressBar} ${file.done ? classes.progressBarDone : classes.progressBarPending}`}
                                        style={{ width: `${file.progress}%` }}
                                    />
                                </div>
                            </div>

                            <div className={classes.fileActions}>
                                {file.done && (
                                    <CheckmarkCircleFilled fontSize={18} className={classes.checkIcon} />
                                )}
                                <button
                                    onClick={() => removeFile(file.id)}
                                    className={classes.removeBtn}
                                >
                                    <DismissRegular fontSize={14} />
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* add more */}
                    <button
                        onClick={() => inputRef.current?.click()}
                        className={classes.addBtn}
                    >
                        + Add another file
                    </button>
                </div>
            )}
        </div>
    );
}
