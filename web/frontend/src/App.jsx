import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App(){
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === "text/csv" || droppedFile.name.endsWith('.csv')) {
        setFile(droppedFile);
        setStatus(`Archivo listo: ${droppedFile.name}`);
      } else {
        setStatus("❌ Error: Solo se permiten archivos CSV");
      }
    }
  };

  const uploadFile = async () => {
    if (!file) return;

    setStatus('Subiendo archivo...');
    
    const formData = new FormData();
    formData.append('csvFile', file);

    try {
      const response = await fetch('http://localhost:5000/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      if (response.ok) {
        setStatus('🚀 ¡Archivo enviado con éxito al Backend!');
      } else {
        setStatus(`❌ Error en el servidor: ${data.error}`);
      }
    } catch (error) {
      setStatus('❌ Error de conexión con la API');
      console.error(error);
    }
  };

  return (<div style={{ maxWidth: '500px', margin: '50px auto', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h2>Analizador de Archivos CSV</h2>
      
      {/* Zona de Arrastre */}
      <div 
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        style={{
          border: dragActive ? '2px dashed #007bff' : '2px dashed #ccc',
          backgroundColor: dragActive ? '#f0f7ff' : '#fafafa',
          padding: '40px',
          borderRadius: '10px',
          cursor: 'pointer',
          transition: 'all 0.2s ease'
        }}
      >
        <p>📄 Arrastra y suelta tu archivo **.csv** aquí</p>
        {file && <strong style={{ color: '#007bff' }}>{file.name}</strong>}
      </div>

      <p style={{ margin: '15px 0', color: '#666' }}>{status}</p>

      {/* Botón de envío */}
      <button 
        onClick={uploadFile} 
        disabled={!file}
        style={{
          padding: '10px 20px',
          backgroundColor: file ? '#007bff' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: file ? 'pointer' : 'not-allowed',
          fontSize: '16px'
        }}
      >
        Procesar CSV
      </button>
    </div>
  );
}

export default App
