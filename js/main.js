/**
 * 메인 JavaScript - UI 로직 및 차트 생성
 * 측정 지표: 구독자, 조회수, 시청시간
 */

console.log('✅ main.js 로드 완료');

// ========================================
// 📊 차트 생성 (조회수 = 주지표, 시청시간 = 보조축)
// ========================================

function createDualAxisChart(canvasId, gameData) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) {
    console.warn(`Canvas not found: ${canvasId}`);
    return;
  }

  const ctx = canvas.getContext('2d');
  const history = gameData.history;

  // 데이터 추출
  const labels = history.map(h => h.week);
  const views = history.map(h => h.views);
  const watchHours = history.map(h => h.watchHours || 0); // 시청시간
  const subscribers = history.map(h => h.subscribers || 0); // 구독자 수

  // Chart 생성
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        // 시청시간 - 막대, 보조축
        {
          label: '시청시간 (시간)',
          data: watchHours,
          backgroundColor: 'rgba(88, 166, 255, 0.6)',
          borderColor: '#58a6ff',
          borderWidth: 2,
          yAxisID: 'y1',
          order: 2
        },
        // 조회수 (선 그래프, 주축)
        {
          label: '조회수',
          data: views,
          type: 'line',
          borderColor: '#58a6ff',
          backgroundColor: 'rgba(88, 166, 255, 0.1)',
          borderWidth: 3,
          tension: 0.4,
          fill: true,
          yAxisID: 'y',
          order: 1,
          pointRadius: 5,
          pointHoverRadius: 7,
          pointBackgroundColor: '#58a6ff',
          pointBorderColor: '#fff',
          pointBorderWidth: 2
        },
        // 구독자 수 (선 그래프, 주축)
        {
          label: '구독자 수',
          data: subscribers,
          type: 'line',
          borderColor: '#a78bfa',
          backgroundColor: 'rgba(167, 139, 250, 0.1)',
          borderWidth: 3,
          tension: 0.4,
          fill: false,
          yAxisID: 'y',
          order: 0,
          pointRadius: 5,
          pointHoverRadius: 7,
          pointBackgroundColor: '#a78bfa',
          pointBorderColor: '#fff',
          pointBorderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            color: '#e6edf3',
            font: { size: 12 },
            padding: 15,
            usePointStyle: true
          }
        },
        tooltip: {
          backgroundColor: 'rgba(37, 42, 49, 0.95)',
          titleColor: '#e6edf3',
          bodyColor: '#e6edf3',
          borderColor: '#58a6ff',
          borderWidth: 1,
          padding: 12,
          displayColors: true,
          callbacks: {
            label: function(context) {
              let label = context.dataset.label || '';
              if (label) {
                label += ': ';
              }
              if (context.dataset.label === '시청시간 (시간)') {
                label += context.parsed.y.toLocaleString() + ' 시간';
              } else {
                label += context.parsed.y.toLocaleString();
              }
              return label;
            }
          }
        }
      },
      scales: {
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          beginAtZero: false,
          ticks: {
            color: '#8b949e',
            callback: function(value) {
              if (value >= 1000000) {
                return (value / 1000000).toFixed(1) + 'M';
              } else if (value >= 1000) {
                return (value / 1000).toFixed(0) + 'K';
              }
              return value.toLocaleString();
            }
          },
          grid: {
            color: 'rgba(139, 148, 158, 0.1)',
            drawBorder: false
          }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          beginAtZero: true,
          ticks: {
            color: '#8b949e',
            callback: function(value) {
              return value.toLocaleString() + 'h';
            }
          },
          grid: {
            drawOnChartArea: false,
            drawBorder: false
          }
        },
        x: {
          ticks: {
            color: '#8b949e'
          },
          grid: {
            color: 'rgba(139, 148, 158, 0.1)',
            drawBorder: false
          }
        }
      }
    }
  });

  console.log(`✅ 차트 생성 완료: ${canvasId}`);
}

// ========================================
// 🔢 숫자 포맷 함수
// ========================================

function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toLocaleString();
}

function formatChange(current, previous) {
  const diff = current - previous;
  const percent = ((diff / previous) * 100).toFixed(1);
  const isPositive = diff > 0;
  const arrow = isPositive ? '▲' : '▼';
  const sign = isPositive ? '+' : '';
  const cssClass = isPositive ? 'up' : 'down'; // 증가=up(빨강), 하락=down(파랑)
  
  return {
    text: `${arrow} ${sign}${formatNumber(Math.abs(diff))} (${sign}${percent}%)`,
    cssClass: cssClass
  };
}

// ========================================
// 📝 메트릭 카드 업데이트 (동적 업데이트)
// ========================================

function updateMetricCards() {
  console.log('📊 메트릭 카드 업데이트 시작...');
  
  // 각 섹션의 메트릭 카드를 data.js 데이터로 업데이트
  for (const [gameKey, gameData] of Object.entries(window.WEEKLY_DATA)) {
    if (gameKey === 'reportPeriod') continue;
    
    // 섹션 찾기
    let section;
    if (gameKey === 'sudden-attack-gl' || gameKey === 'paradise-kr' || gameKey === 'paradise-gl') {
      // GL 채널과 낙원 채널은 서브섹션으로 구성되어 있음
      section = document.querySelector(`#${gameKey}-section`);
    } else {
      section = document.querySelector(`section[data-game="${gameKey}"]`);
    }
    
    if (!section) {
      console.warn(`Section not found for: ${gameKey}`);
      continue;
    }
    
    // 메트릭 카드 업데이트
    const cards = section.querySelectorAll('.metric-card');
    if (cards.length >= 3) {
      // 구독자
      const subsValue = cards[0].querySelector('.metric-value');
      const subsChange = cards[0].querySelector('.metric-change');
      if (subsValue) subsValue.textContent = formatNumber(gameData.current.subscribers);
      if (subsChange) {
        const change = formatChange(gameData.current.subscribers, gameData.previous.subscribers);
        subsChange.textContent = change.text;
        subsChange.className = 'metric-change ' + change.cssClass;
      }
      
      // 조회수
      const viewsValue = cards[1].querySelector('.metric-value');
      const viewsChange = cards[1].querySelector('.metric-change');
      if (viewsValue) viewsValue.textContent = formatNumber(gameData.current.totalViews);
      if (viewsChange) {
        const change = formatChange(gameData.current.totalViews, gameData.previous.totalViews);
        viewsChange.textContent = change.text;
        viewsChange.className = 'metric-change ' + change.cssClass;
      }
      
      // 시청시간
      const watchValue = cards[2].querySelector('.metric-value');
      const watchChange = cards[2].querySelector('.metric-change');
      if (watchValue) watchValue.textContent = formatNumber(gameData.current.watchHours) + ' 시간';
      if (watchChange) {
        const change = formatChange(gameData.current.watchHours, gameData.previous.watchHours);
        watchChange.textContent = change.text;
        watchChange.className = 'metric-change ' + change.cssClass;
      }
    }
  }
  
  console.log('✅ 메트릭 카드 업데이트 완료');
}

// ========================================
// 🎬 최근 영상 카드 생성
// ========================================

function createRecentVideos() {
  console.log('🎬 최근 영상 카드 생성 중...');
  
  for (const [gameKey, gameData] of Object.entries(window.WEEKLY_DATA)) {
    if (gameKey === 'reportPeriod') continue;
    
    // 서든어택 GL 별도 처리
    if (gameKey === 'sudden-attack-gl') {
      const contentGrid = document.querySelector('#content-sudden-attack-gl');
      if (contentGrid && gameData.recentVideos) {
        const recentThree = gameData.recentVideos.slice(0, 3);
        contentGrid.innerHTML = recentThree.map(video => `
          <div class="content-card">
            <div class="content-thumbnail">
              <img src="${video.type === 'shorts' ? `https://img.youtube.com/vi/${extractVideoId(video.url)}/mqdefault.jpg` : `https://img.youtube.com/vi/${extractVideoId(video.url)}/hqdefault.jpg`}" 
                   alt="${video.title}"
                   onerror="this.src='https://via.placeholder.com/320x180/1a1a2e/58a6ff?text=${video.type === 'shorts' ? 'Shorts' : 'Video'}'">
              <span class="video-duration">${video.type === 'shorts' ? '📱 Shorts' : '🎬 Video'}</span>
              <span class="video-date">${video.date}</span>
            </div>
            <div class="content-info">
              <h3 class="content-title">${video.title}</h3>
              <div class="content-stats">
                <span>👁️ ${formatNumber(video.views)}</span>
                <span>👍 ${formatNumber(video.likes || 0)}</span>
                <span>💬 ${formatNumber(video.comments || 0)}</span>
              </div>
              <a href="${video.url}" target="_blank" class="content-link">
                영상 보기 →
              </a>
            </div>
          </div>
        `).join('');
      }
      continue;
    }
    
    // 낙원 KR 별도 처리
    if (gameKey === 'paradise-kr') {
      const contentGrid = document.querySelector('#content-paradise-kr');
      if (contentGrid && gameData.recentVideos) {
        const recentThree = gameData.recentVideos.slice(0, 3);
        contentGrid.innerHTML = recentThree.map(video => `
          <div class="content-card">
            <div class="content-thumbnail">
              <img src="${video.type === 'shorts' ? `https://img.youtube.com/vi/${extractVideoId(video.url)}/mqdefault.jpg` : `https://img.youtube.com/vi/${extractVideoId(video.url)}/hqdefault.jpg`}" 
                   alt="${video.title}"
                   onerror="this.src='https://via.placeholder.com/320x180/1a1a2e/58a6ff?text=${video.type === 'shorts' ? 'Shorts' : 'Video'}'">
              <span class="video-duration">${video.type === 'shorts' ? '📱 Shorts' : '🎬 Video'}</span>
              <span class="video-date">${video.date}</span>
            </div>
            <div class="content-info">
              <h3 class="content-title">${video.title}</h3>
              <div class="content-stats">
                <span>👁️ ${formatNumber(video.views)}</span>
                <span>👍 ${formatNumber(video.likes || 0)}</span>
                <span>💬 ${formatNumber(video.comments || 0)}</span>
              </div>
              <a href="${video.url}" target="_blank" class="content-link">
                영상 보기 →
              </a>
            </div>
          </div>
        `).join('');
      }
      continue;
    }
    
    // 낙원 GL 별도 처리
    if (gameKey === 'paradise-gl') {
      const contentGrid = document.querySelector('#content-paradise-gl');
      if (contentGrid && gameData.recentVideos) {
        const recentThree = gameData.recentVideos.slice(0, 3);
        contentGrid.innerHTML = recentThree.map(video => `
          <div class="content-card">
            <div class="content-thumbnail">
              <img src="${video.type === 'shorts' ? `https://img.youtube.com/vi/${extractVideoId(video.url)}/mqdefault.jpg` : `https://img.youtube.com/vi/${extractVideoId(video.url)}/hqdefault.jpg`}" 
                   alt="${video.title}"
                   onerror="this.src='https://via.placeholder.com/320x180/1a1a2e/58a6ff?text=${video.type === 'shorts' ? 'Shorts' : 'Video'}'">
              <span class="video-duration">${video.type === 'shorts' ? '📱 Shorts' : '🎬 Video'}</span>
              <span class="video-date">${video.date}</span>
            </div>
            <div class="content-info">
              <h3 class="content-title">${video.title}</h3>
              <div class="content-stats">
                <span>👁️ ${formatNumber(video.views)}</span>
                <span>👍 ${formatNumber(video.likes || 0)}</span>
                <span>💬 ${formatNumber(video.comments || 0)}</span>
              </div>
              <a href="${video.url}" target="_blank" class="content-link">
                영상 보기 →
              </a>
            </div>
          </div>
        `).join('');
      }
      continue;
    }
    
    const section = document.querySelector(`section[data-game="${gameKey}"]`);
    if (!section) continue;
    
    const contentGrid = section.querySelector('.content-grid');
    if (!contentGrid) continue;
    
    // 최근 3개 영상만 표시
    const recentThree = gameData.recentVideos.slice(0, 3);
    
    contentGrid.innerHTML = recentThree.map(video => `
      <div class="content-card">
        <div class="content-thumbnail">
          <img src="${video.type === 'shorts' ? `https://img.youtube.com/vi/${extractVideoId(video.url)}/mqdefault.jpg` : `https://img.youtube.com/vi/${extractVideoId(video.url)}/hqdefault.jpg`}" 
               alt="${video.title}"
               onerror="this.src='https://via.placeholder.com/320x180/1a1a2e/58a6ff?text=${video.type === 'shorts' ? 'Shorts' : 'Video'}'">
          <span class="video-duration">${video.type === 'shorts' ? '📱 Shorts' : '🎬 Video'}</span>
          <span class="video-date">${video.date}</span>
        </div>
        <div class="content-info">
          <h3 class="content-title">${video.title}</h3>
          <div class="content-stats">
            <span>👁️ ${formatNumber(video.views)}</span>
            <span>👍 ${formatNumber(video.likes || 0)}</span>
            <span>💬 ${formatNumber(video.comments || 0)}</span>
          </div>
          <a href="${video.url}" target="_blank" class="content-link">
            영상 보기 →
          </a>
        </div>
      </div>
    `).join('');
  }
  
  console.log('✅ 최근 영상 카드 생성 완료');
}

// URL에서 비디오 ID 추출
function extractVideoId(url) {
  // youtu.be/VIDEO_ID, watch?v=VIDEO_ID, shorts/VIDEO_ID, live/VIDEO_ID 모두 지원
  const match = url.match(/(?:youtu\.be\/|watch\?v=|shorts\/|live\/)([a-zA-Z0-9_-]+)/);
  return match ? match[1] : 'dQw4w9WgXcQ';
}

// ========================================
// 🎯 네비게이션
// ========================================

function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const navBar = document.getElementById('navBar');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - (navBar ? navBar.offsetHeight + 20 : 100);
        window.scrollTo({ 
          top: offsetTop, 
          behavior: 'smooth' 
        });
        
        // 활성 링크 표시
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
      }
    });
  });
  
  // 스크롤 시 네비게이션 고정
  if (navBar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 200) {
        navBar.classList.add('sticky');
      } else {
        navBar.classList.remove('sticky');
      }
    });
  }
}

// ========================================
// 📊 역대 성과 토글
// ========================================

function initHistoricalToggle() {
  const toggleButtons = document.querySelectorAll('.historical-toggle');
  
  toggleButtons.forEach(button => {
    button.addEventListener('click', function() {
      const gameName = this.getAttribute('data-game');
      const content = document.getElementById(`historical-${gameName}`);
      
      if (content) {
        const isOpen = content.style.display === 'block';
        content.style.display = isOpen ? 'none' : 'block';
        this.textContent = isOpen ? '📊 역대 성과 보기' : '📊 역대 성과 닫기';
        
        // 차트 초기화 (처음 열 때만)
        if (!isOpen && !content.dataset.chartInit) {
          const gameData = window.WEEKLY_DATA[gameName];
          if (gameData) {
            setTimeout(() => {
              createDualAxisChart(`chart-${gameName}`, gameData);
              updateHistoricalTable(gameName, gameData);
              content.dataset.chartInit = 'true';
            }, 100);
          }
        }
      }
    });
  });
}

// ========================================
// 📋 역대 성과 테이블 업데이트
// ========================================

function updateHistoricalTable(gameName, gameData) {
  const table = document.querySelector(`#historical-${gameName} .historical-table tbody`);
  if (!table) return;
  
  const history = gameData.history;
  
  // 테이블 내용 생성 (최신 순)
  table.innerHTML = history.slice().reverse().map(h => `
    <tr>
      <td>${h.week}</td>
      <td>${formatNumber(h.views)}</td>
      <td>${formatNumber(h.watchHours)}h</td>
      <td>${formatNumber(h.subscribers)}</td>
    </tr>
  `).join('');
}

// ========================================
// 🚀 초기화
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 대시보드 초기화 시작...');
  
  // 데이터 확인
  if (!window.WEEKLY_DATA) {
    console.error('❌ WEEKLY_DATA를 찾을 수 없습니다!');
    alert('데이터를 불러올 수 없습니다. data.js 파일을 확인하세요.');
    return;
  }
  
  // UI 업데이트
  updateMetricCards();
  createRecentVideos();
  initNavigation();
  initHistoricalToggle();
  
  console.log('✅ 대시보드 초기화 완료!');
  console.log('📅 보고 기간:', window.WEEKLY_DATA.reportPeriod.week);
});
