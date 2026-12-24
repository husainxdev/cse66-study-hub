@echo off
cd /d "%~dp0"
echo Starting CSE-66 Semester 5 Study Hub on http://localhost:8080/website/ ...
start "" "http://localhost:8080/website/"
python -u -m http.server 8080 --directory "%~dp0"
