const CLOUD_NAME= import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET= import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

// Upload d'un fichier (image ou PDF) vers Cloudinary
export const uploadFile= async (file) =>{
	const formData= new FormData();
	formData.append("file", file);
	formData.append("upload_preset", UPLOAD_PRESET);

	const response= await fetch(
		`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
		{
			method: "POST",
			body:formData,
		}
	);


	const data= await response.json();
	console.log("Réponse Cloudinary:", data);

	if (data.error) {
		throw new Error(data.error.message);
	}

	return data.secure_url;
};