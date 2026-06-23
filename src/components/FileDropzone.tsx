import React, { useRef, useState } from "react";

interface Props {
  addFiles: (files: File[]) => void;
}

const FileDropzone = ({ addFiles }: Props) => {

  const inputRef = useRef<HTMLInputElement>(null);

  const [dragActive, setDragActive] =
    useState(false);



  const handleDragOver = (

    e: React.DragEvent<HTMLDivElement>

  ) => {

    e.preventDefault();

    e.stopPropagation();

    setDragActive(true);

  };



  const handleDragLeave = (

    e: React.DragEvent<HTMLDivElement>

  ) => {

    e.preventDefault();

    e.stopPropagation();

    setDragActive(false);

  };



  const handleDrop = (

    e: React.DragEvent<HTMLDivElement>

  ) => {

    e.preventDefault();

    e.stopPropagation();



    setDragActive(false);



    const files =

      Array.from(

        e.dataTransfer.files

      );



    console.log(

      "Dropped Files",

      files

    );



    addFiles(files);

  };



  const handleFileSelect = (

    e: React.ChangeEvent<HTMLInputElement>

  ) => {

    if (!e.target.files) return;



    const files =

      Array.from(

        e.target.files

      );



    addFiles(files);



    e.target.value = "";

  };



  return (

    <>

      <input

        ref={inputRef}

        type="file"

        multiple

        hidden

        onChange={

          handleFileSelect

        }

      />



      <div

        onClick={() =>

          inputRef.current?.click()

        }

        onDragOver={

          handleDragOver

        }

        onDragLeave={

          handleDragLeave

        }

        onDrop={

          handleDrop

        }

        className={`

        mt-8

        p-12

        border-2

        border-dashed

        rounded-3xl

        text-center

        cursor-pointer

        transition-all

        duration-200

        select-none



        ${

          dragActive

          ?

          "border-blue-500 bg-blue-50"

          :

          "border-gray-300 bg-white"

        }

        `}

      >

        <div className="text-5xl">

          📁

        </div>



        <h2

          className="

          mt-4

          text-2xl

          font-semibold

          "

        >

          {

            dragActive

            ?

            "Drop files here"

            :

            "Drag & Drop Files"

          }

        </h2>



        <p

          className="

          mt-2

          text-gray-500

          "

        >

          or click to browse

        </p>

      </div>

    </>

  );

};

export default FileDropzone;