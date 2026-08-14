import { awsS3Api } from "@/api/common/awsS3Api";
import MDEditor from "@uiw/react-md-editor";
import { Loader2, Paperclip } from "lucide-react";
import { useState } from "react";
import rehypeSanitize from "rehype-sanitize";
import useUpload from "@/hooks/useUpload";
import { cn } from "@/lib/utils";

const MarkdownEditor = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) => {
  const noDragOverText = "Paste, drop, or click to add files";
  const dragOverText = "Drop to add files";

  const [dropText, setDropText] = useState(noDragOverText);

  const [isImageLoading, setIsImageLoading] = useState(false);

  const { upload } = useUpload();

  const handleUpload = async () => {
    upload(async (file) => {
      if (!file) return;
      setIsImageLoading(true);
      await handleImageUpload(file);
      setIsImageLoading(false);
    });
  };

  const handleImageUpload = async (file: File) => {
    const imageName = file?.name || "image.png";
    const loadingText = `<!-- Uploading "${imageName}"... -->`;

    const insertMarkdown = insertToTextArea(loadingText);
    if (!insertMarkdown) return;
    onChange(insertMarkdown);

    const response = await awsS3Api.getPresignedUrl({
      fileName: file.name,
      size: file.size,
      contentType: file.type,
    });

    await awsS3Api.uploadFile(response.presignedUrl, file);

    const finalMarkdown = insertMarkdown.replace(
      loadingText,
      `![](${encodeURI(response.presignedUrl.split("?")[0])})`,
    );
    onChange(finalMarkdown);
  };

  const handlePasteOrDrop = async (data: DataTransfer) => {
    const files = data.files;
    if (!files || !files.length) return;

    const image = files.item(0) as File;
    await handleImageUpload(image);
  };

  return (
    <div className="space-y-2">
      <div className="overflow-hidden rounded-lg border border-input bg-background shadow-xs">
        <MDEditor
          value={value}
          onChange={(v) => onChange(v!)}
          textareaProps={{
            placeholder: "내용을 입력하세요...",
          }}
          previewOptions={{
            rehypePlugins: [[rehypeSanitize]],
          }}
          onPaste={async (e) => {
            setIsImageLoading(true);
            await handlePasteOrDrop(e.clipboardData);
            setIsImageLoading(false);
          }}
          onDrop={async (e) => {
            e.preventDefault();
            setIsImageLoading(true);
            setDropText(noDragOverText);
            await handlePasteOrDrop(e.dataTransfer);
            setIsImageLoading(false);
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDropText(dragOverText);
          }}
          onDragLeave={() => {
            setDropText(noDragOverText);
          }}
        />
      </div>

      <button
        type="button"
        onClick={handleUpload}
        disabled={isImageLoading}
        className={cn(
          "flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-input bg-muted/30 px-4 py-3 text-sm font-medium text-muted-foreground transition-colors",
          "hover:border-ring hover:bg-accent hover:text-accent-foreground",
          "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
          "disabled:pointer-events-none disabled:opacity-50",
        )}
      >
        {isImageLoading ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Paperclip className="size-4" />
        )}
        <span>{dropText}</span>
      </button>
    </div>
  );
};

const insertToTextArea = (insertString: string) => {
  const textarea = document.querySelector("textarea");
  if (!textarea) return;

  const sentence = textarea.value;
  const pos = textarea.selectionStart;
  const end = textarea.selectionEnd;

  const updatedSentence =
    sentence.slice(0, pos) + insertString + sentence.slice(pos);

  textarea.value = updatedSentence;
  textarea.selectionEnd = end + insertString.length;

  return updatedSentence;
};

export default MarkdownEditor;
