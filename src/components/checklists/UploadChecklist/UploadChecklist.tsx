import { useState, useRef, type ReactNode } from "react";
import {
    Dropdown,
    Option,
    InteractionTag,
    InteractionTagPrimary,
    InteractionTagSecondary,
    Overflow,
    OverflowItem,
    useOverflowMenu,
    Menu,
    MenuTrigger,
    MenuPopover,
    MenuList,
    MenuItem,
    Button,
    useIsOverflowItemVisible,
    InfoLabel,
    useId,
    ProgressBar
} from "@fluentui/react-components";
import {
    DocumentRegular,
    ArrowUploadRegular,
    CheckmarkCircle20Filled,
    MoreHorizontalRegular,
    Info20Regular
} from "@fluentui/react-icons";
import { useStyles } from "./UploadChecklist.styles";
import { type UploadChecklistProps, type UploadedFile } from "./UploadChecklist.types";

function formatSize(bytes: number) {
    return bytes > 1048576
        ? `${(bytes / 1048576).toFixed(1)} MB`
        : `${Math.round(bytes / 1024)} KB`;
}

/**
 * Overflow Menu for Requirements that don't fit
 */
const OverflowMenu = ({
    categoryOptions,
    completedCategories
}: {
    categoryOptions: string[],
    completedCategories: Set<string>
}) => {
    const { ref, isOverflowing } = useOverflowMenu<HTMLButtonElement>();

    if (!isOverflowing) return null;

    return (
        <Menu hasIcons>
            <MenuTrigger disableButtonEnhancement>
                <Button
                    ref={ref}
                    icon={<MoreHorizontalRegular />}
                    appearance="subtle"
                    aria-label="More required documents"
                />
            </MenuTrigger>
            <MenuPopover>
                <MenuList>
                    {categoryOptions.map((opt) => (
                        <OverflowMenuItem
                            key={opt}
                            id={opt}
                            isDone={completedCategories.has(opt)}
                        >
                            {opt}
                        </OverflowMenuItem>
                    ))}
                </MenuList>
            </MenuPopover>
        </Menu>
    );
};

const OverflowMenuItem = ({
    id,
    children,
    isDone
}: {
    id: string,
    children: ReactNode,
    isDone: boolean
}) => {
    const isVisible = useIsOverflowItemVisible(id);
    const classes = useStyles();

    if (isVisible) return null;

    return (
        <MenuItem
            icon={isDone ? (
                <CheckmarkCircle20Filled className={classes.requirementSuccess} />
            ) : (
                <Info20Regular className={classes.requirementPending} />
            )}
            className={isDone ? classes.requirementLabelDone : classes.requirementLabelPending}
        >
            {children}
        </MenuItem>
    );
};

export function UploadChecklist({ categoryOptions }: UploadChecklistProps) {
    const classes = useStyles();
    const dropdownBaseId = useId("category-dropdown");
    const [files, setFiles] = useState<UploadedFile[]>([]);
    const [dragging, setDragging] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const completedCategories = new Set(files.map(f => f.category));

    function ingestFiles(incoming: FileList) {
        const newFiles: UploadedFile[] = Array.from(incoming).map(f => ({
            id: crypto.randomUUID(),
            name: f.name,
            size: formatSize(f.size),
            category: categoryOptions[0], // Default to first option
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

    function updateCategory(id: string, category: string) {
        setFiles(prev => prev.map(f => f.id === id ? { ...f, category } : f));
    }

    return (
        <div className={classes.container}>
            {/* Requirements Indicator Bar (Now at the Very Top) */}
            <div className={classes.requirementsNav}>
                <span className={classes.requirementsHeader}>Documents to upload</span>
                <Overflow padding={40}>
                    <div className={classes.overflowContainer}>
                        {categoryOptions.map((opt) => {
                            const isDone = completedCategories.has(opt);
                            return (
                                <OverflowItem key={opt} id={opt}>
                                    <div
                                        className={`${classes.requirementItem} ${isDone ? classes.requirementItemDone : classes.requirementItemPending}`}
                                    >
                                        {isDone ? (
                                            <>
                                                <CheckmarkCircle20Filled className={classes.requirementSuccess} />
                                                <span className={`${classes.requirementLabel} ${classes.requirementLabelDone}`}>
                                                    {opt}
                                                </span>
                                            </>
                                        ) : (
                                            <InfoLabel
                                                className={classes.infoLabel}
                                                info={
                                                    <div className={classes.popoverContent}>
                                                        This document is required to verify your application details and ensure compliance with local regulations. Please provide a clear, color scan if possible.
                                                    </div>
                                                }
                                            >
                                                {opt}
                                            </InfoLabel>
                                        )}
                                    </div>
                                </OverflowItem>
                            );
                        })}
                        <OverflowMenu
                            categoryOptions={categoryOptions}
                            completedCategories={completedCategories}
                        />
                    </div>
                </Overflow>
            </div>

            {/* Shared Dropzone Section */}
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
                    <span className={classes.clickToUploadText}>Click to upload</span>
                    <span className={classes.body1}> or drag & drop</span>
                </div>
                <span className={classes.caption}>
                    PDF, DOCX, XLSX — up to 25 MB per file
                </span>
            </div>

            <input
                ref={inputRef} type="file" multiple
                accept=".pdf,.doc,.docx,.xls,.xlsx"
                style={{ display: "none" }}
                onChange={e => e.target.files && ingestFiles(e.target.files)}
            />

            {/* Uploaded File Rows */}
            {files.length > 0 && (
                <div className={classes.filesContainer}>
                    {files.map(file => (
                        <div key={file.id} className={classes.fileRowWrapper}>
                            <InteractionTag
                                appearance="brand"
                                shape="rounded"
                                size="medium"
                                className={classes.tagWrapper}
                            >
                                <InteractionTagPrimary
                                    icon={<DocumentRegular />}
                                    hasSecondaryAction
                                >
                                    <div className={classes.tagContent}>
                                        <span className={classes.fileName}>{file.name}</span>
                                        {/* Progress bar if not done */}
                                        {!file.done && (
                                            <ProgressBar value={file.progress / 100} />
                                        )}
                                    </div>
                                </InteractionTagPrimary>
                                <InteractionTagSecondary
                                    aria-label="remove"
                                    onClick={() => removeFile(file.id)}
                                />
                            </InteractionTag>

                            {/* Category Dropdown (Official Fluent UI Component) */}
                            <div className={classes.categoryWrap}>
                                {/* <label htmlFor={`${dropdownBaseId}-${file.id}`} className={classes.dropdownLabel}>
                                    Document Type
                                </label> */}
                                <Dropdown
                                    id={`${dropdownBaseId}-${file.id}`}
                                    size="medium"
                                    placeholder="Select document category"
                                    value={file.category}
                                    selectedOptions={[file.category]}
                                    onOptionSelect={(_, data) => data.optionValue && updateCategory(file.id, data.optionValue)}
                                    className={classes.categorySelect}
                                >
                                    {categoryOptions.map(opt => (
                                        <Option key={opt}>{opt}</Option>
                                    ))}
                                </Dropdown>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
