export default {
  async uploadDocument(file) {
	    const base64ToUint8Array = (base64) => {
      const byteCharacters = atob(base64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      return new Uint8Array(byteNumbers);
      };

    const base64Data = file.data.split(',')[1];
    const byteArray = base64ToUint8Array(base64Data); 

    try {
      const response = await requestUploadDocument.run();
			
      const presignedUrl = response.data.requestUploadDocument;
		
      const uploadResponse = await fetch(presignedUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': file.type,
        },
        body: byteArray,
      });

      if (uploadResponse.ok) {
        showAlert('File uploaded successfully', 'success');
      } else {
        showAlert('Failed to upload file', 'error');
				console.error(uploadResponse.msg);
      }
    } catch (error) {
      showAlert('Error uploading file', 'error');
      console.error('Error:', error);
    }
  },
	
  async uplaodIdentityVerso() {
		const file = Identite_File_Picker_Verso.files[0];
    if (!file) {
      showAlert('Please select a file to upload', 'warning');
      return;
    }
		
		const requestUploadDocumentInput = {
		    "label": "IDENTITY_VERSO",
		    "contentType": file.type,
		    "fileName": file.name
		}
		
    storeValue('uploadDocumentPro', requestUploadDocumentInput);
		
    await this.uploadDocument(file);		
		
		await getIdentityVersoFile.run();
		
	},
	
	async uplaodIdentityRecto() {
		
		const file = Identite_File_Picker_Recto.files[0];
    if (!file) {
      showAlert('Please select a file to upload', 'warning');
      return;
    }
		
		const requestUploadDocumentInput = {
		    "label": "IDENTITY_RECTO",
		    "contentType": file.type,
		    "fileName": file.name
		}
		
		
		storeValue('uploadDocumentPro', requestUploadDocumentInput);

		
    await this.uploadDocument(file);		
				
		await getIdentityRectoFile.run();
	},
	
	async uplaodKBIS_FILE() {
		
		const file = Tableau_File_Picker.files[0];
    if (!file) {
      showAlert('Please select a file to upload', 'warning');
      return;
    }
		
		const requestUploadDocumentInput = {
		    "label": "KBIS_FILE",
		    "contentType": file.type,
		    "fileName": file.name
		}
		
		
		storeValue('uploadDocumentPro', requestUploadDocumentInput);

		
    await this.uploadDocument(file);		
				
		await getKBISFile.run();
	}
	
};