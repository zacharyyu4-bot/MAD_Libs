@echo off
chcp 65001 >nul
cd /d "e:\backupfile\AI\兒童英文遊戲"
echo 正在啟動 BrickTalk! 樂高英文 Mad Libs 遊戲...
echo 關閉此視窗將會停止遊戲伺服器。
npm.cmd run dev -- --host --port 5173 --open
pause
