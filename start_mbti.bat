@echo off
echo =========================================
echo 주식 MBTI 테스트 서버를 시작합니다...
echo 잠시만 기다려주세요!
echo (이 창을 끄면 서버가 종료됩니다)
echo =========================================
cd /d "C:\Users\이율리\Desktop\테스트\mbti"

:: Start the npm server (Vite will automatically open the browser because we configured it)
npm run dev
pause
