const handleIdentify = async (selectedFile) => {
  const formData = new FormData();
  formData.append('file', selectedFile);

  try {
    const response = await axios.post('http://localhost:5000/api/identify', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    
    // This 'response.data.data' will contain the animal info!
    setAnimalDetails(response.data.data); 
  } catch (err) {
    alert("Error identifying animal");
  }
};