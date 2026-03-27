import React, { useState, useEffect } from "react";
import "./style/DdayCounter.css";

const DdayCounter = () => {
  const joinDate = new Date("2024-10-14");
  const dischargeDate = new Date("2026-07-13");
  const returnDate = new Date("2026-09-01"); // 복학일

  const [ddayInfo, setDdayInfo] = useState({
    remainingDays: 0,
    progress: 0,
    rank: "병장",
    hobong: 0,
    returnRemainingDays: 0,
    returnProgress: 0,
  });

  useEffect(() => {
    const calculateInfo = () => {
      const now = new Date();

      // 1. 전역 관련 계산
      const diff = dischargeDate.getTime() - now.getTime();
      const remainingDays = Math.ceil(diff / (1000 * 60 * 60 * 24));
      const totalService = dischargeDate.getTime() - joinDate.getTime();
      const servedTime = now.getTime() - joinDate.getTime();
      let percent = Math.min(
        Math.max((servedTime / totalService) * 100, 0),
        100
      ).toFixed(3);

      // 2. 복학 관련 계산 (전역일부터 복학일까지를 기준으로 진행도 표시)
      const returnDiff = returnDate.getTime() - now.getTime();
      const returnRemainingDays = Math.ceil(returnDiff / (1000 * 60 * 60 * 24));
      const totalWait = returnDate.getTime() - joinDate.getTime(); // 입대부터 복학까지 총 기간
      let returnPercent = Math.min(
        Math.max((servedTime / totalWait) * 100, 0),
        100
      ).toFixed(3);

      // 3. 호봉 계산
      const startOfSergeant = new Date("2026-01-01");
      const monthDiff =
        (now.getFullYear() - startOfSergeant.getFullYear()) * 12 +
        (now.getMonth() - startOfSergeant.getMonth());

      setDdayInfo({
        remainingDays,
        progress: percent,
        rank: "병장",
        hobong: monthDiff + 1,
        returnRemainingDays,
        returnProgress: returnPercent,
      });
    };

    calculateInfo();
    const timer = setInterval(calculateInfo, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="dday-board">
      <div className="glass-card">
        <div className="top-row">
          <span className="badge-862">ROKAF 862nd</span>
          <span className="live-indicator">LIVE PROGRESS</span>
        </div>
        {/* --- 전역 섹션 --- */}
        <div className="main-content">
          <div className="rank-badge">
            <span className="rank-label">{ddayInfo.rank}</span>
            <span className="hobong-label">{ddayInfo.hobong}호봉</span>
          </div>
          <h2 className="d-day-text">D-{ddayInfo.remainingDays}</h2>
        </div>
        <div className="progress-section">
          <div className="progress-header">
            <span>전역 달성률</span>
            <span className="percent-number">{ddayInfo.progress}%</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${ddayInfo.progress}%` }}
            ></div>
          </div>
        </div>
        <div className="divider-line"></div> {/* 섹션 구분선 */}
        {/* --- 복학 섹션 (요청하신 부분) --- */}
        <div className="main-content return-section">
          <div className="rank-badge">
            <span className="rank-label">복학까지</span>
          </div>
          <h2 className="d-day-text return-text">
            D-{ddayInfo.returnRemainingDays}
          </h2>
        </div>
        <div className="progress-section">
          <div className="progress-header">
            <span>복학 달성률</span>
            <span className="percent-number return-percent">
              {ddayInfo.returnProgress}%
            </span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill return-fill"
              style={{ width: `${ddayInfo.returnProgress}%` }}
            ></div>
          </div>
        </div>
        {/* 하단 날짜 정보 */}
        <div className="bottom-info">
          <div className="date-box">
            <p>ADMISSION</p>
            <span>2024.10.14</span>
          </div>
          <div className="separator"></div>
          <div className="date-box">
            <p>DISCHARGE</p>
            <span>2026.07.13</span>
          </div>
          <div className="separator"></div>
          <div className="date-box">
            <p>RETURN</p>
            <span>2026.09.01</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DdayCounter;
