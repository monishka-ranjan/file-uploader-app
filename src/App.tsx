import { Toaster } from "react-hot-toast";
import FileDropzone from "./components/FileDropzone";
import FileList from "./components/FileList";
import { useFileUpload } from "./hooks/useFileUpload";

function App() {
  const { files, addFiles, cancelFile, retryFile } = useFileUpload();
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-3xl font-semibold text-gray-900">File Uploader</h1>

        <p className="text-gray-500 mt-2">
          Upload multiple files with progress tracking
        </p>

        <FileDropzone addFiles={addFiles} />

        <FileList files={files} cancelFile={cancelFile} retryFile={retryFile} />
      </div>
      <Toaster
        position="top-right"
      />
    </div>
  );
}

export default App;
