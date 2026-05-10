@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0.."
git checkout rapport
git branch -D praktik-push-branch 2>nul
git checkout --orphan praktik-push-branch
git add -A
for /f "usebackq delims=" %%i in (`git write-tree`) do set "TREE=%%i"
echo TREE=!TREE!
for /f "usebackq delims=" %%i in (`git commit-tree "!TREE!" -m "Initial commit: praktik"`) do set "NEW=%%i"
echo NEW=!NEW!
git reset --hard "!NEW!"
git show -s --format=%%B --no-patch HEAD
git push -u praktik praktik-push-branch:main
git checkout rapport
git branch -D praktik-push-branch
