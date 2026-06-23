interface Props {
  progress: number;
}

const ProgressBar = ({ progress }: Props) => {
  return (
    <div
      className="

w-full

h-10

bg-gray-100

rounded-full

overflow-hidden

relative

"
    >
      <div
        className="

h-full

rounded-full

bg-gradient-to-r

from-blue-600

to-blue-400

transition-all

duration-300

"
        style={{
          width: `${progress}%`,
        }}
      ></div>

      <div
        className="

absolute

inset-0

flex

items-center

justify-center

text-white

font-medium

"
      >
        Uploading... {progress}%
      </div>
    </div>
  );
};

export default ProgressBar;
