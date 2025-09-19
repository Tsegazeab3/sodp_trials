import React, { useState, useRef, useEffect } from 'react'
import ReactDOM from 'react-dom';
import './App.css'
/**
 * Camera svg
 */
const CameraIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={800}
    height={800}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      stroke="#000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
    />
    <path
      stroke="#000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 16.8V9.2c0-1.12 0-1.68.218-2.108a2 2 0 0 1 .874-.874C4.52 6 5.08 6 6.2 6h1.055c.123 0 .184 0 .24-.006a1 1 0 0 0 .725-.448c.03-.048.058-.103.113-.213.11-.22.165-.33.228-.425a2 2 0 0 1 1.447-.895C10.123 4 10.245 4 10.492 4h3.018c.246 0 .37 0 .482.013a2 2 0 0 1 1.448.895c.063.095.118.205.228.425.055.11.082.165.113.213a1 1 0 0 0 .724.447c.057.007.118.007.241.007H17.8c1.12 0 1.68 0 2.108.218a2 2 0 0 1 .874.874C21 7.52 21 8.08 21 9.2v7.6c0 1.12 0 1.68-.218 2.108a2 2 0 0 1-.874.874C19.48 20 18.92 20 17.8 20H6.2c-1.12 0-1.68 0-2.108-.218a2 2 0 0 1-.874-.874C3 18.48 3 17.92 3 16.8Z"
    />
  </svg>
)
/**
 * File Upload svg
 */
const FileUpload = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlSpace="preserve"
    width={800}
    height={800}
    viewBox="0 0 488.9 488.9"
    {...props}
  >
    <path d="m411.448 100.9-94.7-94.7c-4.2-4.2-9.4-6.2-14.6-6.2h-210.1c-11.4 0-20.8 9.4-20.8 20.8v330.8c0 11.4 9.4 20.8 20.8 20.8h132.1v95.7c0 11.4 9.4 20.8 20.8 20.8s20.8-9.4 20.8-19.8v-96.6h132.1c11.4 0 19.8-9.4 19.8-19.8V115.5c.1-5.2-2-10.4-6.2-14.6zm-87.4-30.5 39.3 38.9h-39.3V70.4zm54.1 261.5h-112.3v-82.8l17.7 16.3c10 10 25 3.1 28.1-1 7.3-8.3 7.3-21.8-1-29.1l-52-47.9c-8.3-7.3-20.8-7.3-28.1 0l-52 47.9c-8.3 8.3-8.3 20.8-1 29.1 8.3 8.3 20.8 8.3 29.1 1l17.7-16.3v82.8h-111.4V41.6h169.6v86.3c0 11.4 9.4 20.8 20.8 20.8h74.9v183.2h-.1z" />
  </svg>
)
/**
 *
 */
const django_upload = (props) => {
}

/**
  * get a csrf token
  */
function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
      cookie = cookie.trim();
      if (cookie.startsWith(name + '=')) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}
/**
 * starting web_cam camera for pcs and other devices
 * tries to access camera and 
 * if access get's rejected it will: return output in console
 */
const startCamera = async () => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraErrorType, setCameraErrorType] = useState("success");
  const [PreviewUrl, setPreviewUrl] = useState("")
  const videoRef = useRef(null)

  setIsCameraActive(true);

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setIsCameraActive(false);
    setCameraErrorType("your browser doesnot have mediaDevice API")
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    if (videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  } catch (err) {
    console.error("Error accessing the camera: ", err);
    setIsCameraActive(false);
    if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
      setCameraErrorType("Camera access was denied. Please allow camera permissions in your browser settings.");
    } else {
      setCameraErrorType("Camera not available. Please use the file upload option.");
    }
  }
  useEffect(() => {
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach(track => track.stop());
        console.log(cameraErrorType)
      }
    };
  }, [])

  return (videoRef)
};


const App = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const canvasRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };
  // Function to get CSRF token from cookies

  const csrftoken = getCookie('csrftoken');

  const handleCameraPicture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      // Capture image from video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (!blob) {
          console.log('blob is empty')
          return;
        }
        setPreviewUrl(URL.createObjectURL(blob));
        setIsCameraActive(false);
        if (video.srcObject) {
          video.srcObject.getTracks().forEach(track => track.stop());
        }
        if (rightFile) {
          input(previewUrl);
        }
      }
      }
  };

  function input_to_django(image) {
    image.toBlob((blob) => {
      if (!blob) {
        console.log('blob is empty')
        return;
      }

      // Prepare form data
      const formData = new FormData();
      formData.append('image', blob, 'photo.png');

      // Upload to Django
      fetch('http://localhost:8001/api/upload/', {
        method: 'POST',
        headers: {
          'X-CSRFToken': csrftoken
        },
        body: formData
      })
        .then(res => res.json())
        .then(data => console.log('Upload success:', data))
        .catch(err => console.error('Upload error:', err));

    }, 'image/png');


  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 font-sans antialiased">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-xl text-center border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Import Your Image</h1>
        <p className="text-gray-500 mb-8">
          Select an image file from your computer to see a preview.
        </p>
        {!isCameraActive && !previewUrl && (
          <div className='flex flex-col lg:flex-row gap-4'>
            <div className="flex-1 justify-center items-center w-full mb-8 overflow-hidden">
              <label htmlFor="file-upload" className="flex flex-col items-center justify-center p-4 aspect-[1/1] w-full h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                <FileUpload />
                <p className="mt-2 text-sm text-gray-500">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG, GIF up to 10MB</p>
                <input id="file-upload" type="file" className="hidden" accept="image/*" />
              </label>
            </div>
            <div className='active:-translate-y-2 flex-1 flex justify-center overflow-hidden' onClick={startCamera}  >
              <label htmlFor='photo-upload' className='flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors duration-200 p-4'>
                <CameraIcon />
                <p className="mt-2 text-sm text-gray-500">
                  <span className="font-semibold">Click to upload from camera</span>
                </p>
                <input id='photo-upload' type='file' className='hidden' capture="environment" onChange={handleCameraPicture} /></label>
            </div>
          </div>

        )}


        {isCameraActive && !previewUrl && (
          <div className="flex flex-col items-center w-full mb-8">
            <div className="w-full h-80 bg-gray-200 rounded-xl overflow-hidden">
              <video ref={videoRef} autoPlay className="w-full h-full object-cover rounded-xl"></video>
            </div>
            <button
              onClick={handleCameraPicture}
              className="mt-4 px-6 py-2 rounded-full font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors duration-200 shadow-lg"
            >
              Take Photo
            </button>
            <canvas ref={canvasRef} className="hidden"></canvas>
          </div>
        )}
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
            <div className='flex justify-center p-4 gap-8 w-full  '>
              <button className='flex-1 bg-green-500 p-4 rounded-2xl shadow-md shadow-gray-800 text-md font-bold'>scan picture</button>
              <button className='flex-1 bg-green-500  px-4 rounded-2xl shadow-md shadow-gray-800 text-md font-bold' onClick={startCamera}>Take A Picture Again</button>
              <button className='flex-1 bg-green-500 p-4 rounded-2xl shadow-md shadow-gray-800 text-md font-bold' onClick={handleCameraPicture}>Upload file</button>
            </div>
          </div>
        )}



      </div>
    </div>
  );
};

// Ensure the DOM is ready before rendering the app.
window.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('root');
  if (container) {
    ReactDOM.render(<App />, container);
  }
});


export default App
