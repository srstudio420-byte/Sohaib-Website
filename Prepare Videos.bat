@echo off
rem Makes a normal, separate copy of each short preview and thumbnail in place.
rem Nothing is deleted. The full videos are not touched.
cd /d "%~dp0public\videos" || goto :fail
for %%d in (poster preview) do (
  for /f "delims=" %%f in ('dir /b /a-d "%%d\*.webp" "%%d\*.mp4" 2^>nul') do (
    copy /y /b "%%d\%%f" "%%d\%%f.new" >nul && move /y "%%d\%%f.new" "%%d\%%f" >nul || echo Could not copy %%d\%%f
  )
)
echo Done. Go back to the chat and write: done
pause
exit /b
:fail
echo Could not find the public\videos folder.
pause
