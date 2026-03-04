import React, { useState } from 'react';
import './Mbti.css';
import { mbtiQuestions, mbtiResults } from './mbtiData';

const MbtiTest = ({ onNavigate }) => {
    const [step, setStep] = useState('intro'); // intro, quiz, loading, result
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({ R: 0, S: 0, L: 0, S_time: 0, A: 0, I: 0 }); // Note: 'S' for Safe, 'S_time' for Short
    const [finalResultType, setFinalResultType] = useState(null);
    const [activeReason, setActiveReason] = useState(null);

    const handleStart = () => {
        setStep('quiz');
        setCurrentQuestionIndex(0);
        setAnswers({ R: 0, S: 0, L: 0, S_time: 0, A: 0, I: 0 });
    };

    const handleAnswer = (axis, value) => {
        // Process matching value to increment
        const newAnswers = { ...answers };

        if (axis === 'RS') {
            if (value === 'R') newAnswers.R += 1;
            else if (value === 'S') newAnswers.S += 1;
        } else if (axis === 'LS') {
            if (value === 'L') newAnswers.L += 1;
            else if (value === 'S') newAnswers.S_time += 1;
        } else if (axis === 'AI') {
            if (value === 'A') newAnswers.A += 1;
            else if (value === 'I') newAnswers.I += 1;
        }

        setAnswers(newAnswers);

        if (currentQuestionIndex < mbtiQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            calculateResult(newAnswers);
        }
    };

    const calculateResult = (finalAnswers) => {
        setStep('loading');

        // Determine Type
        const riskType = finalAnswers.R > finalAnswers.S ? 'R' : 'S';
        const timeType = finalAnswers.L > finalAnswers.S_time ? 'L' : 'S';
        const infoType = finalAnswers.A > finalAnswers.I ? 'A' : 'I';

        const resultCode = `${riskType}${timeType}${infoType}`;

        setTimeout(() => {
            setFinalResultType(resultCode);
            setStep('result');
        }, 1500);
    };

    const handleShare = () => {
        alert('클립보드에 결과가 복사되었습니다! 인스타그램 스토리에 공유해보세요.');
    };

    if (step === 'intro') {
        return (
            <div className="mbti-container">
                <div className="mbti-intro">
                    <div className="mbti-emoji-header">💰🤔📈</div>
                    <h1>나의 주식 투자 성향 테스트</h1>
                    <p className="mbti-subtitle">동물로 알아보는 주식 MBTI 도감</p>
                    <div className="mbti-intro-box">
                        <p>나는 상남자 불도저 사자일까?</p>
                        <p>아니면 눈치백단 얍삽이 여우일까?</p>
                        <p>딱 1분 만에 나의 투자 성향을 알아보세요!</p>
                    </div>
                    <button className="mbti-btn-primary" onClick={handleStart}>
                        테스트 시작하기
                    </button>
                </div>
            </div>
        );
    }

    if (step === 'quiz') {
        const q = mbtiQuestions[currentQuestionIndex];
        const progress = ((currentQuestionIndex) / mbtiQuestions.length) * 100;

        return (
            <div className="mbti-container">
                <div className="mbti-quiz">
                    <div className="mbti-progress-bar">
                        <div className="mbti-progress-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                    <div className="mbti-question-count">
                        {currentQuestionIndex + 1} / {mbtiQuestions.length}
                    </div>
                    <h2 className="mbti-question-text">{q.question}</h2>

                    <div className="mbti-answers">
                        <button
                            className="mbti-answer-btn"
                            onClick={() => handleAnswer(q.axis, q.valueA)}
                        >
                            {q.answerA}
                        </button>
                        <button
                            className="mbti-answer-btn"
                            onClick={() => handleAnswer(q.axis, q.valueB)}
                        >
                            {q.answerB}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (step === 'loading') {
        return (
            <div className="mbti-container mbti-center">
                <div className="mbti-loading">
                    <div className="mbti-spinner">💸</div>
                    <h2>나의 주식 DNA 분석 중...</h2>
                </div>
            </div>
        );
    }

    if (step === 'result') {
        const resultContent = mbtiResults[finalResultType];
        if (!resultContent) return null;

        // Build a name → gif lookup from all results
        const nameToGif = {};
        Object.values(mbtiResults).forEach(r => { nameToGif[r.name] = r.gif; });

        const matchName = activeReason === 'good' ? resultContent.goodMatch : resultContent.badMatch;
        const matchGif = nameToGif[matchName];

        return (
            <div className="mbti-container">
                <div className="mbti-result">
                    <h2 className="mbti-result-title">나의 주식 성향은 바로...</h2>
                    <div className="mbti-result-card">
                        <div className="mbti-result-gif-container">
                            <img
                                src={resultContent.gif}
                                alt={resultContent.name}
                                className="mbti-result-gif"
                            />
                        </div>
                        <h3 className="mbti-result-subtitle">{resultContent.subtitle}</h3>
                        <h1 className="mbti-result-name">{resultContent.name}</h1>
                        <p className="mbti-result-desc">{resultContent.description}</p>

                        <div className="mbti-chemistry">
                            <div
                                className={`mbti-chem-box good ${activeReason === 'good' ? 'active' : ''}`}
                                onClick={() => setActiveReason(activeReason === 'good' ? null : 'good')}
                            >
                                <span>굿파트너 💖</span>
                                <strong>{resultContent.goodMatch}</strong>
                            </div>
                            <div
                                className={`mbti-chem-box bad ${activeReason === 'bad' ? 'active' : ''}`}
                                onClick={() => setActiveReason(activeReason === 'bad' ? null : 'bad')}
                            >
                                <span>서로손절 💣</span>
                                <strong>{resultContent.badMatch}</strong>
                            </div>
                        </div>
                        {activeReason && (
                            <div className={`mbti-reason-box ${activeReason}`}>
                                {matchGif && (
                                    <div className="mbti-reason-animal">
                                        <img src={matchGif} alt={matchName} className="mbti-reason-animal-img" />
                                        <span className="mbti-reason-animal-name">{matchName}</span>
                                    </div>
                                )}
                                <p>{activeReason === 'good' ? resultContent.goodMatchReason : resultContent.badMatchReason}</p>
                            </div>
                        )}
                    </div>

                    <div className="mbti-actions">
                        <button className="mbti-btn-primary" onClick={handleShare}>
                            친구에게 결과 공유하기
                        </button>
                        <button className="mbti-btn-secondary" onClick={handleStart}>
                            다시 하기
                        </button>
                        <button className="mbti-btn-text" onClick={() => onNavigate('simulator')}>
                            내 성향에 맞는 포트폴리오 짜보기
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return null;
};

export default MbtiTest;
