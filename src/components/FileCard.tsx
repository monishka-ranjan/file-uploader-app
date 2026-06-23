import type { UploadItem } from "../types";

interface Props {
  item: UploadItem;

  cancelFile: (id: string) => void;

  retryFile: (id: string) => void;

  removeFile: (id: string) => void;
}

const FileCard = ({ item, cancelFile, retryFile, removeFile }: Props) => {
  const getIcon = () => {
    const ext = item.file.name.split(".").pop()?.toLowerCase();

    switch (ext) {
      case "jpg":

      case "jpeg":

      case "png":
        return "🖼️";

      case "pdf":
        return "📄";

      case "zip":

      case "rar":
        return "📦";

      case "txt":
        return "📝";

      default:
        return "📁";
    }
  };

  return (
    <div
      className="

      py-6

      border-b

      border-gray-100

      "
    >
      {/* TOP SECTION */}

      <div
        className="

        flex

        justify-between

        items-start

        gap-4

        "
      >
        <div className="flex gap-4">
          <div
            className="

            text-3xl

            "
          >
            {getIcon()}
          </div>

          <div>
            <h3
              className="

              font-semibold

              text-lg

              text-gray-900

              "
            >
              {item.file.name}
            </h3>

            <p
              className="

              text-gray-500

              text-sm

              "
            >
              {(item.file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        </div>

        {/* STATUS */}

        <div className="flex items-center gap-3">
          {item.status === "uploading" && (
            <span
              className="

              px-4

              py-2

              rounded-full

              bg-blue-50

              text-blue-600

              text-sm

              "
            >
              Uploading
            </span>
          )}

          {item.status === "success" && (
            <>
              <span
                className="

                px-4

                py-2

                rounded-full

                bg-green-50

                text-green-600

                text-sm

                "
              >
                ✓ Success
              </span>

              <button
                onClick={() => removeFile(item.id)}
                className="

                h-8

                w-8

                rounded-full

                flex

                items-center

                justify-center

                text-gray-400

                hover:bg-gray-100

                hover:text-red-500

                transition-all

                "
              >
                ✕
              </button>
            </>
          )}

          {item.status === "error" && (
            <span
              className="

              px-4

              py-2

              rounded-full

              bg-red-50

              text-red-600

              text-sm

              "
            >
              Failed
            </span>
          )}

          {item.status === "cancelled" && (
            <span
              className="

              px-4

              py-2

              rounded-full

              bg-yellow-50

              text-yellow-600

              text-sm

              "
            >
              Cancelled
            </span>
          )}
        </div>
      </div>

      {/* PROGRESS */}

      {item.status === "uploading" && (
        <>
          <div
            className="

            mt-5

            h-2

            bg-gray-100

            rounded-full

            overflow-hidden

            "
          >
            <div
              className="

              h-full

              bg-blue-500

              rounded-full

              transition-all

              duration-300

              "
              style={{
                width: `${item.progress}%`,
              }}
            />
          </div>

          <div
            className="

            flex

            justify-between

            mt-2

            "
          >
            <p
              className="

              text-sm

              text-gray-500

              "
            >
              {item.progress}%
            </p>

            <button
              onClick={() => cancelFile(item.id)}
              className="

              text-red-500

              text-sm

              hover:text-red-600

              "
            >
              Cancel
            </button>
          </div>
        </>
      )}

      {/* ERROR */}

      {item.status === "error" && (
        <div className="mt-3">
          <p
            className="

            text-red-500

            text-sm

            "
          >
            {item.error}
          </p>

          <button
            onClick={() => retryFile(item.id)}
            className="

            mt-2

            text-blue-500

            text-sm

            "
          >
            Retry
          </button>
        </div>
      )}

      {/* CANCELLED */}

      {item.status === "cancelled" && (
        <button
          onClick={() => retryFile(item.id)}
          className="

          mt-3

          text-blue-500

          text-sm

          "
        >
          Retry Upload
        </button>
      )}
    </div>
  );
};

export default FileCard;
