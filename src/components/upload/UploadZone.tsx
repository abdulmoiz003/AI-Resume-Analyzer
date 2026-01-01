"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
    onFileSelect: (file: File) => void;
}

export function UploadZone({ onFileSelect }: UploadZoneProps) {
    const [file, setFile] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onDrop = useCallback((acceptedFiles: File[], fileRejections: any[]) => {
        if (fileRejections.length > 0) {
            setError("Please upload a valid PDF or DOCX file (max 5MB).");
            return;
        }

        if (acceptedFiles.length > 0) {
            const selectedFile = acceptedFiles[0];
            setFile(selectedFile);
            setError(null);
            onFileSelect(selectedFile);
        }
    }, [onFileSelect]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
        },
        maxSize: 5 * 1024 * 1024, // 5MB
        multiple: false
    });

    const removeFile = (e: React.MouseEvent) => {
        e.stopPropagation();
        setFile(null);
        setError(null);
    };

    return (
        <div className="w-full max-w-xl mx-auto">
            <div
                {...getRootProps()}
                className={cn(
                    "border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200 ease-in-out",
                    isDragActive ? "border-emerald-500 bg-emerald-500/10" : "border-white/10 hover:border-emerald-500/50 hover:bg-white/5",
                    file ? "bg-emerald-500/10 border-emerald-500/50" : ""
                )}
            >
                <input {...getInputProps()} />

                {file ? (
                    <div className="flex items-center justify-between bg-white/5 p-4 rounded-xl shadow-sm border border-white/10">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-500">
                                <FileText className="w-5 h-5" />
                            </div>
                            <div className="text-left">
                                <p className="font-medium text-sm text-white truncate max-w-[200px]">{file.name}</p>
                                <p className="text-xs text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" onClick={removeFile} className="text-gray-400 hover:text-red-400 hover:bg-red-500/10">
                            <X className="w-5 h-5" />
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto text-emerald-500 mb-4 group-hover:scale-110 transition-transform">
                            <Upload className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-semibold text-white">
                            {isDragActive ? "Drop your resume here" : "Upload your resume"}
                        </h3>
                        <p className="text-sm text-gray-400 max-w-xs mx-auto">
                            Drag and drop your PDF or DOCX file here, or click to browse.
                        </p>
                        <p className="text-xs text-gray-500 mt-2">Max file size: 5MB</p>
                    </div>
                )}
            </div>

            {error && (
                <div className="flex items-center gap-2 text-red-400 text-sm mt-4 justify-center bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                </div>
            )}
        </div>
    );
}
