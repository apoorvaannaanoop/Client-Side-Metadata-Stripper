# Client-Side Metadata Stripper

A browser-based tool that extracts common image metadata and removes embedded metadata through Canvas re-encoding for PNG and JPEG images.

## Live Demo

[Try Client-Side Metadata Stripper](https://apoorvaannaanoop.github.io/Client-Side-Metadata-Stripper/)

## Features

- Upload PNG and JPEG images.
- Drag and drop image support.
- Preview uploaded images.
- Display image dimensions and file size.
- Extract and display common EXIF and descriptive metadata.
- Remove embedded metadata through Canvas re-encoding.
- Download cleaned images in their original format.
- Compare original and cleaned file sizes.
- Validate uploaded file types.

## Technologies Used

- HTML
- CSS
- JavaScript
- HTML5 Canvas
- Exifr library

## How to Run

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Upload a PNG or JPEG image.
5. View the extracted metadata.
6. Click Download Clean Image to download the processed image.

An internet connection is required to load the Exifr library from its CDN.

## Project Structure

- index.html - Application structure
- style.css - Styling
- script.js - Application logic

## Privacy

Images are processed locally in the browser.
The application does not upload images to a backend server.
The Exifr library is loaded from a CDN.