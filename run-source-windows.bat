@echo off
echo === Running Waterfall from source (Windows) ===

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

REM Check if IMAGES_DIR is set
if not defined IMAGES_DIR (
    echo Note: IMAGES_DIR not set, using default from server.js
    echo Set IMAGES_DIR=C:\path\to\photos to use your own image folder
)

REM Generate thumbnails if needed
if not exist "thumbnails" (
    echo Generating thumbnails...
    call npm run thumbs
)

call npm start
