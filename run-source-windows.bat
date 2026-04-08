@echo off
echo === Running Waterfall from source (Windows) ===

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

REM Update IMAGES_DIR in server.js and generate-thumbs.js if not configured
findstr /C:"/home/user/RAID/Portfolio-Image" server.js >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo Note: IMAGES_DIR is configured for user's path
    echo Edit server.js and generate-thumbs.js to use your image folder
)

REM Generate thumbnails if needed
if not exist "thumbnails" (
    echo Generating thumbnails...
    call npm run thumbs
)

call npm start
