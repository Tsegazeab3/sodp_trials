import React, { useState, useRef, useEffect } from 'react';

// The main App component that contains all the UI and logic.
const App = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Function to handle file selection.
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  // Function to start the camera stream.
  const startCamera = async () => {
    setPreviewUrl(null);
    setSelectedFile(null);
    setIsCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing the camera: ", err);
      // Fallback to file upload mode if camera access fails.
      setIsCameraActive(false);
      // Display a message in the UI that the camera is not available.
      // We can't use alert() so this is the best we can do.
      console.log("Camera not available. Please use the file upload option.");
    }
  };

  // Cleanup function for the video stream.
  useEffect(() => {
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  // Function to capture a photo from the video stream.
  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageURL = canvas.toDataURL('image/png');
      setPreviewUrl(imageURL);
      setIsCameraActive(false);

      // Stop the camera stream after taking the photo
      if (video.srcObject) {
        video.srcObject.getTracks().forEach(track => track.stop());
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 font-sans antialiased">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-xl text-center border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Import Your Image</h1>
        <p className="text-gray-500 mb-8">
          Select an image file from your computer or take a picture with your webcam.
        </p>

        {/* Action Buttons to switch modes */}
        <div className="flex justify-center items-center gap-4 mb-8">
          <button
            onClick={() => setIsCameraActive(false)}
            className={`px-6 py-2 rounded-full font-semibold transition-colors duration-200 ${!isCameraActive ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          >
            File Upload
          </button>
          <button
            onClick={startCamera}
            className={`px-6 py-2 rounded-full font-semibold transition-colors duration-200 ${isCameraActive ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
          >
            Take Photo
          </button>
        </div>

        {/* File input area */}
        {!isCameraActive && !previewUrl && (
          <div className="flex justify-center items-center w-full mb-8">
            <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-4-4v-1a4 4 0 014-4h4l1.383-1.844A2 2 0 0113.791 4h.418a2 2 0 011.834 1.156L17 7h4a4 4 0 014 4v1a4 4 0 01-4 4h-4a2 2 0 01-1.834-1.156L15 13H9z" />
              </svg>
              <p className="mt-2 text-sm text-gray-500">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG, GIF up to 10MB</p>
              <input id="file-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
            </label>
          </div>
        )}

        {/* Camera capture UI */}
        {isCameraActive && !previewUrl && (
          <div className="flex flex-col items-center w-full mb-8">
            <div className="w-full h-80 bg-gray-200 rounded-xl overflow-hidden">
              <video ref={videoRef} autoPlay className="w-full h-full object-cover rounded-xl"></video>
            </div>
            <button
              onClick={handleCapture}
              className="mt-4 px-6 py-2 rounded-full font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors duration-200 shadow-lg"
            >
              Take Photo
            </button>
            <canvas ref={canvasRef} className="hidden"></canvas>
          </div>
        )}

        {/* Image preview section */}
        {previewUrl && (
          <div className="mt-6">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Image Preview</h2>
            <div className="relative w-full h-80 overflow-hidden rounded-xl border border-gray-300 shadow-md">
              <img
                src={previewUrl}
                alt="Selected preview"
                className="w-full h-full object-contain rounded-xl"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://placehold.co/600x400/FFF/000?text=Error+loading+image";
                  setPreviewUrl("https://placehold.co/600x400/FFF/000?text=Error+loading+image");
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// default export
export default App;
