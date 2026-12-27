let imageInput=document.getElementById("imageInput");
let previewImage=document.getElementById("previewImage");
let statusMessage=document.getElementById("statusMessage");
let imageDimensions=document.getElementById("imageDimensions");
let imageSize=document.getElementById("imageSize");
let metadataInfo=document.getElementById("metadataInfo");
let sizeDifference=document.getElementById("sizeDifference");
let originalFileType="";
let dropArea=document.getElementById("dropArea");
let originalFileSize=0;

imageInput.addEventListener("change",async function(){
    downloadButton.disabled=true
    cleanedSize.textContent="";
    sizeDifference.textContent="";
    statusMessage.textContent=""
    previewImage.src=""
    imageDimensions.textContent="";
    imageSize.textContent="";
    metadataInfo.textContent="";
    let file=imageInput.files[0]
    if (!file){
        return;
    }
    if(file.type!=="image/png"&&file.type!=="image/jpeg"){
        statusMessage.textContent="Please upload a PNG or JPEG image";
        return;
    }
    originalFileType=file.type;
    originalFileSize=file.size;
    metadataInfo.textContent="Reading metadata...";

try {
    let metadata=await exifr.parse(file);

    if(metadata && (
    metadata.Make ||
    metadata.Model ||
    metadata.DateTimeOriginal ||
    metadata.GPSLatitude ||
    metadata.GPSLongitude ||
    metadata.ImageDescription ||
    metadata.Artist ||
    metadata.Copyright ||
    metadata.Software
)){
    metadataInfo.textContent=JSON.stringify(metadata,null,2);
}
else{
    metadataInfo.textContent="No common EXIF or descriptive metadata fields detected.";
}
}
catch(error){
    metadataInfo.textContent="Could not read metadata.";
    console.log(error);
}
    let imageURL=URL.createObjectURL(file)
    previewImage.src=imageURL
    let img=new Image();
  img.onload=function(){
    canvas.width=img.width
    canvas.height=img.height
    imageDimensions.textContent="Dimensions: "+img.width+" × "+img.height+" pixels";
    imageSize.textContent="Original Size: "+(file.size/1024).toFixed(2)+" KB";
    ctxt.drawImage(img,0,0)
    downloadButton.disabled=false
    statusMessage.textContent="Image uploaded successfully"
};

img.onerror=function(){
    statusMessage.textContent="Could not load this image. The file may be corrupted.";
    previewImage.src="";
    downloadButton.disabled=true;
};

img.src=imageURL
})
let canvas=document.getElementById("canvas");
let ctxt=canvas.getContext("2d");
let downloadButton=document.getElementById("downloadButton")
let cleanedSize=document.getElementById("cleanedSize");
downloadButton.addEventListener("click",function(){
    let imageURL=canvas.toDataURL(originalFileType)
    let cleanedBytes=atob(imageURL.split(",")[1]).length;
    cleanedSize.textContent="Cleaned Size: "+(cleanedBytes/1024).toFixed(2)+" KB";
    let difference=Math.abs(originalFileSize-cleanedBytes)/1024;

   if(cleanedBytes<originalFileSize){
    sizeDifference.textContent="Size reduced by: "+difference.toFixed(2)+" KB";
  }
  else{
    sizeDifference.textContent="Size increased by: "+difference.toFixed(2)+" KB";
  }
    let link=document.createElement("a")
    link.href=imageURL
    link.download="clean-image."+(originalFileType==="image/jpeg"?"jpg":"png");
    link.click()
})
dropArea.addEventListener("dragover",function(event){
    event.preventDefault();
    dropArea.classList.add("dragover");
});

dropArea.addEventListener("dragleave",function(){
    dropArea.classList.remove("dragover");
});

dropArea.addEventListener("drop",function(event){
    event.preventDefault();

    dropArea.classList.remove("dragover");

    imageInput.files=event.dataTransfer.files;
    imageInput.dispatchEvent(new Event("change"));
});